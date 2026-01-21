package handlers

import (
	"backend/config"
	"backend/models"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/supabase-community/supabase-go"
)

// CreateProfile handles creating or updating a user profile
func CreateProfile(cfg *config.AppConfig) gin.HandlerFunc {
	return func(c *gin.Context) {
		var req models.CreateProfileRequest
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		if req.ID == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "User ID is required"})
			return
		}

		log.Printf("CreateProfile called for User ID: %s", req.ID)

		// Calculate DOB from Age roughly (since frontend only sends age)
		birthYear := time.Now().Year() - req.Age
		dob := fmt.Sprintf("%d-01-01", birthYear) // Approximate Jan 1st

		// Normalize gender value to match database constraint (male, female, other)
		normalizedGender := normalizeGender(req.Gender)

		profileData := map[string]interface{}{
			"id":            req.ID,
			"full_name":     req.FullName,
			"date_of_birth": dob,
			"gender":        normalizedGender,
			"bio":           req.Bio,
			"city":          req.City,
			"latitude":      req.Latitude,
			"longitude":     req.Longitude,
			"country":       "India", // Default
			"updated_at":    time.Now().Format(time.RFC3339),
		}

		// Create a new Supabase client for this request with the user's token
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		// Debug: Print key info
		anonKey := os.Getenv("SUPABASE_ANON_KEY")
		if len(anonKey) > 10 {
			log.Printf("Using Supabase Key: %s...", anonKey[:10])
		} else {
			log.Printf("Using Supabase Key: (too short) %s", anonKey)
		}

		client, err := supabase.NewClient(os.Getenv("SUPABASE_URL"), anonKey, &supabase.ClientOptions{
			Headers: map[string]string{
				"Authorization": token,
				"apikey":        anonKey,
			},
		})
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to initialize auth client"})
			return
		}

		// Upsert Profile manually (Check exists -> Insert/Update) to avoid PGRST301
		log.Printf("Checking existence for User ID: %s", req.ID)

		var results []interface{}
		resBytes, _, err := client.From("profiles").Select("id", "exact", false).Eq("id", req.ID).Execute()
		if err != nil {
			// If the token is invalid (PGRST301), return 401 so frontend can logout
			if containsPGRST301(err.Error()) {
				c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid or expired token (PGRST301). Please login again."})
				return
			}
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to check profile existence: " + err.Error()})
			return
		}

		if err := json.Unmarshal(resBytes, &results); err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to parse profile check result"})
			return
		}

		if len(results) > 0 {
			// Update
			log.Println("Profile exists, updating...")
			_, _, err = client.From("profiles").Update(profileData, "", "").Eq("id", req.ID).Execute()
		} else {
			// Insert
			log.Println("Profile does not exist, inserting...")
			_, _, err = client.From("profiles").Insert(profileData, false, "", "", "").Execute()
		}

		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to save profile: " + err.Error()})
			return
		}

		// Update User Profile Complete Status
		_, _, err = client.From("users").Update(map[string]interface{}{"is_profile_complete": true}, "", "").Eq("id", req.ID).Execute()
		if err != nil {
			// Log error but success profile creation is main goal
			fmt.Println("Error updating user status:", err)
		}

		c.JSON(http.StatusOK, gin.H{"message": "Profile updated successfully"})
	}
}

// UploadPhoto handles uploading a photo to Supabase Storage
func UploadPhoto(cfg *config.AppConfig) gin.HandlerFunc {
	return func(c *gin.Context) {
		// Multipart form
		userID := c.PostForm("user_id")
		isMain := c.PostForm("is_main") == "true"
		token := c.GetHeader("Authorization")

		log.Printf("UploadPhoto called. UserID: '%s', IsMain: %v", userID, isMain)

		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		client, err := supabase.NewClient(os.Getenv("SUPABASE_URL"), os.Getenv("SUPABASE_ANON_KEY"), &supabase.ClientOptions{
			Headers: map[string]string{
				"Authorization": token,
				"apikey":        os.Getenv("SUPABASE_ANON_KEY"),
			},
		})
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to initialize auth client"})
			return
		}

		if userID == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "User ID is required"})
			return
		}

		file, header, err := c.Request.FormFile("photo")
		if err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Photo file is required"})
			return
		}
		defer file.Close()

		// Generate file path
		fileExt := filepath.Ext(header.Filename)
		if fileExt == "" {
			fileExt = ".jpg"
		}
		fileName := fmt.Sprintf("%d%s", time.Now().UnixNano(), fileExt) // Unique name
		filePath := fmt.Sprintf("%s/%s", userID, fileName)              // Folder per user

		// Upload to "profile" bucket
		// Note: Ensure reasonable file size limit in Nginx/Gin if prod
		// Using the Storage client from supabase-go
		// UploadFile(bucketId, path, file) matches standard usage
		// Note: file is multipart.File which implements Reader
		_, err = client.Storage.UploadFile("profile", filePath, file)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Storage upload failed: " + err.Error()})
			return
		}

		// Get Public URL
		publicURLRes := client.Storage.GetPublicUrl("profile", filePath)
		publicURL := publicURLRes.SignedURL

		// Calculate next display_order
		var count []struct {
			ID string `json:"id"`
		}
		countData, _, _ := client.From("user_photos").
			Select("id", "exact", false).
			Eq("user_id", userID).
			Execute()
		json.Unmarshal(countData, &count)
		displayOrder := len(count)

		// Insert into user_photos table
		photoData := map[string]interface{}{
			"user_id":       userID,
			"photo_url":     publicURL,
			"storage_path":  filePath,
			"is_main":       isMain,
			"status":        "approved",
			"display_order": displayOrder,
		}

		// If main photo, unset other main photos for this user?
		// Logic: if isMain, update others to false first.
		if isMain {
			client.From("user_photos").
				Update(map[string]interface{}{"is_main": false}, "", "").
				Eq("user_id", userID).
				Execute()
		}

		_, _, err = client.From("user_photos").Insert(photoData, false, "", "", "").Execute()
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Database insert failed: " + err.Error()})
			return
		}

		c.JSON(http.StatusOK, gin.H{
			"message": "Photo uploaded successfully",
			"url":     publicURL,
		})
	}
}
