import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAuthErrorMessage, logout } from "../firebase";

function Home({ user }) {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setError("");

    try {
      setLoading(true);
      await logout();
      navigate("/login", { replace: true });
    } catch (authError) {
      setError(getAuthErrorMessage(authError));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-12">
      <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-semibold text-slate-900">Home</h1>
        <p className="mt-3 text-slate-700">Welcome, {user?.email}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/quiz")}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-white transition hover:bg-emerald-700"
          >
            Open Quiz
          </button>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loading}
            className="rounded-lg bg-slate-900 px-4 py-2 text-white transition hover:bg-black disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {loading ? "Logging out..." : "Logout"}
          </button>
        </div>

        {error ? <p className="mt-4 text-sm text-rose-600">{error}</p> : null}
      </div>
    </div>
  );
}

export default Home;
