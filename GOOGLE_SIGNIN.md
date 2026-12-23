# Google sign-in setup

CodeQuest uses Google Identity Services in popup mode. Its JavaScript callback posts the returned ID token to `/api/auth/google`, where the server verifies Google's signature and token claims before creating a CodeQuest session.

1. Create an OAuth 2.0 **Web application** client in Google Cloud Console.
2. Add the exact CodeQuest website origin to **Authorized JavaScript origins** (for local development, use the origin in your browser address bar, normally `http://localhost:5173`).
3. Copy `.env.example` to `.env.local` in the project root and set `GOOGLE_CLIENT_ID` to the Web client ID.
4. Restart the CodeQuest development server.

This popup callback flow does not use an OAuth redirect URI. Do not add a guessed redirect URL; only configure an authorized JavaScript origin. No Google client secret is used by this ID-token flow. Keep `.env.local` private. Without a configured client ID, the sign-in screen explains that Google sign-in is not connected; password signup and login remain available.
