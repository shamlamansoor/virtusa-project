import {
  getApp,
  getApps,
  initializeApp
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  reload,
  sendEmailVerification as firebaseSendEmailVerification,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

export const firebaseConfig = {
  apiKey: "AIzaSyBK7KvkT5ftDF__rMPc419HEjUGx1vijPw",
  authDomain: "mora-project-696f5.firebaseapp.com",
  projectId: "mora-project-696f5",
  storageBucket: "mora-project-696f5.firebasestorage.app",
  messagingSenderId: "149558213787",
  appId: "1:149558213787:web:5cfb13f31426f7c0b5da3e"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);

export function mapAuthError(error) {
  const code = error?.code || "";

  switch (code) {
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/missing-password":
      return "Please enter your password.";
    case "auth/weak-password":
      return "Password must be at least 6 characters.";
    case "auth/email-already-in-use":
      return "This email is already registered. Please login instead.";
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Invalid email or password.";
    case "auth/too-many-requests":
      return "Too many attempts. Please try again later.";
    case "auth/email-not-verified":
      return "Please verify your email before logging in.";
    case "auth/configuration-not-found":
      return "Email/Password sign-in is not enabled in Firebase Console.";
    case "auth/operation-not-allowed":
      return "Email/Password sign-in is disabled in Firebase Console.";
    default:
      return error?.message || "Authentication failed. Please try again.";
  }
}

export async function sendVerificationEmail(user) {
  await firebaseSendEmailVerification(user);
}

export async function signup(email, password) {
  const result = await createUserWithEmailAndPassword(auth, email, password);
  await sendVerificationEmail(result.user);

  // Force manual login after verification for a safer flow.
  await signOut(auth);
  return result.user;
}

export async function login(email, password) {
  const result = await signInWithEmailAndPassword(auth, email, password);
  await reload(result.user);
  const latestUser = auth.currentUser || result.user;

  if (!latestUser.emailVerified) {
    await signOut(auth);
    const error = new Error("Please verify your email before logging in.");
    error.code = "auth/email-not-verified";
    throw error;
  }

  return latestUser;
}

export async function logout() {
  await signOut(auth);
}

export function listenToAuthState(callback) {
  return onAuthStateChanged(auth, callback);
}

export async function refreshEmailVerification(user) {
  if (!user) {
    return false;
  }

  await reload(user);
  return (auth.currentUser || user).emailVerified === true;
}
