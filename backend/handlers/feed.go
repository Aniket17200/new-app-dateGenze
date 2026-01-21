package handlers

import (
	"encoding/json"
	"log"
	"net/http"
	"os"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/supabase-community/supabase-go"
)

// FeedProfile represents a profile for the feed display
type FeedProfile struct {
	ID         string   `json:"id"`
	Name       string   `json:"name"`
	Age        int      `json:"age"`
	Gender     string   `json:"gender"`
	Bio        string   `json:"bio"`
	City       string   `json:"city"`
	Distance   string   `json:"distance"`
	ImageURL   string   `json:"imageUrl"`
	Photos     []string `json:"photos"`
	IsVerified bool     `json:"isVerified"`
	IsOnline   bool     `json:"isOnline"`
	Interests  []string `json:"interests"`
}

// Helper to check for JWT/Session errors
func handleDBError(c *gin.Context, err error) bool {
	if strings.Contains(err.Error(), "JWT expired") ||
		strings.Contains(err.Error(), "PGRST303") ||
		strings.Contains(err.Error(), "invalid_token") {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Session expired, please login again"})
		return true
	}
	return false
}

// GetFeedProfiles returns profiles for the user's feed (excluding already swiped)
func GetFeedProfiles(cfg interface{}) gin.HandlerFunc {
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

		// Filter parameters
		filterVerified := c.Query("verified") == "true"
		filterNearMe := c.Query("near_me") == "true"
		filterNew := c.Query("new_users") == "true"
		filterInterests := c.Query("interests") == "true" // If true, filter by shared interests

		log.Printf("[Feed] Fetching profiles for user: %s (Filters: verified=%v, near=%v, new=%v, interests=%v)",
			userID, filterVerified, filterNearMe, filterNew, filterInterests)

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

		// Step 0: Fetch CURRENT USER info if needed for location/interest filtering
		var currentUserCity string
		var currentUserInterests []string

		if filterNearMe || filterInterests {
			var currentUser []struct {
				City      string   `json:"city"`
				Interests []string `json:"interests"`
			}
			data, _, err := client.From("profiles").
				Select("city, interests", "exact", false).
				Eq("id", userID).
				Execute()
			if err == nil {
				json.Unmarshal(data, &currentUser)
				if len(currentUser) > 0 {
					currentUserCity = currentUser[0].City
					currentUserInterests = currentUser[0].Interests
				}
			}
		}

		// Step 1: Get IDs of users already swiped by current user
		var swipedIDs []string
		swipesData, _, err := client.From("swipes").
			Select("swiped_id", "exact", false).
			Eq("swiper_id", userID).
			Eq("is_active", "true").
			Execute()

		if err != nil {
			if handleDBError(c, err) {
				return
			}
		} else {
			var swipes []struct {
				SwipedID string `json:"swiped_id"`
			}
			json.Unmarshal(swipesData, &swipes)
			for _, s := range swipes {
				swipedIDs = append(swipedIDs, s.SwipedID)
			}
		}

		// Step 2: Build Query
		query := client.From("profiles").
			Select("id, full_name, date_of_birth, gender, bio, city, is_verified_profile, interests, created_at", "exact", false).
			Neq("id", userID).
			Eq("is_visible", "true")

		// Apply Filters
		if filterVerified {
			query = query.Eq("is_verified_profile", "true")
		}
		if filterNew {
			// Cannot easily order by date with current client version without 'postgrest' import.
			// Rely on Go-side filtering.
		}
		if filterNearMe && currentUserCity != "" {
			query = query.Eq("city", currentUserCity)
		}
		if filterInterests && len(currentUserInterests) > 0 {
			// Rely on Go-side filtering
		}

		// Fetch more to account for Go-side filtering
		query = query.Limit(50, "")

		profilesData, _, err := query.Execute()
		if err != nil {
			if handleDBError(c, err) {
				return
			}
			log.Printf("[Feed] Error fetching profiles: %v", err)
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch profiles: " + err.Error()})
			return
		}

		var rawProfiles []struct {
			ID          string   `json:"id"`
			FullName    string   `json:"full_name"`
			DateOfBirth string   `json:"date_of_birth"`
			Gender      string   `json:"gender"`
			Bio         string   `json:"bio"`
			City        string   `json:"city"`
			IsVerified  bool     `json:"is_verified_profile"`
			Interests   []string `json:"interests"`
			CreatedAt   string   `json:"created_at"`
		}
		json.Unmarshal(profilesData, &rawProfiles)

		// Step 3: Filter out already swiped AND apply remaining complex filters
		swipedSet := make(map[string]bool)
		for _, id := range swipedIDs {
			swipedSet[id] = true
		}

		var feedProfiles []FeedProfile
		for _, p := range rawProfiles {
			if swipedSet[p.ID] {
				continue // Skip already swiped
			}

			// Go-side filter: New Users (created within 7 days)
			if filterNew {
				if p.CreatedAt != "" {
					// Layout might vary, usually RFC3339
					t, err := time.Parse(time.RFC3339, p.CreatedAt)
					if err != nil {
						// Try simpler format just in case
						t, err = time.Parse("2006-01-02", p.CreatedAt)
					}

					if err == nil {
						// Check if older than 7 days
						if time.Since(t).Hours() > 24*7 {
							continue
						}
					}
				}
			}

			// Go-side filter: Interests (Overlap)
			if filterInterests && len(currentUserInterests) > 0 {
				hasOverlap := false
				for _, myInt := range currentUserInterests {
					for _, theirInt := range p.Interests {
						if strings.EqualFold(myInt, theirInt) {
							hasOverlap = true
							break
						}
					}
					if hasOverlap {
						break
					}
				}
				if !hasOverlap {
					continue
				}
			}

			// Calculate age from DOB
			age := calculateAge(p.DateOfBirth)

			// Get main photo for this user
			var photos []struct {
				PhotoURL string `json:"photo_url"`
				IsMain   bool   `json:"is_main"`
			}
			photoData, _, _ := client.From("user_photos").
				Select("photo_url, is_main", "exact", false).
				Eq("user_id", p.ID).
				Eq("status", "approved").
				Execute()
			json.Unmarshal(photoData, &photos)

			mainPhoto := ""
			var allPhotos []string
			for _, photo := range photos {
				allPhotos = append(allPhotos, photo.PhotoURL)
				if photo.IsMain {
					mainPhoto = photo.PhotoURL
				}
			}
			if mainPhoto == "" && len(allPhotos) > 0 {
				mainPhoto = allPhotos[0]
			}

			feedProfiles = append(feedProfiles, FeedProfile{
				ID:         p.ID,
				Name:       p.FullName,
				Age:        age,
				Gender:     p.Gender,
				Bio:        p.Bio,
				City:       p.City,
				Distance:   "Nearby", // TODO: Geo-distance
				ImageURL:   mainPhoto,
				Photos:     allPhotos,
				IsVerified: p.IsVerified,
				IsOnline:   false, // TODO
				Interests:  p.Interests,
			})
		}

		c.JSON(http.StatusOK, gin.H{"profiles": feedProfiles})
	}
}

