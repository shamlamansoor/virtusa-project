const admin = require("firebase-admin");

function buildCredentialFromEnv() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY;

  if (!projectId || !clientEmail || !privateKey) {
    return null;
  }

  return {
    projectId,
    clientEmail,
    // Firebase private keys are usually stored with escaped newlines in .env.
    privateKey: privateKey.replace(/\\n/g, "\n")
  };
}

function initializeFirebaseAdmin() {
  if (admin.apps.length > 0) {
    return admin.app();
  }

  const serviceAccount = buildCredentialFromEnv();

  if (serviceAccount) {
    return admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
  }

  // Fallback for environments configured with Google Application Default Credentials.
  return admin.initializeApp({
    credential: admin.credential.applicationDefault()
  });
}

initializeFirebaseAdmin();

const firebaseAuth = admin.auth();

// Express middleware to verify Bearer tokens from frontend.
async function verifyFirebaseToken(req, res, next) {
  try {
    const authHeader = req.headers.authorization || "";

    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Missing or invalid authorization header" });
    }

    const idToken = authHeader.split("Bearer ")[1]?.trim();

    if (!idToken) {
      return res.status(401).json({ error: "Firebase ID token is required" });
    }

    const decodedToken = await firebaseAuth.verifyIdToken(idToken);
    req.user = decodedToken;
    return next();
  } catch (error) {
    console.error("Firebase token verification failed:", error.message);
    return res.status(401).json({ error: "Unauthorized" });
  }
}

module.exports = {
  firebaseAuth,
  verifyFirebaseToken
};
