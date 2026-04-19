import { Platform } from "react-native";
import { getApps, initializeApp } from "@react-native-firebase/app";

/**
 * Native release builds normally get the default app from `google-services.json`
 * (Expo: `expo.android.googleServicesFile` + `@react-native-firebase/app` prebuild).
 * If that file was not applied (wrong build root, stale android folder, etc.),
 * `getApps()` is empty — this fallback registers the default app from the same
 * values as your Android client (keep in sync with `firebase/google-services.json`).
 */
export async function ensureDefaultFirebaseApp() {
  if (getApps().length > 0) {
    return;
  }

  const projectId = process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID;
  const messagingSenderId = process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID;
  const storageBucket = process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET;
  const databaseURL =
    process.env.EXPO_PUBLIC_FIREBASE_DATABASE_URL ||
    (projectId ? `https://${projectId}.firebaseio.com` : undefined);

  const apiKey =
    Platform.OS === "android"
      ? process.env.EXPO_PUBLIC_FIREBASE_ANDROID_API_KEY
      : process.env.EXPO_PUBLIC_FIREBASE_IOS_API_KEY ||
        process.env.EXPO_PUBLIC_FIREBASE_API_KEY;

  const appId =
    Platform.OS === "android"
      ? process.env.EXPO_PUBLIC_FIREBASE_ANDROID_APP_ID
      : process.env.EXPO_PUBLIC_FIREBASE_IOS_APP_ID ||
        process.env.EXPO_PUBLIC_FIREBASE_APP_ID;

  if (!apiKey || !appId || !projectId || !messagingSenderId || !storageBucket || !databaseURL) {
    throw new Error(
      "Firebase default app is missing. Rebuild the APK with Expo/EAS so `google-services.json` is copied into `android/app/`, or set EXPO_PUBLIC_FIREBASE_* env vars for the JS fallback (see eas.json).",
    );
  }

  await initializeApp({
    apiKey,
    appId,
    projectId,
    messagingSenderId,
    storageBucket,
    databaseURL,
  });
}