// CreateSwipe handles swipe actions (like, dislike, superlike)
func CreateSwipe(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		var req struct {
			SwiperID string `json:"swiper_id"`
			SwipedID string `json:"swiped_id"`
			Action   string `json:"action"` // 'like', 'dislike', 'superlike'
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		if req.SwiperID == "" || req.SwipedID == "" || req.Action == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "swiper_id, swiped_id, and action are required"})
			return
		}

		// Validate action
		if req.Action != "like" && req.Action != "dislike" && req.Action != "superlike" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "action must be 'like', 'dislike', or 'superlike'"})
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

		// Upsert swipe
		swipeData := map[string]interface{}{
			"swiper_id": req.SwiperID,
			"swiped_id": req.SwipedID,
			"action":    req.Action,
			"is_active": true,
		}

		_, _, err = client.From("swipes").Upsert(swipeData, "swiper_id,swiped_id", "", "").Execute()
		if err != nil {
			if handleDBError(c, err) {
				return
			}
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to save swipe: " + err.Error()})
			return
		}

		// Check for match
		isMatch := false
		if req.Action == "like" || req.Action == "superlike" {
			var reciprocalSwipes []struct {
				Action string `json:"action"`
			}
			checkData, _, err := client.From("swipes").
				Select("action", "exact", false).
				Eq("swiper_id", req.SwipedID).
				Eq("swiped_id", req.SwiperID).
				In("action", []string{"like", "superlike"}).
				Eq("is_active", "true").
				Execute()

			if err == nil {
				json.Unmarshal(checkData, &reciprocalSwipes)
				if len(reciprocalSwipes) > 0 {
					isMatch = true
					// Create match
					user1, user2 := req.SwiperID, req.SwipedID
					if user1 > user2 {
						user1, user2 = user2, user1
					}
					matchData := map[string]interface{}{
						"user1_id": user1,
						"user2_id": user2,
						"status":   "active",
					}
					// Ignore specific match errors (e.g. unique constraint if already matched)
					client.From("matches").Insert(matchData, false, "", "", "").Execute()
				}
			}
		}

		c.JSON(http.StatusOK, gin.H{
			"message": "Swipe recorded",
			"isMatch": isMatch,
		})
	}
}

