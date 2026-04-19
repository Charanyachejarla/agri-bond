import "@react-native-firebase/app";
export { getAuth } from "@react-native-firebase/auth";

function optional(key) {
  const v = process.env[key];
  return v && String(v).trim() ? String(v).trim() : undefined;
}

export default {
  apiKey: optional("EXPO_PUBLIC_FIREBASE_API_KEY"),
  authDomain: optional("EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN"),
  projectId: optional("EXPO_PUBLIC_FIREBASE_PROJECT_ID"),
  appId: optional("EXPO_PUBLIC_FIREBASE_APP_ID"),
};
