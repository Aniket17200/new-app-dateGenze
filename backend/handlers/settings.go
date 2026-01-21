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

// GetNotificationSettings retrieves user's notification preferences
func GetNotificationSettings(cfg interface{}) gin.HandlerFunc {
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

		log.Printf("[NotificationSettings] Fetching for user: %s", userID)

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

		var settings []struct {
			PushSettings  map[string]interface{} `json:"push_settings"`
			EmailSettings map[string]interface{} `json:"email_settings"`
		}

		data, _, err := client.From("user_notification_settings").
			Select("*", "exact", false).
			Eq("user_id", userID).
			Execute()

		if err != nil {
			// If table doesn't exist or no settings, return defaults
			c.JSON(http.StatusOK, gin.H{"settings": nil})
			return
		}

		json.Unmarshal(data, &settings)

		if len(settings) > 0 {
			c.JSON(http.StatusOK, gin.H{
				"settings": map[string]interface{}{
					"push":  settings[0].PushSettings,
					"email": settings[0].EmailSettings,
				},
			})
		} else {
			c.JSON(http.StatusOK, gin.H{"settings": nil})
		}
	}
}

// UpdateNotificationSettings saves notification preferences
func UpdateNotificationSettings(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		var req struct {
			UserID string                 `json:"user_id"`
			Push   map[string]interface{} `json:"push"`
			Email  map[string]interface{} `json:"email"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		if req.UserID == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "user_id is required"})
			return
		}

		log.Printf("[NotificationSettings] Saving for user: %s", req.UserID)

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

		// Upsert settings
		settingsData := map[string]interface{}{
			"user_id":        req.UserID,
			"push_settings":  req.Push,
			"email_settings": req.Email,
			"updated_at":     time.Now().Format(time.RFC3339),
		}

		_, _, err = client.From("user_notification_settings").
			Upsert(settingsData, "user_id", "", "").
			Execute()

		if err != nil {
			log.Printf("[NotificationSettings] Error saving: %v", err)
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to save settings: " + err.Error()})
			return
		}

		c.JSON(http.StatusOK, gin.H{"message": "Notification settings saved"})
	}
}

// GetPrivacySettings retrieves user's privacy preferences
func GetPrivacySettings(cfg interface{}) gin.HandlerFunc {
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

		log.Printf("[PrivacySettings] Fetching for user: %s", userID)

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

		// Get from profiles table (is_visible) and user_privacy_settings if exists
		var profiles []struct {
			IsVisible bool `json:"is_visible"`
		}
		profileData, _, _ := client.From("profiles").
			Select("is_visible", "exact", false).
			Eq("id", userID).
			Execute()
		json.Unmarshal(profileData, &profiles)

		// Try to get privacy settings from dedicated table
		var privacySettings []struct {
			IsIncognito     bool   `json:"is_incognito"`
			ActivityStatus  string `json:"activity_status"`
			ShareActivity   bool   `json:"share_activity"`
			PersonalizedAds bool   `json:"personalized_ads"`
		}
		privacyData, _, _ := client.From("user_privacy_settings").
			Select("*", "exact", false).
			Eq("user_id", userID).
			Execute()
		json.Unmarshal(privacyData, &privacySettings)

		response := map[string]interface{}{
			"is_visible":       true,
			"is_incognito":     false,
			"activity_status":  "matches",
			"share_activity":   true,
			"personalized_ads": false,
		}

		if len(profiles) > 0 {
			response["is_visible"] = profiles[0].IsVisible
		}
		if len(privacySettings) > 0 {
			response["is_incognito"] = privacySettings[0].IsIncognito
			response["activity_status"] = privacySettings[0].ActivityStatus
			response["share_activity"] = privacySettings[0].ShareActivity
			response["personalized_ads"] = privacySettings[0].PersonalizedAds
		}

		c.JSON(http.StatusOK, gin.H{"settings": response})
	}
}

// UpdatePrivacySettings saves privacy preferences
func UpdatePrivacySettings(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		var req struct {
			UserID          string `json:"user_id"`
			IsVisible       bool   `json:"is_visible"`
			IsIncognito     bool   `json:"is_incognito"`
			ActivityStatus  string `json:"activity_status"`
			ShareActivity   bool   `json:"share_activity"`
			PersonalizedAds bool   `json:"personalized_ads"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		if req.UserID == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "user_id is required"})
			return
		}

		log.Printf("[PrivacySettings] Saving for user: %s", req.UserID)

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

		// Update profiles table is_visible
		_, _, _ = client.From("profiles").
			Update(map[string]interface{}{
				"is_visible": req.IsVisible,
				"updated_at": time.Now().Format(time.RFC3339),
			}, "", "").
			Eq("id", req.UserID).
			Execute()

		// Upsert privacy settings
		privacyData := map[string]interface{}{
			"user_id":          req.UserID,
			"is_incognito":     req.IsIncognito,
			"activity_status":  req.ActivityStatus,
			"share_activity":   req.ShareActivity,
			"personalized_ads": req.PersonalizedAds,
			"updated_at":       time.Now().Format(time.RFC3339),
		}

		_, _, err = client.From("user_privacy_settings").
			Upsert(privacyData, "user_id", "", "").
			Execute()

		if err != nil {
			log.Printf("[PrivacySettings] Error saving: %v", err)
			// Non-critical - just log it
		}

		c.JSON(http.StatusOK, gin.H{"message": "Privacy settings saved"})
	}
}