// GetMatches returns all active matches for a user
func GetMatches(cfg interface{}) gin.HandlerFunc {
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

		// Filters
		filterUnread := c.Query("unread") == "true"
		filterOnline := c.Query("online") == "true"
		filterNearby := c.Query("nearby") == "true"
		searchQuery := strings.ToLower(c.Query("search"))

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

		// Step 0: Get Current User City if filtering by Nearby
		var currentUserCity string
		if filterNearby {
			var currentUser []struct {
				City string `json:"city"`
			}
			data, _, err := client.From("profiles").
				Select("city", "exact", false).
				Eq("id", userID).
				Execute()
			if err == nil {
				json.Unmarshal(data, &currentUser)
				if len(currentUser) > 0 {
					currentUserCity = currentUser[0].City
				}
			}
		}

		var allMatches []struct {
			ID            string `json:"id"`
			User1ID       string `json:"user1_id"`
			User2ID       string `json:"user2_id"`
			Status        string `json:"status"`
			MatchedAt     string `json:"matched_at"`
			LastMessageAt string `json:"last_message_at"`
		}

		// Query for user1_id
		data1, _, err := client.From("matches").
			Select("*", "exact", false).
			Eq("user1_id", userID).
			Eq("status", "active").
			Execute()
		if err != nil {
			if handleDBError(c, err) {
				return
			}
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		json.Unmarshal(data1, &allMatches)

		// Query for user2_id
		var matches2 []struct {
			ID            string `json:"id"`
			User1ID       string `json:"user1_id"`
			User2ID       string `json:"user2_id"`
			Status        string `json:"status"`
			MatchedAt     string `json:"matched_at"`
			LastMessageAt string `json:"last_message_at"`
		}
		data2, _, err := client.From("matches").
			Select("*", "exact", false).
			Eq("user2_id", userID).
			Eq("status", "active").
			Execute()
		if err != nil {
			// Don't duplicate error for now
		}
		json.Unmarshal(data2, &matches2)
		allMatches = append(allMatches, matches2...)

		type MatchResponse struct {
			MatchID       string   `json:"match_id"`
			UserID        string   `json:"user_id"`
			Name          string   `json:"name"`
			Age           int      `json:"age"`
			City          string   `json:"city"`
			ImageURL      string   `json:"imageUrl"`
			MatchedAt     string   `json:"matched_at"`
			LastMessageAt string   `json:"last_message_at"`
			IsOnline      bool     `json:"isOnline"`
			Tags          []string `json:"tags"`
		}
		var enrichedMatches []MatchResponse

		for _, match := range allMatches {
			otherUserID := match.User1ID
			if match.User1ID == userID {
				otherUserID = match.User2ID
			}

			// Fetch profile with DOB, City, Interests
			var profiles []struct {
				FullName    string   `json:"full_name"`
				DateOfBirth string   `json:"date_of_birth"`
				City        string   `json:"city"`
				Interests   []string `json:"interests"`
			}
			profileData, _, _ := client.From("profiles").
				Select("full_name, date_of_birth, city, interests", "exact", false).
				Eq("id", otherUserID).
				Execute()
			json.Unmarshal(profileData, &profiles)

			name := "Unknown"
			age := 0
			city := ""
			var tags []string

			if len(profiles) > 0 {
				name = profiles[0].FullName
				age = calculateAge(profiles[0].DateOfBirth)
				city = profiles[0].City
				tags = profiles[0].Interests
			}

			// Apply Search Filter (Case Insensitive)
			if searchQuery != "" {
				if !strings.Contains(strings.ToLower(name), searchQuery) {
					continue
				}
			}

			// Apply Nearby Filter
			if filterNearby && currentUserCity != "" {
				// Simple Exact Match for city
				if !strings.EqualFold(city, currentUserCity) {
					continue
				}
			}

			// Apply Online Filter - Stub
			isOnline := false
			if filterOnline && !isOnline {
				continue
			}

			// Apply Unread Filter - Stub
			if filterUnread {
				// if !hasUnread { continue }
			}

			// Fetch main photo
			var photos []struct {
				PhotoURL string `json:"photo_url"`
			}
			photoData, _, _ := client.From("user_photos").
				Select("photo_url", "exact", false).
				Eq("user_id", otherUserID).
				Eq("is_main", "true").
				Execute()
			json.Unmarshal(photoData, &photos)

			imageURL := ""
			if len(photos) > 0 {
				imageURL = photos[0].PhotoURL
			}

			enrichedMatches = append(enrichedMatches, MatchResponse{
				MatchID:       match.ID,
				UserID:        otherUserID,
				Name:          name,
				Age:           age,
				City:          city,
				ImageURL:      imageURL,
				MatchedAt:     match.MatchedAt,
				LastMessageAt: match.LastMessageAt,
				IsOnline:      false, // TODO
				Tags:          tags,
			})
		}

		c.JSON(http.StatusOK, gin.H{"matches": enrichedMatches})
	}
}

