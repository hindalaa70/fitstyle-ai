<div align="center">
  <img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/5f0fb178-1610-4675-9e7b-2de546cd9b15

## Run Locally

**Prerequisites:**  Node.js

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Configure Firebase (see Firebase Setup below)
4. Run the app:
   `npm run dev`

## Firebase Authentication

This app requires Firebase Authentication. Follow these steps:

### Create a New Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **Add project** and create a new project
3. Name it (e.g., "fitstyle-ai")
4. **Disable** Google Analytics (optional)
5. Click **Create project**

### Enable Authentication

1. Go to **Authentication > Sign-in method**
2. Click **Get started**
3. Enable these providers:
   - **Email/Password** - Enable
   - **Google** - Enable
4. Click **Save**

### Register Web App

1. Project Overview > **</>** Add app > Web
2. App nickname: "FitStyle AI"
3. Check "Set up Firebase Hosting" - **No**
4. Click **Register app**
5. Copy the `firebaseConfig` object

### Update Configuration

Replace `firebase-applet-config.json` with your config:
```json
{
  "projectId": "YOUR_PROJECT_ID",
  "appId": "YOUR_APP_ID",
  "apiKey": "YOUR_API_KEY",
  "authDomain": "YOUR_PROJECT_ID.firebaseapp.com",
  "firestoreDatabaseId": "YOUR_DATABASE_ID",
  "storageBucket": "YOUR_PROJECT_ID.firebasestorage.app",
  "messagingSenderId": "YOUR_SENDER_ID",
  "measurementId": ""
}
```

### Add Localhost to Authorized Domains

1. Project Settings > **Your apps**
2. Click your web app
3. Add `localhost` to **Authorized domains**
4. Add `127.0.0.1` to **Authorized domains**

## Default Credentials (Demo Only)

For testing purposes, the demo project allows:
- Email: `admin@fitstyle.ai` / Password: `admin123`
- Or use Google Sign-in
