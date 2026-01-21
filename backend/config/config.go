package config

import (
	"log"
	"os"

	"github.com/joho/godotenv"
	"github.com/supabase-community/supabase-go"
	"github.com/twilio/twilio-go"
)

// AppConfig holds the application configuration and clients.
type AppConfig struct {
	SupabaseClient *supabase.Client
	TwilioClient   *twilio.RestClient
	TwilioFrom     string
}

// LoadConfig loads environment variables and initializes clients.
func LoadConfig() *AppConfig {
	// Try loading .env from current directory, then parent
	if err := godotenv.Load(); err != nil {
		if err := godotenv.Load("../.env"); err != nil {
			log.Println("Warning: No .env file found")
		}
	}

	// Initialize Supabase Client
	supabaseUrl := os.Getenv("SUPABASE_URL")
	supabaseKey := os.Getenv("SUPABASE_ANON_KEY")
	if supabaseUrl == "" || supabaseKey == "" {
		log.Fatal("SUPABASE_URL or SUPABASE_ANON_KEY is not set")
	}

	supabaseClient, err := supabase.NewClient(supabaseUrl, supabaseKey, nil)
	if err != nil {
		log.Fatal("Failed to initialize Supabase client:", err)
	}

	// Initialize Twilio Client
	twilioSid := os.Getenv("TWILIO_ACCOUNT_SID")
	twilioToken := os.Getenv("TWILIO_AUTH_TOKEN")
	twilioFrom := os.Getenv("TWILIO_PHONE_NUMBER")
	// Note: Twilio client might not fail validation until used, or if params are empty.
	twilioClient := twilio.NewRestClientWithParams(twilio.ClientParams{
		Username: twilioSid,
		Password: twilioToken,
	})

	return &AppConfig{
		SupabaseClient: supabaseClient,
		TwilioClient:   twilioClient,
		TwilioFrom:     twilioFrom,
	}
}
