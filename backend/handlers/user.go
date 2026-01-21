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

// GetUserProfile returns the full profile for a user (for My Profile page)
func GetUserProfile(cfg interface{}) gin.HandlerFunc {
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

		log.Printf("[Profile] Fetching profile for user: %s", userID)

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

		// Get profile data
		var profiles []struct {
			ID          string   `json:"id"`
			FullName    string   `json:"full_name"`
			DisplayName string   `json:"display_name"`
			DateOfBirth string   `json:"date_of_birth"`
			Gender      string   `json:"gender"`
			Bio         string   `json:"bio"`
			Interests   []string `json:"interests"`
			LookingFor  string   `json:"looking_for"`
			City        string   `json:"city"`
			Country     string   `json:"country"`
			IsVerified  bool     `json:"is_verified_profile"`
			VoiceBioURL string   `json:"voice_bio_url"`
		}

		profileData, _, err := client.From("profiles").
			Select("*", "exact", false).
			Eq("id", userID).
			Execute()
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch profile: " + err.Error()})
			return
		}
		json.Unmarshal(profileData, &profiles)

		if len(profiles) == 0 {
			c.JSON(http.StatusNotFound, gin.H{"error": "Profile not found"})
			return
		}

		profile := profiles[0]

		// Get user photos
		var photos []struct {
			ID           string `json:"id"`
			PhotoURL     string `json:"photo_url"`
			IsMain       bool   `json:"is_main"`
			DisplayOrder int    `json:"display_order"`
		}
		photoData, _, _ := client.From("user_photos").
			Select("id, photo_url, is_main, display_order", "exact", false).
			Eq("user_id", userID).
			Eq("status", "approved").
			Order("display_order", nil).
			Execute()
		json.Unmarshal(photoData, &photos)

		// Get user preferences/settings from users table
		var users []struct {
			Email           string `json:"email"`
			PhoneNumber     string `json:"phone_number"`
			PreferredGender string `json:"preferred_gender"`
			PreferredAgeMin int    `json:"preferred_age_min"`
			PreferredAgeMax int    `json:"preferred_age_max"`
			MaxDistanceKm   int    `json:"max_distance_km"`
		}
		userData, _, _ := client.From("users").
			Select("email, phone_number, preferred_gender, preferred_age_min, preferred_age_max, max_distance_km", "exact", false).
			Eq("id", userID).
			Execute()
		json.Unmarshal(userData, &users)

		// Calculate age
		age := calculateAge(profile.DateOfBirth)

		// Build gallery URLs
		var gallery []string
		var mainPhoto string
		for _, photo := range photos {
			gallery = append(gallery, photo.PhotoURL)
			if photo.IsMain {
				mainPhoto = photo.PhotoURL
			}
		}
		if mainPhoto == "" && len(gallery) > 0 {
			mainPhoto = gallery[0]
		}

		// Build response
		response := map[string]interface{}{
			"id":          profile.ID,
			"name":        profile.FullName,
			"displayName": profile.DisplayName,
			"age":         age,
			"gender":      profile.Gender,
			"bio":         profile.Bio,
			"interests":   profile.Interests,
			"lookingFor":  profile.LookingFor,
			"city":        profile.City,
			"country":     profile.Country,
			"isVerified":  profile.IsVerified,
			"avatar":      mainPhoto,
			"gallery":     gallery,
			"photos":      photos,
		}

		if len(users) > 0 {
			response["email"] = users[0].Email
			response["phone"] = users[0].PhoneNumber
			response["preferences"] = map[string]interface{}{
				"preferredGender": users[0].PreferredGender,
				"ageMin":          users[0].PreferredAgeMin,
				"ageMax":          users[0].PreferredAgeMax,
				"maxDistance":     users[0].MaxDistanceKm,
			}
		}

		c.JSON(http.StatusOK, gin.H{"profile": response})
	}
}

