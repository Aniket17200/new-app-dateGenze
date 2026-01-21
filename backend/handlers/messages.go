package handlers

import (
	"encoding/json"
	"log"
	"net/http"
	"os"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/supabase-community/supabase-go"
)

// Message represents a chat message
type MessageResponse struct {
	ID          string `json:"id"`
	MatchID     string `json:"match_id"`
	SenderID    string `json:"sender_id"`
	Content     string `json:"content"`
	MessageType string `json:"message_type"`
	MediaURL    string `json:"media_url"`
	IsRead      bool   `json:"is_read"`
	IsDelivered bool   `json:"is_delivered"`
	CreatedAt   string `json:"created_at"`
}

// GetMessages returns messages for a specific match/conversation
func GetMessages(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		matchID := c.Query("match_id")
		userID := c.Query("user_id")
		if matchID == "" || userID == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "match_id and user_id are required"})
			return
		}

		log.Printf("[Messages] Fetching messages for match: %s, user: %s", matchID, userID)

		anonKey := os.Getenv("SUPABASE_ANON_KEY")
		client, err := supabase.NewClient(os.Getenv("SUPABASE_URL"), anonKey, &supabase.ClientOptions{
			Headers: map[string]string{
				"Authorization": token,
				"apikey":        anonKey,
			},
		})
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to initialize client"})
			return
		}

		// Verify user is part of this match (security check)
		var matches []struct {
			User1ID string `json:"user1_id"`
			User2ID string `json:"user2_id"`
		}
		matchData, _, err := client.From("matches").
			Select("user1_id, user2_id", "exact", false).
			Eq("id", matchID).
			Execute()
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to verify match: " + err.Error()})
			return
		}
		json.Unmarshal(matchData, &matches)

		if len(matches) == 0 {
			c.JSON(http.StatusNotFound, gin.H{"error": "Match not found"})
			return
		}

		// Verify user is part of this match
		match := matches[0]
		if match.User1ID != userID && match.User2ID != userID {
			c.JSON(http.StatusForbidden, gin.H{"error": "You are not part of this conversation"})
			return
		}

		// Get other user's info for the chat header
		otherUserID := match.User1ID
		if match.User1ID == userID {
			otherUserID = match.User2ID
		}

		var otherUserProfiles []struct {
			FullName string `json:"full_name"`
		}
		profileData, _, _ := client.From("profiles").
			Select("full_name", "exact", false).
			Eq("id", otherUserID).
			Execute()
		json.Unmarshal(profileData, &otherUserProfiles)

		otherUserName := "User"
		if len(otherUserProfiles) > 0 {
			otherUserName = otherUserProfiles[0].FullName
		}

		// Get other user's photo
		var otherUserPhotos []struct {
			PhotoURL string `json:"photo_url"`
		}
		photoData, _, _ := client.From("user_photos").
			Select("photo_url", "exact", false).
			Eq("user_id", otherUserID).
			Eq("is_main", "true").
			Execute()
		json.Unmarshal(photoData, &otherUserPhotos)

		otherUserPhoto := ""
		if len(otherUserPhotos) > 0 {
			otherUserPhoto = otherUserPhotos[0].PhotoURL
		}

		// Fetch messages
		var messages []MessageResponse
		messagesData, _, err := client.From("messages").
			Select("*", "exact", false).
			Eq("match_id", matchID).
			Eq("is_deleted", "false").
			Order("created_at", nil).
			Execute()
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch messages: " + err.Error()})
			return
		}
		json.Unmarshal(messagesData, &messages)

		// Mark messages as read (messages from other user)
		_, _, _ = client.From("messages").
			Update(map[string]interface{}{
				"is_read": true,
				"read_at": time.Now().Format(time.RFC3339),
			}, "", "").
			Eq("match_id", matchID).
			Neq("sender_id", userID).
			Eq("is_read", "false").
			Execute()

		log.Printf("[Messages] Returning %d messages", len(messages))
		c.JSON(http.StatusOK, gin.H{
			"messages": messages,
			"otherUser": map[string]string{
				"id":    otherUserID,
				"name":  otherUserName,
				"photo": otherUserPhoto,
			},
		})
	}
}

