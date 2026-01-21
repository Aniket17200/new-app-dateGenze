# Email Verification Flow (Link-Based) - Upgrade Summary

## Overview
The email verification flow has been updated to use a **Link-Based** verification method instead of OTP codes, improving user experience and aligning with standard Supabase Auth behavior.

## Revised Flow Diagram

```
1. User fills Phone Number → OTP Verification (Phone)
2. User fills Email + Password → POST /auth/signup → Supabase sends email with LINK
3. User checks email → Clicks "Verify Email" link
4. Frontend `EmailVerification` page polls backend status
5. Backend verifies user via Supabase Admin API → Updates `public.users` (is_email_verified = true)
6. Frontend detects change → Redirects to Profile Setup page
```

## Frontend Implementation

### 1. Signup Form (`useSignupForm.ts`)
- **API Call**: `POST /auth/signup`
- **Navigation**: Redirects to `/email-verification` which serves as a "Waiting Room".

### 2. Email Verification Page (`EmailVerification.tsx`)
- **Features**:
  - **No OTP Inputs**: Removed confusing code entry fields.
  - **Polling Mechanism**: Checks verification status every 3 seconds.
  - **Status Endpoint**: Calls `GET /auth/check-status?email=...`
  - **Auto-Redirect**: Automatically moves to `/profile-setup` once verified.
- **UI**: Clean "Check your inbox" message with a "Resend" option.

## Backend Implementation

### 1. Signup Endpoint (`/auth/signup`)
- **Method**: POST
- **Function**: `SignupWithEmail()`
- **Key Change**: Creates the user in `public.users` immediately with `is_email_verified = false`. This ensures the record exists for subsequent updates.

### 2. Check Status Endpoint (`/auth/check-status`)
- **Method**: GET
- **Function**: `CheckEmailVerification()`
- **Query Param**: `email`
- **Logic**:
  1. Fetches User ID from `public.users` by email.
  2. Uses Supabase Admin API to check real Auth status.
  3. If `EmailConfirmedAt` is set:
     - Updates `public.users` → `is_email_verified = true`.
     - Returns `{ verified: true }`.
  4. If not, returns `{ verified: false }`.

## Testing the Flow

1. **Signup**: Enter details on Signup Step 1.
2. **Wait**: You land on the "Check your inbox" page.
3. **Verify**: Open your email/Supabase dashboard and click the link/confirm the user.
   - *Simulate*: You can manually confirm the user in the Supabase Dashboard.
4. **Success**: The frontend will detect the change within 3 seconds and redirect you to Profile Setup.

## API Reference

### Check Status
```bash
curl -X GET "http://localhost:3000/auth/check-status?email=user@example.com"
```
**Response**:
```json
{
  "verified": true,
  "message": "Verification confirmed"
}
```
