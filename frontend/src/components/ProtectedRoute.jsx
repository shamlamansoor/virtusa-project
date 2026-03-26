import { Navigate } from "react-router-dom";

function ProtectedRoute({ user, loading, children }) {
  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-slate-100">
        <p className="text-sm text-slate-600">Checking session...</p>
      </div>
    );
  }

  if (!user || !user.emailVerified) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