// UpdateProfile updates user profile information
func UpdateProfile(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		var req struct {
			UserID      string   `json:"user_id"`
			FullName    string   `json:"full_name"`
			DisplayName string   `json:"display_name"`
			Bio         string   `json:"bio"`
			Interests   []string `json:"interests"`
			LookingFor  string   `json:"looking_for"`
			City        string   `json:"city"`
			Gender      string   `json:"gender"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		if req.UserID == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "user_id is required"})
			return
		}

		log.Printf("[Profile] Updating profile for user: %s", req.UserID)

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

		// Build update data (only include non-empty fields)
		updateData := map[string]interface{}{
			"updated_at": time.Now().Format(time.RFC3339),
		}

		if req.FullName != "" {
			updateData["full_name"] = req.FullName
		}
		if req.DisplayName != "" {
			updateData["display_name"] = req.DisplayName
		}
		if req.Bio != "" {
			updateData["bio"] = req.Bio
		}
		if len(req.Interests) > 0 {
			updateData["interests"] = req.Interests
		}
		if req.LookingFor != "" {
			updateData["looking_for"] = req.LookingFor
		}
		if req.City != "" {
			updateData["city"] = req.City
		}
		if req.Gender != "" {
			updateData["gender"] = normalizeGender(req.Gender)
		}

		_, _, err = client.From("profiles").Update(updateData, "", "").Eq("id", req.UserID).Execute()
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update profile: " + err.Error()})
			return
		}

		c.JSON(http.StatusOK, gin.H{"message": "Profile updated successfully"})
	}
}

// GetUserSettings returns user settings/preferences
func GetUserSettings(cfg interface{}) gin.HandlerFunc {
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

		log.Printf("[Settings] Fetching settings for user: %s", userID)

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

		// Get user data from users table
		var users []struct {
			Email           string `json:"email"`
			PhoneNumber     string `json:"phone_number"`
			PreferredGender string `json:"preferred_gender"`
			PreferredAgeMin int    `json:"preferred_age_min"`
			PreferredAgeMax int    `json:"preferred_age_max"`
			MaxDistanceKm   int    `json:"max_distance_km"`
			IsEmailVerified bool   `json:"is_email_verified"`
			IsPhoneVerified bool   `json:"is_phone_verified"`
		}
		userData, _, err := client.From("users").
			Select("*", "exact", false).
			Eq("id", userID).
			Execute()
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch user: " + err.Error()})
			return
		}
		json.Unmarshal(userData, &users)

		if len(users) == 0 {
			c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
			return
		}

		// Get profile data
		var profiles []struct {
			FullName    string `json:"full_name"`
			DisplayName string `json:"display_name"`
			DateOfBirth string `json:"date_of_birth"`
			Bio         string `json:"bio"`
		}
		profileData, _, _ := client.From("profiles").
			Select("full_name, display_name, date_of_birth, bio", "exact", false).
			Eq("id", userID).
			Execute()
		json.Unmarshal(profileData, &profiles)

		user := users[0]

		response := map[string]interface{}{
			"account": map[string]interface{}{
				"email":           user.Email,
				"phone":           user.PhoneNumber,
				"isEmailVerified": user.IsEmailVerified,
				"isPhoneVerified": user.IsPhoneVerified,
			},
			"discovery": map[string]interface{}{
				"preferredGender": user.PreferredGender,
				"ageMin":          user.PreferredAgeMin,
				"ageMax":          user.PreferredAgeMax,
				"maxDistance":     user.MaxDistanceKm,
			},
		}

		if len(profiles) > 0 {
			response["account"].(map[string]interface{})["displayName"] = profiles[0].DisplayName
			response["account"].(map[string]interface{})["fullName"] = profiles[0].FullName
			response["account"].(map[string]interface{})["dateOfBirth"] = profiles[0].DateOfBirth
			response["account"].(map[string]interface{})["bio"] = profiles[0].Bio
		}

		c.JSON(http.StatusOK, gin.H{"settings": response})
	}
}

// UpdateUserSettings updates user settings/preferences
func UpdateUserSettings(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		var req struct {
			UserID          string `json:"user_id"`
			FullName        string `json:"full_name"`
			DisplayName     string `json:"display_name"`
			DateOfBirth     string `json:"date_of_birth"`
			Bio             string `json:"bio"`
			PreferredGender string `json:"preferred_gender"`
			AgeMin          int    `json:"age_min"`
			AgeMax          int    `json:"age_max"`
			MaxDistance     int    `json:"max_distance"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		if req.UserID == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "user_id is required"})
			return
		}

		log.Printf("[Settings] Updating settings for user: %s", req.UserID)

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

		// Update users table (preferences)
		userUpdate := map[string]interface{}{
			"updated_at": time.Now().Format(time.RFC3339),
		}

		if req.PreferredGender != "" {
			userUpdate["preferred_gender"] = req.PreferredGender
		}
		if req.AgeMin > 0 {
			if req.AgeMin < 18 {
				req.AgeMin = 18
			}
			userUpdate["preferred_age_min"] = req.AgeMin
		}
		if req.AgeMax > 0 {
			if req.AgeMax < req.AgeMin {
				req.AgeMax = req.AgeMin
			}
			userUpdate["preferred_age_max"] = req.AgeMax
		}
		if req.MaxDistance > 0 {
			if req.MaxDistance > 500 {
				req.MaxDistance = 500
			}
			userUpdate["max_distance_km"] = req.MaxDistance
		}

		_, _, err = client.From("users").Update(userUpdate, "", "").Eq("id", req.UserID).Execute()
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update user settings: " + err.Error()})
			return
		}

		// Update profile table if needed
		if req.DisplayName != "" || req.Bio != "" || req.FullName != "" || req.DateOfBirth != "" {
			profileUpdate := map[string]interface{}{
				"updated_at": time.Now().Format(time.RFC3339),
			}
			if req.DisplayName != "" {
				profileUpdate["display_name"] = req.DisplayName
			}
			if req.FullName != "" {
				profileUpdate["full_name"] = req.FullName
			}
			if req.Bio != "" {
				profileUpdate["bio"] = req.Bio
			}
			if req.DateOfBirth != "" {
				profileUpdate["date_of_birth"] = req.DateOfBirth
				// Recalculate age logic could be here if stored separately, but we calculate on fly
			}
			_, _, _ = client.From("profiles").Update(profileUpdate, "", "").Eq("id", req.UserID).Execute()
		}

		c.JSON(http.StatusOK, gin.H{"message": "Settings updated successfully"})
	}
}

