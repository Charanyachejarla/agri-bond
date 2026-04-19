/**
 * Single source of truth for the backend origin.
 * Set EXPO_PUBLIC_API_URL for production (EAS: build profile env or secrets).
 */
function normalizeBaseUrl(url) {
  if (!url || typeof url !== "string") return "";
  return url.trim().replace(/\/+$/, "");
}

const DEFAULT_API_URL = "https://agri-bond-qrud.onrender.com";

function resolveApiUrl() {
  const fromEnv = normalizeBaseUrl(process.env.EXPO_PUBLIC_API_URL);
  if (fromEnv) return fromEnv;

  if (!__DEV__) {
    console.warn(
      "[config] EXPO_PUBLIC_API_URL was not set at build time; using default API base. Set EXPO_PUBLIC_API_URL for production."
    );
  }

  return DEFAULT_API_URL;
}

export const API_URL = resolveApiUrl();
