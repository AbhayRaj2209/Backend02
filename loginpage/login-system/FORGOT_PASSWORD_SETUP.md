# Forgot Password Feature Setup

This document explains how to set up the forgot password feature with Email OTP verification.

## Backend Setup

### 1. Install Dependencies

Navigate to the backend directory and install the new dependencies:

```bash
cd backend
npm install
```

### 2. Environment Variables

Create a `.env` file in the backend directory with the following variables:

```env
# MongoDB Connection
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database_name

# Email Configuration (Gmail)
EMAIL_USER=your_gmail_address@gmail.com
EMAIL_PASS=your_gmail_app_password
```

### 3. Gmail Setup

1. Use your existing Gmail account or create a new one
2. Enable 2-Factor Authentication on your Gmail account
3. Generate an App Password:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a new app password for "Mail"
   - Use this app password in your `.env` file (not your regular Gmail password)

## Frontend Setup

The frontend has been updated with the forgot password flow. No additional setup is required.

## How It Works

### 1. Forgot Password Flow

1. User clicks "Forgot Password?" on the login page
2. User enters their email address
3. System generates a TOTP (Time-based One-Time Password) using the `speakeasy` library
4. OTP is sent via email using nodemailer
5. User enters the OTP code from their email
6. System verifies the OTP
7. User can reset their password

### 2. Security Features

- OTP expires after 5 minutes
- TOTP algorithm ensures time-based security
- Email verification adds an extra layer of security
- OTP secrets are cleared after successful verification
- Beautiful HTML email template with styled OTP display

### 3. API Endpoints

- `POST /api/forgot-password` - Send OTP to email address
- `POST /api/verify-otp` - Verify the OTP code
- `POST /api/reset-password` - Reset the password

## Testing

1. Start the backend server:
   ```bash
   cd backend
   npm start
   ```

2. Start the frontend development server:
   ```bash
   cd frontend
   npm run dev
   ```

3. Test the flow:
   - Create an account
   - Try the forgot password feature
   - Check your phone for the OTP SMS
   - Complete the password reset

## Troubleshooting

### Common Issues

1. **Twilio SMS not sending**: Check your Twilio credentials and phone number format
2. **OTP verification failing**: Ensure the OTP is entered within 5 minutes
3. **Database connection issues**: Verify your MongoDB connection string

### Phone Number Format

Make sure to use the international format for phone numbers (e.g., +1234567890).

## Security Considerations

- The OTP expires after 5 minutes for security
- Phone numbers are stored temporarily and can be cleared
- TOTP provides better security than simple random OTPs
- Consider implementing rate limiting for production use
