package models

import "time"

// OTPRequest represents the payload for sending an OTP.
type OTPRequest struct {
	PhoneNumber string `json:"phone_number"`
}

// OTPVerifyRequest represents the payload for verifying an OTP.
type OTPVerifyRequest struct {
	PhoneNumber string `json:"phone_number"`
	Code        string `json:"code"`
}

// VerificationRequest represents the data to store in the verification_requests table.
type VerificationRequest struct {
	UserID       string    `json:"user_id"`
	DocumentType string    `json:"document_type"`
	DocumentURL  string    `json:"document_url"`
	SelfieURL    string    `json:"selfie_url"`
	Status       string    `json:"status"` // pending, approved, rejected
	CreatedAt    time.Time `json:"created_at"`
	UpdatedAt    time.Time `json:"updated_at"`
}

// PhoneVerification represents the phone_verifications table.
type PhoneVerification struct {
	PhoneNumber string    `json:"phone_number"`
	OtpCode     string    `json:"otp_code"`
	IsVerified  bool      `json:"is_verified"`
	ExpiresAt   time.Time `json:"expires_at"`
}

// User represents the user model.
type User struct {
	ID                string    `json:"id"`
	PhoneNumber       string    `json:"phone_number"`
	Email             string    `json:"email"`
	IsPhoneVerified   bool      `json:"is_phone_verified"`
	IsEmailVerified   bool      `json:"is_email_verified"`
	IsProfileComplete bool      `json:"is_profile_complete"`
	CreatedAt         time.Time `json:"created_at"`
}

// Profile represents the user profile data.
type Profile struct {
	ID          string    `json:"id"`
	FullName    string    `json:"full_name"`
	DateOfBirth string    `json:"date_of_birth"` // YYYY-MM-DD
	Gender      string    `json:"gender"`
	Bio         string    `json:"bio"`
	City        string    `json:"city"`
	Country     string    `json:"country"`
	Latitude    float64   `json:"latitude"`
	Longitude   float64   `json:"longitude"`
	CreatedAt   time.Time `json:"created_at"`
}

// CreateProfileRequest represents the request body for creating a profile.
type CreateProfileRequest struct {
	ID        string  `json:"id"` // User ID linked to Auth
	FullName  string  `json:"full_name"`
	Age       int     `json:"age"` // converted to DOB
	Gender    string  `json:"gender"`
	Bio       string  `json:"bio"`
	City      string  `json:"city"`
	Latitude  float64 `json:"latitude"`
	Longitude float64 `json:"longitude"`
}

// Photo represents a user photo.
type Photo struct {
	ID        string    `json:"id"`
	UserID    string    `json:"user_id"`
	PhotoURL  string    `json:"photo_url"`
	IsMain    bool      `json:"is_main"`
	CreatedAt time.Time `json:"created_at"`
}
