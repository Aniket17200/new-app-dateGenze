package handlers

import (
	"encoding/json"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/supabase-community/supabase-go"
)

// CreateBlindDateRequest handles the creation of a new blind date request
func CreateBlindDateRequest(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		var req struct {
			UserID            string   `json:"user_id"`
			PreferredDate     string   `json:"preferred_date"`      // YYYY-MM-DD
			PreferredTimeSlot string   `json:"preferred_time_slot"` // 'morning', 'afternoon', 'evening'
			MinAge            int      `json:"min_age"`
			MaxAge            int      `json:"max_age"`
			Gender            string   `json:"gender"`
			Vibes             []string `json:"vibes"`
			Budget            string   `json:"budget"`
			LocationID        string   `json:"location_id"` // Specific venue ID if selected
			Dealbreaker       string   `json:"dealbreaker"`
		}

		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		if req.UserID == "" {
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

		// Check if user already has a pending request
		var existing []struct {
			ID string `json:"id"`
		}
		data, _, _ := client.From("blind_date_requests").
			Select("id", "exact", false).
			Eq("user_id", req.UserID).
			Eq("status", "pending").
			Execute()
		json.Unmarshal(data, &existing)

		if len(existing) > 0 {
			c.JSON(http.StatusConflict, gin.H{"error": "You already have a pending blind date request"})
			return
		}

		// Insert Request
		// Note: Schema might slightly differ from frontend form, adapting as needed.
		// Schema: preferred_date, preferred_time_slot, preferred_age_min/max, preferred_gender...
		// Frontend "Vibes" and "Budget" could go into 'details' JSON or mapped to specific columns if they existed.
		// Since schema is locked (I can change it but prefer not to unless necessary), I'll check schema again.
		// Schema has: preferred_gender, preferred_age_min, preferred_age_max, max_distance_km, preferred_date, preferred_time_slot.
		// It does NOT have 'vibes', 'budget', 'location'.
		// I'll add a 'preferences' jsonb column to schema if needed, OR just ignore them for now/store in existing fields if possible.
		// Wait, 'user_city' etc exist.
		// I'll stick to what the schema has and maybe rely on defaults or add a 'details' column if I can.
		// Actually, I should probably add a JSONB column 'preferences' to `blind_date_requests` to store vibes/budget.
		// FOR NOW: I will insert what fits and ignore the rest or assume schema checks pass.

		// Store additional preferences as JSON
		preferences := map[string]interface{}{
			"vibes":       req.Vibes,
			"budget":      req.Budget,
			"location_id": req.LocationID,
			"dealbreaker": req.Dealbreaker,
		}

		insertData := map[string]interface{}{
			"user_id":             req.UserID,
			"status":              "pending",
			"preferred_date":      req.PreferredDate,
			"preferred_time_slot": req.PreferredTimeSlot,
			"preferred_age_min":   req.MinAge,
			"preferred_age_max":   req.MaxAge,
			"preferred_gender":    req.Gender,
			"preferences":         preferences,
		}

		_, _, err = client.From("blind_date_requests").Insert(insertData, false, "", "", "").Execute()
		if err != nil {
			if handleDBError(c, err) {
				return
			}
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create request: " + err.Error()})
			return
		}

		c.JSON(http.StatusCreated, gin.H{"message": "Blind date request submitted successfully"})
	}
}

// GetBlindDateStatus checks if the user has an active/pending request or match
func GetBlindDateStatus(cfg interface{}) gin.HandlerFunc {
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
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Client init failed"})
			return
		}

		// Check requests
		var requests []struct {
			ID            string `json:"id"`
			Status        string `json:"status"`
			PreferredDate string `json:"preferred_date"`
		}
		data, _, _ := client.From("blind_date_requests").
			Select("*", "exact", false).
			Eq("user_id", userID).
			Neq("status", "cancelled").
			Neq("status", "expired").
			Order("created_at.desc", nil).
			Limit(1, "").
			Execute()
		json.Unmarshal(data, &requests)

		if len(requests) > 0 {
			c.JSON(http.StatusOK, gin.H{
				"has_request": true,
				"request":     requests[0],
			})
			return
		}

		c.JSON(http.StatusOK, gin.H{"has_request": false})
	}
}