// SendMessage sends a new message in a conversation
func SendMessage(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		var req struct {
			MatchID     string `json:"match_id"`
			SenderID    string `json:"sender_id"`
			Content     string `json:"content"`
			MessageType string `json:"message_type"` // 'text', 'image', 'voice', 'gif'
			MediaURL    string `json:"media_url"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		if req.MatchID == "" || req.SenderID == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "match_id and sender_id are required"})
			return
		}

		if req.Content == "" && req.MediaURL == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "content or media_url is required"})
			return
		}

		if req.MessageType == "" {
			req.MessageType = "text"
		}

		log.Printf("[Messages] Sending message from %s in match %s", req.SenderID, req.MatchID)

		anonKey := os.Getenv("SUPABASE_ANON_KEY")
		client, err := supabase.NewClient(os.Getenv("SUPABASE_URL"), anonKey, &supabase.ClientOptions{
			Headers: map[string]string{
				"Authorization": token,
				"apikey":        anonKey,
			},
		})
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to initialize client"})
			return
		}

		// Verify match exists and is active
		var matches []struct {
			Status string `json:"status"`
		}
		matchData, _, err := client.From("matches").
			Select("status", "exact", false).
			Eq("id", req.MatchID).
			Execute()
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to verify match"})
			return
		}
		json.Unmarshal(matchData, &matches)

		if len(matches) == 0 {
			c.JSON(http.StatusNotFound, gin.H{"error": "Match not found"})
			return
		}

		if matches[0].Status != "active" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Cannot send message to an inactive match"})
			return
		}

		// Insert message
		messageData := map[string]interface{}{
			"match_id":     req.MatchID,
			"sender_id":    req.SenderID,
			"content":      req.Content,
			"message_type": req.MessageType,
			"media_url":    req.MediaURL,
			"is_delivered": true,
			"delivered_at": time.Now().Format(time.RFC3339),
		}

		resBytes, _, err := client.From("messages").Insert(messageData, false, "", "", "returning=representation").Execute()
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to send message: " + err.Error()})
			return
		}

		// Update last_message_at on match
		_, _, _ = client.From("matches").
			Update(map[string]interface{}{
				"last_message_at": time.Now().Format(time.RFC3339),
			}, "", "").
			Eq("id", req.MatchID).
			Execute()

		var insertedMessages []MessageResponse
		json.Unmarshal(resBytes, &insertedMessages)

		if len(insertedMessages) > 0 {
			c.JSON(http.StatusOK, gin.H{
				"message": "Message sent",
				"data":    insertedMessages[0],
			})
		} else {
			c.JSON(http.StatusOK, gin.H{"message": "Message sent"})
		}
	}
}

// DeleteMessage soft-deletes a message
func DeleteMessage(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		var req struct {
			MessageID string `json:"message_id"`
			UserID    string `json:"user_id"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		log.Printf("[Messages] Deleting message %s by user %s", req.MessageID, req.UserID)

		anonKey := os.Getenv("SUPABASE_ANON_KEY")
		client, err := supabase.NewClient(os.Getenv("SUPABASE_URL"), anonKey, &supabase.ClientOptions{
			Headers: map[string]string{
				"Authorization": token,
				"apikey":        anonKey,
			},
		})
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to initialize client"})
			return
		}

		// Verify sender owns this message
		var messages []struct {
			SenderID string `json:"sender_id"`
		}
		msgData, _, _ := client.From("messages").
			Select("sender_id", "exact", false).
			Eq("id", req.MessageID).
			Execute()
		json.Unmarshal(msgData, &messages)

		if len(messages) == 0 {
			c.JSON(http.StatusNotFound, gin.H{"error": "Message not found"})
			return
		}

		if messages[0].SenderID != req.UserID {
			c.JSON(http.StatusForbidden, gin.H{"error": "You can only delete your own messages"})
			return
		}

		// Soft delete
		_, _, err = client.From("messages").
			Update(map[string]interface{}{
				"is_deleted": true,
				"deleted_at": time.Now().Format(time.RFC3339),
			}, "", "").
			Eq("id", req.MessageID).
			Execute()

		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete message: " + err.Error()})
			return
		}

		c.JSON(http.StatusOK, gin.H{"message": "Message deleted"})
	}
}

