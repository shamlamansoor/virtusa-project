import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useMemo, useEffect, useState } from "react";
import { ALL_ITEMS, SHOPS } from "../data/mockData";
import { useCart } from "../context/CartContext";

function ShopPage() {
  const { shopId } = useParams();
  const navigate = useNavigate();
  const { addToCart, cart } = useCart();
  const location = useLocation();

  const [quizCompleted, setQuizCompleted] = useState(false);
  const [quizResult, setQuizResult] = useState(null);

  useEffect(() => {
    const storedQuizResult = localStorage.getItem("quizResult");
    const completedFromState = Boolean(location.state?.quizCompleted);

    if (storedQuizResult) {
      try {
        const parsed = JSON.parse(storedQuizResult);
        setQuizResult(parsed);
        setQuizCompleted(true);
      } catch (error) {
        setQuizCompleted(false);
      }
    } else {
      setQuizCompleted(completedFromState);
      setQuizResult(completedFromState ? location.state?.quizResult || null : null);
    }
  }, [location.state]);

  const shop = useMemo(() => SHOPS.find((s) => s.id === shopId), [shopId]);

  const visibleItems = useMemo(() => {
    let items = ALL_ITEMS.filter((item) => item.shopId === shopId);
    
    if (quizCompleted && quizResult) {
       // Optional: Filter within the shop based on quiz or just show all if no exact match
       const matched = items.filter(item => 
          item.style === quizResult.style || 
          item.category === quizResult.category
       );
       if (matched.length > 0) items = matched;
    }
    return items;

  }, [shopId, quizCompleted, quizResult]);

  if (!shop) {
    return <div className="p-8 text-center text-rose-600">Shop not found</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-7xl rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <button onClick={() => navigate("/home")} className="mb-2 text-sm text-slate-500 hover:text-slate-800 flex items-center gap-1">
              &larr; Back to Mall
            </button>
            <h1 className="text-2xl font-bold text-slate-800">{shop.name}</h1>
            <p className="text-sm text-slate-500">{shop.desc}</p>
          </div>

          <button
              onClick={() => navigate("/cart")}
              className="relative rounded-lg bg-emerald-100 px-4 py-2 font-medium text-emerald-800 transition hover:bg-emerald-200"
            >
              Cart
              {cart.length > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-xs font-bold text-white">
                  {cart.length}
                </span>
              )}
            </button>
        </header>

        <main className="mt-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleItems.map((item) => (
              <article key={item.id} className="overflow-hidden rounded-xl border border-slate-200 shadow-sm transition hover:shadow-md">
                <img
                  src={`https://source.unsplash.com/300x300/?${encodeURIComponent(`${item.category},${item.style},${item.color},fashion`)}&sig=${item.id}`}
                  alt={item.name}
                  className="h-48 w-full object-cover"
                />
                <div className="p-4 space-y-2">
                  <h3 className="line-clamp-1 font-semibold text-slate-800">{item.name}</h3>
                  <p className="text-sm text-slate-500">{item.color} | {item.style} | {item.category}</p>
                  <p className="font-bold text-emerald-700">Rs. {item.price}</p>
                  
                  <button
                    onClick={() => addToCart(item)}
                    className="w-full mt-2 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
          {visibleItems.length === 0 && (
            <div className="py-12 text-center text-slate-500">No items available in this shop right now.</div>
          )}
        </main>
      </div>
    </div>
  );
}

export default ShopPage;