// GetBlockedUsers returns list of users blocked by the current user
func GetBlockedUsers(cfg interface{}) gin.HandlerFunc {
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

		log.Printf("[BlockedUsers] Fetching for user: %s", userID)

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

		var blocks []struct {
			BlockedID string `json:"blocked_id"`
			CreatedAt string `json:"created_at"`
		}
		data, _, err := client.From("user_blocks").
			Select("blocked_id, created_at", "exact", false).
			Eq("blocker_id", userID).
			Execute()

		if err != nil {
			c.JSON(http.StatusOK, gin.H{"blocked_users": []interface{}{}})
			return
		}
		json.Unmarshal(data, &blocks)

		// Enrich with profile data
		type BlockedUserResponse struct {
			BlockedID     string `json:"blocked_id"`
			BlockedName   string `json:"blocked_name"`
			BlockedAvatar string `json:"blocked_avatar"`
			CreatedAt     string `json:"created_at"`
		}
		var response []BlockedUserResponse

		for _, block := range blocks {
			// Get profile
			var profiles []struct {
				FullName string `json:"full_name"`
			}
			profileData, _, _ := client.From("profiles").
				Select("full_name", "exact", false).
				Eq("id", block.BlockedID).
				Execute()
			json.Unmarshal(profileData, &profiles)

			name := "User"
			if len(profiles) > 0 {
				name = profiles[0].FullName
			}

			// Get photo
			var photos []struct {
				PhotoURL string `json:"photo_url"`
			}
			photoData, _, _ := client.From("user_photos").
				Select("photo_url", "exact", false).
				Eq("user_id", block.BlockedID).
				Eq("is_main", "true").
				Execute()
			json.Unmarshal(photoData, &photos)

			avatar := ""
			if len(photos) > 0 {
				avatar = photos[0].PhotoURL
			}

			response = append(response, BlockedUserResponse{
				BlockedID:     block.BlockedID,
				BlockedName:   name,
				BlockedAvatar: avatar,
				CreatedAt:     block.CreatedAt,
			})
		}

		c.JSON(http.StatusOK, gin.H{"blocked_users": response})
	}
}

// UnblockUser removes a user from the block list
func UnblockUser(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		var req struct {
			BlockerID string `json:"blocker_id"`
			BlockedID string `json:"blocked_id"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		if req.BlockerID == "" || req.BlockedID == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "blocker_id and blocked_id are required"})
			return
		}

		log.Printf("[UnblockUser] %s unblocking %s", req.BlockerID, req.BlockedID)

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

		_, _, err = client.From("user_blocks").
			Delete("", "").
			Eq("blocker_id", req.BlockerID).
			Eq("blocked_id", req.BlockedID).
			Execute()

		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to unblock user: " + err.Error()})
			return
		}

		c.JSON(http.StatusOK, gin.H{"message": "User unblocked successfully"})
	}
}