// GetConversations returns all active conversations (matches with message info)
func GetConversations(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		userID := c.Query("user_id")
		if userID == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "user_id is required"})
			return
		}

		log.Printf("[Conversations] Fetching for user: %s", userID)

		anonKey := os.Getenv("SUPABASE_ANON_KEY")
		client, err := supabase.NewClient(os.Getenv("SUPABASE_URL"), anonKey, &supabase.ClientOptions{
			Headers: map[string]string{
				"Authorization": token,
				"apikey":        anonKey,
			},
		})
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to initialize client"})
			return
		}

		// Get all active matches
		var allMatches []struct {
			ID            string `json:"id"`
			User1ID       string `json:"user1_id"`
			User2ID       string `json:"user2_id"`
			MatchedAt     string `json:"matched_at"`
			LastMessageAt string `json:"last_message_at"`
		}

		// Query for user1_id
		data1, _, _ := client.From("matches").
			Select("id, user1_id, user2_id, matched_at, last_message_at", "exact", false).
			Eq("user1_id", userID).
			Eq("status", "active").
			Execute()
		json.Unmarshal(data1, &allMatches)

		// Query for user2_id
		var matches2 []struct {
			ID            string `json:"id"`
			User1ID       string `json:"user1_id"`
			User2ID       string `json:"user2_id"`
			MatchedAt     string `json:"matched_at"`
			LastMessageAt string `json:"last_message_at"`
		}
		data2, _, _ := client.From("matches").
			Select("id, user1_id, user2_id, matched_at, last_message_at", "exact", false).
			Eq("user2_id", userID).
			Eq("status", "active").
			Execute()
		json.Unmarshal(data2, &matches2)
		allMatches = append(allMatches, matches2...)

		// Build conversation list with enriched data
		type ConversationResponse struct {
			MatchID         string `json:"match_id"`
			OtherUserID     string `json:"other_user_id"`
			OtherUserName   string `json:"other_user_name"`
			OtherUserPhoto  string `json:"other_user_photo"`
			OtherUserOnline bool   `json:"other_user_online"`
			LastMessage     string `json:"last_message"`
			LastMessageTime string `json:"last_message_time"`
			UnreadCount     int    `json:"unread_count"`
		}
		var conversations []ConversationResponse

		for _, match := range allMatches {
			otherUserID := match.User1ID
			if match.User1ID == userID {
				otherUserID = match.User2ID
			}

			// Get other user's profile
			var profiles []struct {
				FullName string `json:"full_name"`
			}
			profileData, _, _ := client.From("profiles").
				Select("full_name", "exact", false).
				Eq("id", otherUserID).
				Execute()
			json.Unmarshal(profileData, &profiles)

			name := "User"
			if len(profiles) > 0 {
				name = profiles[0].FullName
			}

			// Get other user's photo
			var photos []struct {
				PhotoURL string `json:"photo_url"`
			}
			photoData, _, _ := client.From("user_photos").
				Select("photo_url", "exact", false).
				Eq("user_id", otherUserID).
				Eq("is_main", "true").
				Execute()
			json.Unmarshal(photoData, &photos)

			photo := ""
			if len(photos) > 0 {
				photo = photos[0].PhotoURL
			}

			// Get last message
			var lastMessages []struct {
				Content   string `json:"content"`
				CreatedAt string `json:"created_at"`
			}
			lastMsgData, _, _ := client.From("messages").
				Select("content, created_at", "exact", false).
				Eq("match_id", match.ID).
				Eq("is_deleted", "false").
				Order("created_at.desc", nil).
				Limit(1, "").
				Execute()
			json.Unmarshal(lastMsgData, &lastMessages)

			lastMessage := "Start a conversation!"
			lastMessageTime := match.MatchedAt
			if len(lastMessages) > 0 {
				lastMessage = lastMessages[0].Content
				lastMessageTime = lastMessages[0].CreatedAt
			}

			// Count unread messages
			var unreadMessages []struct {
				ID string `json:"id"`
			}
			unreadData, _, _ := client.From("messages").
				Select("id", "exact", false).
				Eq("match_id", match.ID).
				Neq("sender_id", userID).
				Eq("is_read", "false").
				Execute()
			json.Unmarshal(unreadData, &unreadMessages)

			conversations = append(conversations, ConversationResponse{
				MatchID:         match.ID,
				OtherUserID:     otherUserID,
				OtherUserName:   name,
				OtherUserPhoto:  photo,
				OtherUserOnline: false, // TODO: Implement real online check
				LastMessage:     lastMessage,
				LastMessageTime: lastMessageTime,
				UnreadCount:     len(unreadMessages),
			})
		}

		log.Printf("[Conversations] Returning %d conversations", len(conversations))
		c.JSON(http.StatusOK, gin.H{"conversations": conversations})
	}
}
