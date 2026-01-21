package handlers

import (
	"encoding/json"
	"net/http"
	"os"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/supabase-community/supabase-go"
)

// GetNotifications fetches notifications for a user
func GetNotifications(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		userID := c.Query("user_id")

		if token == "" || userID == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Missing auth or user_id"})
			return
		}

		anonKey := os.Getenv("SUPABASE_ANON_KEY")
		client, err := supabase.NewClient(os.Getenv("SUPABASE_URL"), anonKey, &supabase.ClientOptions{
			Headers: map[string]string{"Authorization": token, "apikey": anonKey},
		})
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Client error"})
			return
		}

		var notifs []struct {
			ID        string    `json:"id"`
			Type      string    `json:"type"`
			Title     string    `json:"title"`
			Body      string    `json:"body"`
			IsRead    bool      `json:"is_read"`
			CreatedAt time.Time `json:"created_at"`
			ActionURL string    `json:"action_url"`
		}

		data, _, err := client.From("notifications").
			Select("*", "exact", false).
			Eq("user_id", userID).
			Order("created_at.desc", nil).
			Limit(50, "").
			Execute()

		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		json.Unmarshal(data, &notifs)

		c.JSON(http.StatusOK, gin.H{"notifications": notifs})
	}
}

// MarkNotificationRead marks a notification as read
func MarkNotificationRead(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		var req struct {
			NotificationID string `json:"notification_id"`
			UserID         string `json:"user_id"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		if req.NotificationID == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "notification_id is required"})
			return
		}

		anonKey := os.Getenv("SUPABASE_ANON_KEY")
		client, err := supabase.NewClient(os.Getenv("SUPABASE_URL"), anonKey, &supabase.ClientOptions{
			Headers: map[string]string{"Authorization": token, "apikey": anonKey},
		})
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Client error"})
			return
		}

		_, _, err = client.From("notifications").
			Update(map[string]interface{}{
				"is_read": true,
				"read_at": time.Now().Format(time.RFC3339),
			}, "", "").
			Eq("id", req.NotificationID).
			Execute()

		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to mark as read: " + err.Error()})
			return
		}

		c.JSON(http.StatusOK, gin.H{"message": "Notification marked as read"})
	}
}
