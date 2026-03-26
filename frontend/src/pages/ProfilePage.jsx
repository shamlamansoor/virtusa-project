import { useNavigate } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import { logout } from "../firebase";
import { ALL_ITEMS, SHOPS } from "../data/mockData";

function ProfilePage({ user }) {
  const navigate = useNavigate();
  const [quizResult, setQuizResult] = useState(null);

  useEffect(() => {
    const storedQuizResult = localStorage.getItem("quizResult");
    if (storedQuizResult) {
      try {
        setQuizResult(JSON.parse(storedQuizResult));
      } catch (e) {
        // ignore
      }
    }
  }, []);

  const matchedProducts = useMemo(() => {
    if (!quizResult) {
      return [];
    }

    const exact = ALL_ITEMS.filter(
      (item) =>
        item.style === quizResult.style &&
        item.color === quizResult.color &&
        item.category === quizResult.category
    );

    if (exact.length > 0) {
      return exact.slice(0, 6);
    }

    // Fallback: show close matches if exact combo is not available.
    const close = ALL_ITEMS.filter(
      (item) => item.style === quizResult.style || item.category === quizResult.category
    );

    return close.slice(0, 6);
  }, [quizResult]);

  const shopNameById = useMemo(() => {
    return SHOPS.reduce((map, shop) => {
      map[shop.id] = shop.name;
      return map;
    }, {});
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
        <header className="flex items-center justify-between border-b border-slate-200 pb-4">
           <div>
             <button onClick={() => navigate("/home")} className="mb-2 text-sm text-slate-500 hover:text-slate-800 flex items-center gap-1">
               &larr; Back to Mall
             </button>
             <h1 className="text-2xl font-bold text-slate-800">Your Profile</h1>
           </div>
           
           <button
              onClick={handleLogout}
              className="rounded-lg border border-rose-200 text-rose-600 px-4 py-2 font-medium transition hover:bg-rose-50"
            >
              Sign Out
            </button>
        </header>

        <main className="mt-8 space-y-8">
          <section>
            <h2 className="text-lg font-bold text-slate-800 border-b pb-2 mb-4">Account Details</h2>
            <div className="space-y-3 text-slate-600">
              <p><strong className="text-slate-800">Email:</strong> {user?.email || "No email"}</p>
              <p><strong className="text-slate-800">User ID:</strong> {user?.uid || "Not logged in"}</p>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 border-b pb-2 mb-4">Style Preferences</h2>
            {quizResult ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <p className="mb-2 text-emerald-800 font-medium">Your current style matches are set to:</p>
                <ul className="list-disc pl-5 text-emerald-700 space-y-1 mb-4">
                  <li>Style: {quizResult.style}</li>
                  <li>Color: {quizResult.color}</li>
                  <li>Category: {quizResult.category}</li>
                </ul>
                <button
                  onClick={() => navigate("/quiz")}
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
                >
                  Update Preferences
                </button>
              </div>
            ) : (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
                <p className="mb-3 text-slate-600">You haven&apos;t taken the style quiz yet.</p>
                <button
                  onClick={() => navigate("/quiz")}
                  className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-black"
                >
                  Take Quiz Now
                </button>
              </div>
            )}
          </section>

          {quizResult ? (
            <section>
              <h2 className="text-lg font-bold text-slate-800 border-b pb-2 mb-4">Recommended Products</h2>

              {matchedProducts.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {matchedProducts.map((item) => (
                    <article key={item.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                      <h3 className="text-base font-semibold text-slate-800">{item.name}</h3>
                      <p className="mt-1 text-sm text-slate-500">
                        {item.color} | {item.style} | {item.category}
                      </p>
                      <p className="mt-1 text-sm text-slate-600">Shop: {shopNameById[item.shopId] || "StyleSense SL"}</p>
                      <p className="mt-2 font-bold text-emerald-700">Rs. {item.price}</p>
                      <button
                        onClick={() => navigate(`/shop/${item.shopId}`)}
                        className="mt-3 rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-black"
                      >
                        View in Shop
                      </button>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">No matching products found right now. Try updating your preferences.</p>
              )}
            </section>
          ) : null}
        </main>
      </div>
    </div>
  );
}

export default ProfilePage;
