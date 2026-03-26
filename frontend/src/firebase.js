import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  fetchSignInMethodsForEmail,
  getAuth,
  onAuthStateChanged,
  reload,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBK7KvkT5ftDF__rMPc419HEjUGx1vijPw",
  authDomain: "mora-project-696f5.firebaseapp.com",
  projectId: "mora-project-696f5",
  storageBucket: "mora-project-696f5.firebasestorage.app",
  messagingSenderId: "149558213787",
  appId: "1:149558213787:web:5cfb13f31426f7c0b5da3e"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export function getAuthErrorMessage(error) {
  switch (error?.code) {
    case "auth/configuration-not-found":
      return "Firebase Authentication is not configured yet. In Firebase Console, open Authentication, click Get started, and enable Email/Password.";
    case "auth/operation-not-allowed":
      return "Email/Password sign-in is disabled. Enable it in Firebase Console -> Authentication -> Sign-in method.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/missing-password":
      return "Please enter your password.";
    case "auth/weak-password":
      return "Password must be at least 6 characters.";
    case "auth/email-already-in-use":
      return "This email is already registered.";
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Invalid email or password.";
    case "auth/too-many-requests":
      return "Too many attempts. Please try again later.";
    case "auth/email-not-verified":
      return "Please verify your email before logging in.";
    case "auth/already-verified":
      return "Email is already verified. Please login.";
    default:
      return error?.message || "Authentication failed.";
  }
}

export async function signup(email, password) {
  const result = await createUserWithEmailAndPassword(auth, email, password);

  // Send verification mail immediately after signup.
  await sendEmailVerification(result.user);

  // Force manual login after verifying email.
  await signOut(auth);

  return result.user;
}

export async function login(email, password) {
  const result = await signInWithEmailAndPassword(auth, email, password);

  // Refresh user state to get latest emailVerified value.
  await reload(result.user);

  if (!result.user.emailVerified) {
    await signOut(auth);
    const error = new Error("Please verify your email before logging in.");
    error.code = "auth/email-not-verified";
    throw error;
  }

  return result.user;
}

export async function logout() {
  await signOut(auth);
}

export async function resendVerification(email, password) {
  const signInMethods = await fetchSignInMethodsForEmail(auth, email);

  if (!signInMethods.includes("password")) {
    const error = new Error("No email/password account found for this email.");
    error.code = "auth/user-not-found";
    throw error;
  }

  const result = await signInWithEmailAndPassword(auth, email, password);
  await reload(result.user);

  if (result.user.emailVerified) {
    await signOut(auth);
    const error = new Error("Email is already verified. Please login.");
    error.code = "auth/already-verified";
    throw error;
  }

  await sendEmailVerification(result.user);
  await signOut(auth);
}

export function onAuthState(listener) {
  return onAuthStateChanged(auth, listener);
}
