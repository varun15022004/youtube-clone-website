# Authentication Setup Guide

## Current Issue
You're encountering the error: `{"code":400,"error_code":"validation_failed","msg":"Unsupported provider: provider is not enabled"}`

This happens because Google OAuth is not configured in your Supabase project.

## ✅ **IMMEDIATE SOLUTION - Use Email/Password Authentication**

The application now supports email/password authentication as an alternative to Google OAuth. 

### How to use:
1. Click the "Login" button in the navbar
2. A modal will appear with login options
3. Use the email/password form to sign in or create an account
4. If Google OAuth fails, the modal will show an error message and suggest using email/password instead

### Features included:
- ✅ Email/password login
- ✅ Email/password signup  
- ✅ Error handling for disabled Google OAuth
- ✅ User-friendly error messages
- ✅ Automatic user profile creation
- ✅ Session management

## 🔧 **LONG-TERM SOLUTION - Enable Google OAuth**

To enable Google OAuth in your Supabase project:

### Step 1: Go to Supabase Dashboard
1. Open: https://app.supabase.com/project/rfqvpxibmjhiqurhvibu
2. Navigate to **Authentication** → **Providers**

### Step 2: Enable Google Provider
1. Find "Google" in the providers list
2. Toggle it **ON**
3. Configure the following settings:

### Step 3: Get Google OAuth Credentials
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Go to **Credentials** → **Create Credentials** → **OAuth 2.0 Client IDs**
5. Configure:
   - Application type: Web application
   - Authorized redirect URIs: `https://rfqvpxibmjhiqurhvibu.supabase.co/auth/v1/callback`

### Step 4: Configure in Supabase
1. Copy **Client ID** from Google Cloud Console
2. Copy **Client Secret** from Google Cloud Console  
3. Paste them in Supabase Authentication → Providers → Google
4. Save the configuration

## 🧪 **Testing**

### Test Email/Password Authentication:
1. Start the dev server: `npm run dev`
2. Go to http://localhost:3000
3. Click "Login" button
4. Use the email/password form to create an account
5. Check your email for confirmation (if email confirmation is enabled)

### Test Google OAuth (after setup):
1. Complete the Google OAuth setup above
2. Click "Login" button
3. Try "Continue with Google" button
4. Should redirect to Google for authentication

## 🔒 **Security Notes**

- Email authentication is enabled by default in Supabase
- Email confirmation can be configured in Authentication settings
- Password requirements can be set in Authentication → Settings
- Consider enabling email confirmation for production

## 🐛 **Troubleshooting**

### If email authentication doesn't work:
1. Check Supabase Authentication → Settings
2. Ensure "Enable email confirmations" setting matches your needs
3. Check email provider configuration (SMTP)

### If Google OAuth still doesn't work after setup:
1. Verify redirect URI is exactly: `https://rfqvpxibmjhiqurhvibu.supabase.co/auth/v1/callback`
2. Check Google Cloud Console → APIs & Services → Credentials
3. Ensure Google+ API is enabled
4. Verify Client ID and Secret are correct in Supabase

## ✨ **Current Features**

The application now includes:
- 📧 Email/password authentication
- 🔐 Secure login/signup forms
- 🎨 Modern UI with dark mode support
- ⚡ Real-time error handling
- 🛡️ Proper session management
- 🔄 Automatic profile creation
- 🚪 Logout functionality

You can use the application immediately with email/password authentication while setting up Google OAuth for enhanced user experience.