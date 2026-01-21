package handlers

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/supabase-community/supabase-go"
)

// GenerateProfileReview triggers an AI review of the user's profile
func GenerateProfileReview(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}

		var req struct {
			UserID string `json:"user_id"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		apiKey := os.Getenv("GEMINI_API_KEY")
		if apiKey == "" {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "AI service not configured"})
			return
		}

		// Initialize Supabase client
		anonKey := os.Getenv("SUPABASE_ANON_KEY")
		client, err := supabase.NewClient(os.Getenv("SUPABASE_URL"), anonKey, &supabase.ClientOptions{
			Headers: map[string]string{
				"Authorization": token,
				"apikey":        anonKey,
			},
		})
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to initialize db client"})
			return
		}

		// 1. Fetch User Profile Data
		var profiles []struct {
			FullName    string   `json:"full_name"`
			DisplayName string   `json:"display_name"`
			Bio         string   `json:"bio"`
			Interests   []string `json:"interests"`
			LookingFor  string   `json:"looking_for"`
			Gender      string   `json:"gender"`
			City        string   `json:"city"`
		}
		profileData, _, err := client.From("profiles").Select("*", "exact", false).Eq("id", req.UserID).Execute()
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch profile"})
			return
		}
		json.Unmarshal(profileData, &profiles)
		if len(profiles) == 0 {
			c.JSON(http.StatusNotFound, gin.H{"error": "Profile not found"})
			return
		}
		profile := profiles[0]

		// 2. Fetch Photos (count and main status)
		var photos []struct {
			ID     string `json:"id"`
			IsMain bool   `json:"is_main"`
		}
		photoRes, _, _ := client.From("user_photos").Select("id, is_main", "exact", false).Eq("user_id", req.UserID).Execute()
		json.Unmarshal(photoRes, &photos)

		// 3. Construct Prompt
		prompt := fmt.Sprintf(`
You are a professional dating profile consultant. Review the following dating profile and provide a structured critique.
Profile Details:
- Name: %s (Display: %s)
- Bio: "%s" (Length: %d chars)
- Interests: %s
- Looking For: %s
- Gender: %s
- Location: %s
- Photo Count: %d (Has Main Photo: %v)

Output strictly valid JSON with the following structure:
{
  "score": <integer_0_to_100>,
  "summary": "<short_summary>",
  "strengths": ["<strength1>", "<strength2>"],
  "weaknesses": ["<weakness1>", "<weakness2>"],
  "tips": ["<actionable_tip1>", "<actionable_tip2>"]
}
Do not include markdown formatting like `+"```json"+` or `+"```"+`. Just the JSON string.
`,
			profile.FullName, profile.DisplayName,
			profile.Bio, len(profile.Bio),
			strings.Join(profile.Interests, ", "),
			profile.LookingFor,
			profile.Gender,
			profile.City,
			len(photos),
			hasMainPhoto(photos),
		)

		// 4. Call Gemini API
		aiResp, err := callGemini(apiKey, prompt)
		if err != nil {
			log.Printf("Gemini API Error: %v", err)
			c.JSON(http.StatusBadGateway, gin.H{"error": "AI service unavailable: " + err.Error()})
			return
		}

		// 5. Store Review
		reviewData := map[string]interface{}{
			"user_id":        req.UserID,
			"review_content": aiResp,
			"profile_score":  aiResp["score"],
			"created_at":     time.Now().Format(time.RFC3339),
		}
		_, _, err = client.From("user_ai_reviews").Insert(reviewData, false, "", "", "").Execute()
		if err != nil {
			log.Printf("DB Insert Error: %v", err)
			// Return result anyway, just failed to save history
		}

		c.JSON(http.StatusOK, gin.H{"review": aiResp})
	}
}

// GetUserReviews fetches past reviews
func GetUserReviews(cfg interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header is required"})
			return
		}
		userID := c.Query("user_id")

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

		// Just fetch reviews, sort/latest logic in handlers or frontend
		// Avoiding Order() dependency issue
		var reviews []struct {
			ReviewContent json.RawMessage `json:"review_content"`
			ProfileScore  int             `json:"profile_score"`
			CreatedAt     string          `json:"created_at"`
		}
		data, _, err := client.From("user_ai_reviews").
			Select("review_content, profile_score, created_at", "exact", false).
			Eq("user_id", userID).
			Execute()

		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		json.Unmarshal(data, &reviews)

		c.JSON(http.StatusOK, gin.H{"reviews": reviews})
	}
}

// Helpers

func hasMainPhoto(photos []struct {
	ID     string `json:"id"`
	IsMain bool   `json:"is_main"`
}) bool {
	for _, p := range photos {
		if p.IsMain {
			return true
		}
	}
	return false
}

func callGemini(apiKey, prompt string) (map[string]interface{}, error) {
	url := "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" + apiKey

	reqBody := map[string]interface{}{
		"contents": []map[string]interface{}{
			{
				"parts": []map[string]interface{}{
					{"text": prompt},
				},
			},
		},
	}
	jsonBody, _ := json.Marshal(reqBody)

	resp, err := http.Post(url, "application/json", bytes.NewBuffer(jsonBody))
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	if resp.StatusCode != 200 {
		body, _ := io.ReadAll(resp.Body)
		return nil, fmt.Errorf("API error %d: %s", resp.StatusCode, string(body))
	}

	var result struct {
		Candidates []struct {
			Content struct {
				Parts []struct {
					Text string `json:"text"`
				} `json:"parts"`
			} `json:"content"`
		} `json:"candidates"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
		return nil, err
	}

	if len(result.Candidates) == 0 || len(result.Candidates[0].Content.Parts) == 0 {
		return nil, fmt.Errorf("no response from AI")
	}

	rawText := result.Candidates[0].Content.Parts[0].Text
	// Cleanup markdown code blocks if AI ignored instruction
	rawText = strings.TrimPrefix(rawText, "```json")
	rawText = strings.TrimPrefix(rawText, "```")
	rawText = strings.TrimSuffix(rawText, "```")
	rawText = strings.TrimSpace(rawText)

	var parsed map[string]interface{}
	if err := json.Unmarshal([]byte(rawText), &parsed); err != nil {
		return nil, fmt.Errorf("failed to parse AI JSON: %v. Raw: %s", err, rawText)
	}

	return parsed, nil
}
