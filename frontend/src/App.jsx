import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AuthUidWatcher from "./components/AuthUidWatcher";
import ProtectedRoute from "./components/ProtectedRoute";
import { logout, onAuthState } from "./firebase";
import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import QuizPage from "./pages/QuizPage";
import Signup from "./pages/Signup";
import ShopPage from "./pages/ShopPage";
import CartPage from "./pages/CartPage";
import ProfilePage from "./pages/ProfilePage";
import { CartProvider } from "./context/CartContext";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthState(async (currentUser) => {
      // Only verified users are allowed to keep an active app session.
      if (currentUser && !currentUser.emailVerified) {
        await logout();
        setUser(null);
        setLoading(false);
        return;
      }

      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <CartProvider>
      <div className="fixed bottom-3 right-3 rounded-lg bg-white/90 px-3 py-2 shadow z-50">
        <AuthUidWatcher />
      </div>

      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login user={user} />} />
        <Route path="/signup" element={<Signup user={user} />} />
        <Route
          path="/home"
          element={
            <ProtectedRoute user={user} loading={loading}>
              <HomePage user={user} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/quiz"
          element={
            <ProtectedRoute user={user} loading={loading}>
              <QuizPage user={user} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/shop/:shopId"
          element={
            <ProtectedRoute user={user} loading={loading}>
              <ShopPage user={user} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <ProtectedRoute user={user} loading={loading}>
              <CartPage user={user} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute user={user} loading={loading}>
              <ProfilePage user={user} />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </CartProvider>
  );
}

export default App;
