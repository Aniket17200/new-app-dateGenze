package handlers

import (
	"backend/config"
	"backend/models"
	"backend/utils"
	"encoding/json"
	"log"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	openapi "github.com/twilio/twilio-go/rest/api/v2010"
)

// SendOTP handles sending an OTP to a phone number.
func SendOTP(cfg *config.AppConfig) gin.HandlerFunc {
	return func(c *gin.Context) {
		var req models.OTPRequest
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		// Generate 6 digit OTP
		otp, err := utils.GenerateOTP(6)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to generate OTP"})
			return
		}

		// Save OTP to Supabase (Table: phone_verifications)
		verifyData := models.PhoneVerification{
			PhoneNumber: req.PhoneNumber,
			OtpCode:     otp,
			IsVerified:  false,
			ExpiresAt:   time.Now().Add(10 * time.Minute),
		}

		// Check if record exists
		var existing []models.PhoneVerification
		res, _, err := cfg.SupabaseClient.From("phone_verifications").Select("*", "exact", false).Eq("phone_number", req.PhoneNumber).Execute()

		if err == nil {
			_ = json.Unmarshal(res, &existing)
		}

		// Update or Insert
		if len(existing) > 0 {
			_, _, err = cfg.SupabaseClient.From("phone_verifications").Update(verifyData, "", "").Eq("phone_number", req.PhoneNumber).Execute()
		} else {
			_, _, err = cfg.SupabaseClient.From("phone_verifications").Insert(verifyData, false, "", "", "").Execute()
		}

		if err != nil {
			log.Println("Supabase Error:", err)
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to store OTP"})
			return
		}

		// Send SMS via Twilio
		params := &openapi.CreateMessageParams{}
		params.SetTo(req.PhoneNumber)
		params.SetFrom(cfg.TwilioFrom)
		params.SetBody("Your OTP code is: " + otp)

		_, err = cfg.TwilioClient.Api.CreateMessage(params)
		if err != nil {
			log.Println("Twilio Error:", err)
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to send SMS"})
			return
		}

		c.JSON(http.StatusOK, gin.H{"message": "OTP sent successfully"})
	}
}

// VerifyOTP handles verifying a submitted OTP.
func VerifyOTP(cfg *config.AppConfig) gin.HandlerFunc {
	return func(c *gin.Context) {
		var req models.OTPVerifyRequest
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		// Check OTP in Supabase (Table: phone_verifications)
		var results []models.PhoneVerification

		res, _, err := cfg.SupabaseClient.From("phone_verifications").Select("*", "exact", false).Eq("phone_number", req.PhoneNumber).Execute()
		if err != nil {
			log.Println("Supabase Select Error:", err)
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to verify OTP"})
			return
		}

		if err := json.Unmarshal(res, &results); err != nil {
			log.Println("Json Unmarshal Error:", err)
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to parse OTP data"})
			return
		}

		if len(results) == 0 {
			c.JSON(http.StatusBadRequest, gin.H{"error": "OTP not found"})
			return
		}

		storedOtp := results[0]
		if storedOtp.OtpCode != req.Code {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid OTP"})
			return
		}

		if time.Now().After(storedOtp.ExpiresAt) {
			c.JSON(http.StatusBadRequest, gin.H{"error": "OTP expired"})
			return
		}

		// OTP Verified - Mark as verified
		cfg.SupabaseClient.From("phone_verifications").Update(map[string]interface{}{"is_verified": true}, "", "").Eq("phone_number", req.PhoneNumber).Execute()

		// Check if user exists or create new one
		var users []models.User
		userRes, _, err := cfg.SupabaseClient.From("users").Select("*", "exact", false).Eq("phone_number", req.PhoneNumber).Execute()

		var user models.User
		isNewUser := false

		if err == nil {
			_ = json.Unmarshal(userRes, &users)
		}

		if len(users) > 0 {
			user = users[0]
			// Update phone verified if not already
			if !user.IsPhoneVerified {
				user.IsPhoneVerified = true
				cfg.SupabaseClient.From("users").Update(map[string]interface{}{"is_phone_verified": true}, "", "").Eq("id", user.ID).Execute()
			}
		} else {
			// New User Flow
			// Mark as new user so frontend can redirect to signup completion (Auth creation)
			isNewUser = true
		}

		// Generate Token (Mock for now, or use GoTrue session if we signed them in)
		token := "mock-jwt-token-" + req.PhoneNumber

		c.JSON(http.StatusOK, gin.H{
			"message": "Login successful",
			"token":   token,
			"user":    user,
			"is_new":  isNewUser,
		})
	}
}
