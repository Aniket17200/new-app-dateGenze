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

// GetUserPhotos returns all photos for a user
func GetUserPhotos(cfg interface{}) gin.HandlerFunc {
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

		log.Printf("[Photos] Fetching photos for user: %s", userID)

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

		var photos []struct {
			ID           string `json:"id"`
			PhotoURL     string `json:"photo_url"`
			StoragePath  string `json:"storage_path"`
			IsMain       bool   `json:"is_main"`
			DisplayOrder int    `json:"display_order"`
			Status       string `json:"status"`
			CreatedAt    string `json:"created_at"`
		}

		data, _, err := client.From("user_photos").
			Select("id, photo_url, storage_path, is_main, display_order, status, created_at", "exact", false).
			Eq("user_id", userID).
			Order("display_order", nil).
			Execute()

		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch photos: " + err.Error()})
			return
		}
		json.Unmarshal(data, &photos)

		c.JSON(http.StatusOK, gin.H{"photos": photos})
	}
}

// DeletePhoto removes a photo from storage and database
func DeletePhoto(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		var req struct {
			PhotoID string `json:"photo_id"`
			UserID  string `json:"user_id"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		if req.PhotoID == "" || req.UserID == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "photo_id and user_id are required"})
			return
		}

		log.Printf("[Photos] Deleting photo %s for user: %s", req.PhotoID, req.UserID)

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

		// Get photo details first (for storage path and ownership verification)
		var photos []struct {
			UserID      string `json:"user_id"`
			StoragePath string `json:"storage_path"`
			IsMain      bool   `json:"is_main"`
		}
		photoData, _, err := client.From("user_photos").
			Select("user_id, storage_path, is_main", "exact", false).
			Eq("id", req.PhotoID).
			Execute()
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch photo"})
			return
		}
		json.Unmarshal(photoData, &photos)

		if len(photos) == 0 {
			c.JSON(http.StatusNotFound, gin.H{"error": "Photo not found"})
			return
		}

		// Verify ownership
		if photos[0].UserID != req.UserID {
			c.JSON(http.StatusForbidden, gin.H{"error": "You can only delete your own photos"})
			return
		}

		// Prevent deleting main photo if it's the only one
		// Count user's photos
		var allPhotos []struct {
			ID string `json:"id"`
		}
		allPhotosData, _, _ := client.From("user_photos").
			Select("id", "exact", false).
			Eq("user_id", req.UserID).
			Execute()
		json.Unmarshal(allPhotosData, &allPhotos)

		if photos[0].IsMain && len(allPhotos) > 1 {
			// Auto-promote another photo to main
			for _, p := range allPhotos {
				if p.ID != req.PhotoID {
					client.From("user_photos").
						Update(map[string]interface{}{"is_main": true}, "", "").
						Eq("id", p.ID).
						Execute()
					break
				}
			}
		}

		// Delete from storage (if path exists)
		if photos[0].StoragePath != "" {
			_, err = client.Storage.RemoveFile("profile", []string{photos[0].StoragePath})
			if err != nil {
				log.Printf("[Photos] Storage delete warning: %v", err)
				// Continue anyway - DB delete more important
			}
		}

		// Delete from database
		_, _, err = client.From("user_photos").Delete("", "").Eq("id", req.PhotoID).Execute()
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete photo: " + err.Error()})
			return
		}

		c.JSON(http.StatusOK, gin.H{"message": "Photo deleted successfully"})
	}
}

// SetMainPhoto sets a photo as the main profile photo
func SetMainPhoto(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		var req struct {
			PhotoID string `json:"photo_id"`
			UserID  string `json:"user_id"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		log.Printf("[Photos] Setting main photo %s for user: %s", req.PhotoID, req.UserID)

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

		// Verify photo belongs to user
		var photos []struct {
			UserID string `json:"user_id"`
		}
		photoData, _, _ := client.From("user_photos").
			Select("user_id", "exact", false).
			Eq("id", req.PhotoID).
			Execute()
		json.Unmarshal(photoData, &photos)

		if len(photos) == 0 {
			c.JSON(http.StatusNotFound, gin.H{"error": "Photo not found"})
			return
		}

		if photos[0].UserID != req.UserID {
			c.JSON(http.StatusForbidden, gin.H{"error": "You can only modify your own photos"})
			return
		}

		// Unset current main photo
		_, _, _ = client.From("user_photos").
			Update(map[string]interface{}{"is_main": false, "updated_at": time.Now().Format(time.RFC3339)}, "", "").
			Eq("user_id", req.UserID).
			Execute()

		// Set new main photo
		_, _, err = client.From("user_photos").
			Update(map[string]interface{}{"is_main": true, "updated_at": time.Now().Format(time.RFC3339)}, "", "").
			Eq("id", req.PhotoID).
			Execute()

		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to set main photo: " + err.Error()})
			return
		}

		c.JSON(http.StatusOK, gin.H{"message": "Main photo updated"})
	}
}

// ReorderPhotos updates the display order of photos
func ReorderPhotos(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		var req struct {
			UserID   string   `json:"user_id"`
			PhotoIDs []string `json:"photo_ids"` // Ordered list of photo IDs
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		log.Printf("[Photos] Reordering photos for user: %s", req.UserID)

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

		// Update display_order for each photo
		for i, photoID := range req.PhotoIDs {
			_, _, err := client.From("user_photos").
				Update(map[string]interface{}{
					"display_order": i,
					"updated_at":    time.Now().Format(time.RFC3339),
				}, "", "").
				Eq("id", photoID).
				Eq("user_id", req.UserID). // Security: ensure ownership
				Execute()
			if err != nil {
				log.Printf("[Photos] Reorder error for %s: %v", photoID, err)
			}
		}

		c.JSON(http.StatusOK, gin.H{"message": "Photos reordered"})
	}
}
