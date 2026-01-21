package handlers

import "strings"

// Helper to check for PGRST301 error
func containsPGRST301(errStr string) bool {
	return strings.Contains(errStr, "PGRST301")
}

// normalizeGender converts frontend gender values to database-compatible values
// Frontend uses: "Man", "Woman", "Non-binary", "More Options"
// Database expects: "male", "female", "other"
func normalizeGender(gender string) string {
	switch strings.ToLower(gender) {
	case "man", "male":
		return "male"
	case "woman", "female":
		return "female"
	default:
		return "other"
	}
}
