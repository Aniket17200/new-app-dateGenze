# Backend API Curl Commands

This document contains `curl` commands to test the Go backend API endpoints.

## Base URL
`http://localhost:3000`

## 1. OTP Routes

### Send OTP
Generates a 6-digit OTP and sends it to the specified phone number via Twilio (and stores it in Supabase).

```bash
curl -X POST http://localhost:3000/otp/send \
  -H "Content-Type: application/json" \
  -d '{
    "phone_number": "+1234567890"
  }'
```

### Verify OTP
Verifies the OTP code for a given phone number.

```bash
curl -X POST http://localhost:3000/otp/verify \
  -H "Content-Type: application/json" \
  -d '{
    "phone_number": "+1234567890",
    "code": "123456"
  }'
```

## 2. Verification Routes

### Create Verification Request
Creates a new verification request record in the database.

```bash
curl -X POST http://localhost:3000/verification-requests \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "test-user-123",
    "document_type": "passport",
    "document_url": "https://example.com/document.jpg",
    "selfie_url": "https://example.com/selfie.jpg"
  }'
```

## Notes
- Ensure your backend server is running (`go run .`).
- Replace `+1234567890` with a valid phone number (verified in Twilio trial accounts).
- Replace URLs and IDs with actual test data if needed.