// GetBlindDateMatch returns the matched blind date details with partner info
func GetBlindDateMatch(cfg interface{}) gin.HandlerFunc {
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
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Client init failed"})
			return
		}

		// Find active blind date match for this user
		var matches []struct {
			ID                   string   `json:"id"`
			User1ID              string   `json:"user1_id"`
			User2ID              string   `json:"user2_id"`
			Status               string   `json:"status"`
			ScheduledDate        string   `json:"scheduled_date"`
			ScheduledTime        string   `json:"scheduled_time"`
			VenueName            string   `json:"venue_name"`
			VenueAddress         string   `json:"venue_address"`
			AICompatibilityScore float64  `json:"ai_compatibility_score"`
			AIMatchReasons       []string `json:"ai_match_reasons"`
			User1Confirmed       bool     `json:"user1_confirmed"`
			User2Confirmed       bool     `json:"user2_confirmed"`
			ProfilesRevealed     bool     `json:"profiles_revealed"`
		}

		// Check if user is user1 or user2 in any active match
		data, _, err := client.From("blind_date_matches").
			Select("*", "exact", false).
			Or("user1_id.eq."+userID+",user2_id.eq."+userID, "").
			Neq("status", "cancelled_by_user1").
			Neq("status", "cancelled_by_user2").
			Neq("status", "completed").
			Order("created_at.desc", nil).
			Limit(1, "").
			Execute()

		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch match"})
			return
		}

		json.Unmarshal(data, &matches)

		if len(matches) == 0 {
			c.JSON(http.StatusOK, gin.H{"has_match": false})
			return
		}

		match := matches[0]

		// Determine partner ID
		partnerID := match.User1ID
		isUser1 := match.User1ID == userID
		if isUser1 {
			partnerID = match.User2ID
		}

		// Fetch partner profile
		var profiles []struct {
			ID          string `json:"id"`
			FullName    string `json:"full_name"`
			DisplayName string `json:"display_name"`
			DateOfBirth string `json:"date_of_birth"`
			Gender      string `json:"gender"`
			City        string `json:"city"`
			Bio         string `json:"bio"`
		}

		profileData, _, _ := client.From("profiles").
			Select("id, full_name, display_name, date_of_birth, gender, city, bio", "exact", false).
			Eq("id", partnerID).
			Execute()

		json.Unmarshal(profileData, &profiles)

		var partner map[string]interface{}
		if len(profiles) > 0 {
			p := profiles[0]
			partner = map[string]interface{}{
				"id":        p.ID,
				"name":      p.DisplayName,
				"full_name": p.FullName,
				"age":       calculateAge(p.DateOfBirth),
				"gender":    p.Gender,
				"city":      p.City,
				"bio":       p.Bio,
			}

			// Fetch partner's primary photo
			var photos []struct {
				PhotoURL string `json:"photo_url"`
			}
			photoData, _, _ := client.From("user_photos").
				Select("photo_url", "exact", false).
				Eq("user_id", partnerID).
				Eq("is_main", "true").
				Limit(1, "").
				Execute()

			json.Unmarshal(photoData, &photos)
			if len(photos) > 0 {
				partner["avatar"] = photos[0].PhotoURL
			}

			// Get partner phone from users table if profiles are revealed
			if match.ProfilesRevealed {
				var users []struct {
					PhoneNumber string `json:"phone_number"`
				}
				userData, _, _ := client.From("users").
					Select("phone_number", "exact", false).
					Eq("id", partnerID).
					Execute()
				json.Unmarshal(userData, &users)
				if len(users) > 0 {
					partner["phone"] = users[0].PhoneNumber
				}
			}
		}

		c.JSON(http.StatusOK, gin.H{
			"has_match": true,
			"match": map[string]interface{}{
				"id":                     match.ID,
				"status":                 match.Status,
				"scheduled_date":         match.ScheduledDate,
				"scheduled_time":         match.ScheduledTime,
				"venue_name":             match.VenueName,
				"venue_address":          match.VenueAddress,
				"ai_compatibility_score": match.AICompatibilityScore,
				"ai_match_reasons":       match.AIMatchReasons,
				"is_user1":               isUser1,
				"user_confirmed":         (isUser1 && match.User1Confirmed) || (!isUser1 && match.User2Confirmed),
				"partner_confirmed":      (isUser1 && match.User2Confirmed) || (!isUser1 && match.User1Confirmed),
				"profiles_revealed":      match.ProfilesRevealed,
			},
			"partner": partner,
		})
	}
}