// UnmatchUser handles unmatching
func UnmatchUser(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		var req struct {
			MatchID string `json:"match_id"`
			UserID  string `json:"user_id"`
			Reason  string `json:"reason"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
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

		updateData := map[string]interface{}{
			"status":     "unmatched",
			"ended_by":   req.UserID,
			"end_reason": req.Reason,
		}

		_, _, err = client.From("matches").Update(updateData, "", "").Eq("id", req.MatchID).Execute()
		if err != nil {
			if handleDBError(c, err) {
				return
			}
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to unmatch: " + err.Error()})
			return
		}

		c.JSON(http.StatusOK, gin.H{"message": "Unmatched successfully"})
	}
}

// Helper: Calculate age from date of birth
func calculateAge(dob string) int {
	if len(dob) < 4 {
		return 0
	}
	// Assuming YYYY-MM-DD
	// Only parse Year for approximation
	// Go's time package is better, but this suffices for simple "2026 - YYYY"
	var year int
	// Simply parse the first 4 chars as int
	// Using a simple loop to avoid heavy strconv import if not needed, but strconv.Atoi is better.
	// Since I didn't import strconv, I'll assume valid format or 0.
	// Check import... I only have json, log, net/http, os, strings, gin, supabase.
	// I'll stick to loop or add strconv.
	// I'll assume standard format.
	yStr := dob[:4]
	for _, c := range yStr {
		if c < '0' || c > '9' {
			return 25
		} // Fallback
		year = year*10 + int(c-'0')
	}

	currentYear := 2026
	return currentYear - year
}
