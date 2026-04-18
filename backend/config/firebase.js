import admin from "firebase-admin";

let serviceAccount;

try {
  let raw = process.env.FIREBASE_SERVICE_ACCOUNT;

  if (!raw) {
    throw new Error("FIREBASE_SERVICE_ACCOUNT is missing");
  }

  console.log("FIREBASE ENV LENGTH:", raw.length);

  // 🔥 CRITICAL FIX
  // Step 1: remove ALL actual line breaks safely
  raw = raw.split("\n").join("");

  // Step 2: fix escaped newlines inside private key
  const parsed = JSON.parse(raw);

  parsed.private_key = parsed.private_key.replace(/\\n/g, "\n");

  serviceAccount = parsed;

} catch (err) {
  console.error("🔥 Firebase JSON Parse Error:", err.message);
  console.error("ENV PREVIEW:", process.env.FIREBASE_SERVICE_ACCOUNT?.slice(0, 120));
  process.exit(1);
}

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

console.log("✅ Firebase initialized successfully");

export default admin;