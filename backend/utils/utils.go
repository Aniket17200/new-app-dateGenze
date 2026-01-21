package utils

import (
	"crypto/rand"
	"math/big"
)

// GenerateOTP generates a random numeric OTP string of the specified length.
func GenerateOTP(length int) (string, error) {
	const charset = "0123456789"
	b := make([]byte, length)
	for i := range b {
		num, err := rand.Int(rand.Reader, big.NewInt(int64(len(charset))))
		if err != nil {
			return "", err
		}
		b[i] = charset[num.Int64()]
	}
	return string(b), nil
}
