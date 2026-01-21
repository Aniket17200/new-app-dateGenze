package handlers

import (
	"encoding/json"
	"log"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/supabase-community/supabase-go"
)

// ReportUser handles user reporting
func ReportUser(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		var req struct {
			ReporterID  string `json:"reporter_id"`
			ReportedID  string `json:"reported_id"`
			Reason      string `json:"reason"` // Maps to report_type
			Description string `json:"description"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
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

		log.Printf("[Safety] User %s reporting %s", req.ReporterID, req.ReportedID)

		// Insert report
		data := map[string]interface{}{
			"reporter_id": req.ReporterID,
			"reported_id": req.ReportedID,
			"report_type": req.Reason, // Ensure frontend sends valid enum (fake_profile, etc) or map it
			"description": req.Description,
			"status":      "pending",
		}
		_, _, err = client.From("user_reports").Insert(data, false, "", "", "").Execute()
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to submit report: " + err.Error()})
			return
		}

		c.JSON(http.StatusOK, gin.H{"message": "Report submitted successfully"})
	}
}

// BlockUser handles blocking a user
func BlockUser(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		var req struct {
			BlockerID string `json:"blocker_id"`
			BlockedID string `json:"blocked_id"`
			Reason    string `json:"reason"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		if req.BlockerID == "" || req.BlockedID == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "blocker_id and blocked_id are required"})
			return
		}

		if req.BlockerID == req.BlockedID {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Cannot block yourself"})
			return
		}

		log.Printf("[Safety] User %s blocking %s", req.BlockerID, req.BlockedID)

		anonKey := os.Getenv("SUPABASE_ANON_KEY")
		client, err := supabase.NewClient(os.Getenv("SUPABASE_URL"), anonKey, &supabase.ClientOptions{
			Headers: map[string]string{"Authorization": token, "apikey": anonKey},
		})
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Client error"})
			return
		}

		// Insert block
		blockData := map[string]interface{}{
			"blocker_id": req.BlockerID,
			"blocked_id": req.BlockedID,
			"reason":     req.Reason,
		}

		_, _, err = client.From("user_blocks").Insert(blockData, false, "", "", "").Execute()
		if err != nil {
			// Could be duplicate constraint - which is fine
			if !strings.Contains(err.Error(), "duplicate") && !strings.Contains(err.Error(), "unique") {
				c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to block user: " + err.Error()})
				return
			}
		}

		// Also unmatch if there's an existing match
		// Find match
		var matches []struct {
			ID string `json:"id"`
		}
		user1, user2 := req.BlockerID, req.BlockedID
		if user1 > user2 {
			user1, user2 = user2, user1
		}

		matchData, _, _ := client.From("matches").
			Select("id", "exact", false).
			Eq("user1_id", user1).
			Eq("user2_id", user2).
			Eq("status", "active").
			Execute()

		json.Unmarshal(matchData, &matches)

		if len(matches) > 0 {
			// Update match to blocked
			client.From("matches").
				Update(map[string]interface{}{
					"status":     "blocked",
					"ended_by":   req.BlockerID,
					"end_reason": "User blocked",
				}, "", "").
				Eq("id", matches[0].ID).
				Execute()
		}

		c.JSON(http.StatusOK, gin.H{"message": "User blocked successfully"})
	}
}
