# NAVIRA Android App (React Native + Expo)

This is the Android mobile app companion for the NAVIRA e-commerce website. It uses JavaScript, React Native and Expo and is designed to connect to the existing NAVIRA Spring Boot API.

## Included screens and features

- NAVIRA home screen and product highlights
- Product search and category filters
- Product details
- Local shopping cart with quantity controls
- Customer registration and login
- Checkout and order placement
- Order history
- Customer profile update
- Customer support request form
- Preview products when the backend is not connected

## Requirements

- Node.js LTS
- Android phone with Expo Go, or Android Studio emulator
- Existing NAVIRA Spring Boot backend

## Start the app

1. Extract this ZIP.
2. Open the extracted `NAVIRA_ANDROID_APP` folder in VS Code.
3. Open Terminal in that folder.
4. Run:

   ```bash
   npm install
   npx expo start
   ```

5. For a quick test, install **Expo Go** on your Android phone and scan the QR code. For an Android emulator, press `a` in the terminal.

If Expo asks to install a compatible package or update dependencies, follow its version recommendation.

## Connect to your local backend

The default API URL is:

`http://10.0.2.2:8083/api`

This works for the Android Studio emulator when Spring Boot is running on your computer at port 8083.

For a real Android phone:
1. Connect the phone and computer to the same Wi-Fi network.
2. Find your computer's local IPv4 address (Windows: run `ipconfig`).
3. Edit `src/api.js` and replace `10.0.2.2` with that IPv4 address, for example `http://192.168.1.5:8083/api`.
4. Make sure Windows Firewall allows the backend port on your private network.

## Connect after backend deployment

Once the Spring Boot backend has a public HTTPS URL, edit `src/api.js` and set:

`https://YOUR-BACKEND-DOMAIN/api`

Do not use `localhost` in a deployed mobile app. The backend must allow requests from the app and must be reachable over HTTPS for production use.

## Important backend compatibility note

The existing NAVIRA backend uses Spring `HttpSession` / `JSESSIONID` cookies. This app stores the session cookie in Expo SecureStore and sends it on later API calls. Test login, registration, order placement and profile update against the actual deployed backend before distributing the APK. If your hosting or CORS/session configuration changes, session handling may need adjustment.

The product screen can show preview products while the API is offline. Login, live product data, orders, profile and support require the backend and database to be running.

## Build an Android APK

For a shareable Android APK, use Expo Application Services (EAS):

1. Create/sign in to an Expo account.
2. Install EAS CLI: `npm install -g eas-cli`
3. Sign in: `eas login`
4. Configure: `eas build:configure`
5. Create `eas.json` with an APK preview profile:

   ```json
   {
     "build": {
       "preview": {
         "android": {
           "buildType": "apk"
         }
       },
       "production": {}
     }
   }
   ```

6. Run: `eas build --platform android --profile preview`

EAS builds the APK in the cloud. Review the current Expo build requirements and pricing before starting a build.

## Notes

- This ZIP is the React Native application source project, not a prebuilt APK.
- Never put database passwords, admin registration codes, or other secrets in the mobile app.
- Admin management is intentionally not included in this first Android customer-app version.
