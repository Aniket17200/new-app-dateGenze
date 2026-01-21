package handlers

import (
	"backend/config"
	"backend/models"
	"encoding/json"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
	"github.com/supabase-community/gotrue-go/types"
)

// SignupWithEmail handles user registration with email and password.
func SignupWithEmail(cfg *config.AppConfig) gin.HandlerFunc {
	return func(c *gin.Context) {
		var req struct {
			Email       string `json:"email"`
			Password    string `json:"password"`
			PhoneNumber string `json:"phone_number"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		// 1. Use Supabase Auth to Sign Up (sends verification email)
		data := map[string]interface{}{
			"phone_number": req.PhoneNumber,
		}

		user, err := cfg.SupabaseClient.Auth.Signup(types.SignupRequest{
			Email:    req.Email,
			Password: req.Password,
			Data:     data,
		})

		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Signup failed: " + err.Error()})
			return
		}

		// 2. Upsert user into public.users with is_email_verified = false
		userData := map[string]interface{}{
			"id":                  user.ID,
			"email":               req.Email,
			"is_email_verified":   false,
			"is_profile_complete": false,
			"last_active_at":      time.Now().Format(time.RFC3339),
		}

		if req.PhoneNumber != "" {
			userData["phone_number"] = req.PhoneNumber
			userData["is_phone_verified"] = true
		}

		_, _, err = cfg.SupabaseClient.From("users").Upsert(userData, "", "", "id").Execute()
		if err != nil {
			// Log error but don't fail the signup response
		}

		c.JSON(http.StatusOK, gin.H{
			"message": "Signup successful. Please check your email to verify.",
			"user":    user,
		})
	}
}

// Login handles user login and checks verification status.
func Login(cfg *config.AppConfig) gin.HandlerFunc {
	return func(c *gin.Context) {
		var req struct {
			Email    string `json:"email"`
			Password string `json:"password"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		// 1. Authenticate with Supabase
		resp, err := cfg.SupabaseClient.Auth.SignInWithEmailPassword(req.Email, req.Password)
		if err != nil {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Login failed: " + err.Error()})
			return
		}

		// 2. Fetch User Status from public.users table
		var users []models.User
		res, _, err := cfg.SupabaseClient.From("users").Select("*", "exact", false).Eq("id", resp.User.ID.String()).Execute()

		var userStatus models.User
		if err == nil {
			json.Unmarshal(res, &users)
		}

		// If user found in our DB, use that status. If not (rare edge case), rely on Auth but default to false
		if len(users) > 0 {
			userStatus = users[0]
		} else {
			// Fallback: Check Auth metadata if possible or default
			userStatus.ID = resp.User.ID.String()
			userStatus.Email = req.Email
			// If confirmed_at is set in auth response, maybe we trust it?
			if resp.User.EmailConfirmedAt != nil && !resp.User.EmailConfirmedAt.IsZero() {
				userStatus.IsEmailVerified = true
			}
		}

		// 3. Return Token and User Status
		c.JSON(http.StatusOK, gin.H{
			"message": "Login successful",
			"token":   resp.AccessToken,
			"user":    userStatus,
		})
	}
}

// ForgotPassword initiates the password reset flow.
func ForgotPassword(cfg *config.AppConfig) gin.HandlerFunc {
	return func(c *gin.Context) {
		var req struct {
			Email string `json:"email"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Email is required"})
			return
		}

		// Send Password Reset Email via Supabase

		err := cfg.SupabaseClient.Auth.Recover(types.RecoverRequest{
			Email: req.Email,
		})

		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to send reset email: " + err.Error()})
			return
		}

		c.JSON(http.StatusOK, gin.H{
			"message": "Password reset email sent. Please check your inbox.",
		})
	}
}

// CheckEmailVerification checks if the user has verified their email
// and updates the database accordingly.
func CheckEmailVerification(cfg *config.AppConfig) gin.HandlerFunc {
	return func(c *gin.Context) {
		email := c.Query("email")
		if email == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Email is required"})
			return
		}

		// Search in public.users first to get ID
		var users []struct {
			ID              string `json:"id"`
			IsEmailVerified bool   `json:"is_email_verified"`
		}
		res, _, err := cfg.SupabaseClient.From("users").Select("id, is_email_verified", "exact", false).Eq("email", email).Execute()
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Database error: " + err.Error()})
			return
		}

		_ = json.Unmarshal(res, &users)
		if len(users) == 0 {
			c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
			return
		}

		userID := users[0].ID

		// If already verified in our DB, return success
		if users[0].IsEmailVerified {
			// Construct user object to return
			userObj := map[string]interface{}{
				"id":                userID,
				"email":             email,
				"is_email_verified": true,
			}

			c.JSON(http.StatusOK, gin.H{
				"verified": true,
				"message":  "Already verified",
				"user":     userObj,
				"user_id":  userID,
			})
			return
		}

		// Check Supabase Auth User Status
		// Parse UUID
		userUUID, err := uuid.Parse(userID)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Invalid User ID format"})
			return
		}

		authUser, err := cfg.SupabaseClient.Auth.AdminGetUser(types.AdminGetUserRequest{
			UserID: userUUID,
		})

		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Auth check failed: " + err.Error()})
			return
		}

		if authUser.EmailConfirmedAt != nil && !authUser.EmailConfirmedAt.IsZero() {
			// Verified! Update public.users
			updateData := map[string]interface{}{
				"is_email_verified": true,
			}
			_, _, err := cfg.SupabaseClient.From("users").Update(updateData, "", "").Eq("id", userID).Execute()
			if err != nil {
				c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update status"})
				return
			}

			// Construct user object to return
			userObj := map[string]interface{}{
				"id":                userID,
				"email":             email,
				"is_email_verified": true,
			}

			c.JSON(http.StatusOK, gin.H{
				"verified": true,
				"message":  "Verification confirmed",
				"user":     userObj,
				"user_id":  userID,
			})
		} else {
			c.JSON(http.StatusOK, gin.H{
				"verified": false,
				"message":  "Pending verification",
			})
		}
	}
}

// GetUserInfo retrieves user information from the database
func GetUserInfo(cfg *config.AppConfig) gin.HandlerFunc {
	return func(c *gin.Context) {
		userID := c.GetString("user_id") // Set by auth middleware

		var result []map[string]interface{}
		data, _, err := cfg.SupabaseClient.From("users").
			Select("*", "", false).
			Eq("id", userID).
			Execute()

		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch user: " + err.Error()})
			return
		}

		err = json.Unmarshal(data, &result)
		if err != nil || len(result) == 0 {
			c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
			return
		}

		c.JSON(http.StatusOK, gin.H{"user": result[0]})
	}
}