// DeleteUserAccount handles account deletion
func DeleteUserAccount(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		var req struct {
			UserID   string `json:"user_id"`
			Password string `json:"password"` // For confirmation
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		if req.UserID == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "user_id is required"})
			return
		}

		log.Printf("[Account] Deleting account for user: %s", req.UserID)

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

		// Soft delete - mark as inactive instead of hard delete
		// This preserves data for legal/compliance reasons
		_, _, err = client.From("users").
			Update(map[string]interface{}{
				"is_active":  false,
				"updated_at": time.Now().Format(time.RFC3339),
			}, "", "").
			Eq("id", req.UserID).
			Execute()

		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete account: " + err.Error()})
			return
		}

		// Also hide profile
		_, _, _ = client.From("profiles").
			Update(map[string]interface{}{
				"is_visible": false,
				"updated_at": time.Now().Format(time.RFC3339),
			}, "", "").
			Eq("id", req.UserID).
			Execute()

		c.JSON(http.StatusOK, gin.H{"message": "Account deleted successfully"})
	}
}

// UpdateLastActive updates the user's last active timestamp
func UpdateLastActive(cfg interface{}) gin.HandlerFunc {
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

		_, _, _ = client.From("users").
			Update(map[string]interface{}{
				"last_active_at": time.Now().Format(time.RFC3339),
			}, "", "").
			Eq("id", userID).
			Execute()

		c.JSON(http.StatusOK, gin.H{"message": "Updated"})
	}
}
