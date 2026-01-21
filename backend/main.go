package main

import (
	"backend/config"
	"backend/handlers"
	"log"
	"os"

	"github.com/gin-gonic/gin"
)

func main() {
	// Initialize configuration (Env, Supabase, Twilio)
	cfg := config.LoadConfig()

	// Initialize Gin router
	r := gin.Default()

	// CORS Middleware
	r.Use(func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
		c.Writer.Header().Set("Access-Control-Allow-Credentials", "true")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization, accept, origin, Cache-Control, X-Requested-With")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS, GET, PUT")

		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}

		c.Next()
	})

	// Define Routes
	// Health Check
	r.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{"status": "ok", "message": "Spark Dating API is running"})
	})

	// OTP Routes
	r.POST("/otp/send", handlers.SendOTP(cfg))
	r.POST("/otp/verify", handlers.VerifyOTP(cfg))

	// Auth Routes
	r.POST("/auth/signup", handlers.SignupWithEmail(cfg))
	r.POST("/auth/login", handlers.Login(cfg))
	r.POST("/auth/forgot-password", handlers.ForgotPassword(cfg))

	r.GET("/auth/check-status", handlers.CheckEmailVerification(cfg))

	// Profile Routes
	r.POST("/profile", handlers.CreateProfile(cfg))
	r.POST("/profile/upload-photo", handlers.UploadPhoto(cfg))

	// Feed Routes
	r.GET("/feed", handlers.GetFeedProfiles(cfg))
	r.POST("/swipe", handlers.CreateSwipe(cfg))
	r.GET("/matches", handlers.GetMatches(cfg))
	r.POST("/unmatch", handlers.UnmatchUser(cfg))

	// Message Routes
	r.GET("/conversations", handlers.GetConversations(cfg))
	r.GET("/messages", handlers.GetMessages(cfg))
	r.POST("/messages", handlers.SendMessage(cfg))
	r.DELETE("/messages", handlers.DeleteMessage(cfg))

	// User Profile & Settings Routes
	r.GET("/user/profile", handlers.GetUserProfile(cfg))
	r.PUT("/user/profile", handlers.UpdateProfile(cfg))
	r.GET("/user/settings", handlers.GetUserSettings(cfg))
	r.PUT("/user/settings", handlers.UpdateUserSettings(cfg))
	r.DELETE("/user/account", handlers.DeleteUserAccount(cfg))
	r.POST("/user/active", handlers.UpdateLastActive(cfg))

	// Photo Management Routes
	r.GET("/photos", handlers.GetUserPhotos(cfg))
	r.DELETE("/photos", handlers.DeletePhoto(cfg))
	r.POST("/photos/main", handlers.SetMainPhoto(cfg))
	r.POST("/photos/reorder", handlers.ReorderPhotos(cfg))

	// AI Review Routes
	r.GET("/user/ai-review", handlers.GetUserReviews(cfg))
	r.POST("/user/ai-review/generate", handlers.GenerateProfileReview(cfg))

	// Blind Date Routes
	r.POST("/blind-date/request", handlers.CreateBlindDateRequest(cfg))
	r.GET("/blind-date/status", handlers.GetBlindDateStatus(cfg))
	r.GET("/blind-date/match", handlers.GetBlindDateMatch(cfg))

	// Notification Routes
	r.GET("/notifications", handlers.GetNotifications(cfg))
	r.POST("/notifications/read", handlers.MarkNotificationRead(cfg))

	// Safety Routes
	r.POST("/safety/report", handlers.ReportUser(cfg))
	r.POST("/safety/block", handlers.BlockUser(cfg))

	// Settings Routes (Notification, Privacy, Blocked Users)
	r.GET("/user/notification-settings", handlers.GetNotificationSettings(cfg))
	r.PUT("/user/notification-settings", handlers.UpdateNotificationSettings(cfg))
	r.GET("/user/privacy-settings", handlers.GetPrivacySettings(cfg))
	r.PUT("/user/privacy-settings", handlers.UpdatePrivacySettings(cfg))
	r.GET("/user/blocked", handlers.GetBlockedUsers(cfg))
	r.POST("/user/unblock", handlers.UnblockUser(cfg))

	// Start Server
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	log.Println("Server running on port " + port)
	r.Run(":" + port)
}
