import { useNavigate } from "react-router-dom";
import { SHOPS } from "../data/mockData";
import { useCart } from "../context/CartContext";

function HomePage({ user }) {
  const navigate = useNavigate();
  const { cart } = useCart();

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-5xl rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">StyleSense SL Mall</h1>
            <p className="text-sm text-slate-500">Pick a shop to explore products</p>
          </div>

          <nav className="flex items-center gap-3">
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
            <button
              onClick={() => navigate("/quiz")}
              className="rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-700 transition hover:bg-slate-100"
            >
              Take Quiz
            </button>
            <button
              onClick={() => navigate("/profile")}
              className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white transition hover:bg-black"
            >
              Profile
            </button>
          </nav>
        </header>

        <main className="mt-8">
          <h2 className="mb-4 text-xl font-bold text-slate-900">Featured Shops</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SHOPS.map((shop) => (
              <div
                key={shop.id}
                onClick={() => navigate(`/shop/${shop.id}`)}
                className="group cursor-pointer overflow-hidden rounded-xl border border-slate-200 shadow-sm transition hover:shadow-md bg-white"
              >
                <div className="h-48 w-full bg-slate-100 overflow-hidden relative">
                  <img
                    src={shop.imageUrl}
                    alt={shop.name}
                    className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=800";
                    }}
                  />
                </div>
                <div className="p-4 border-t border-slate-100">
                  <h3 className="text-lg font-bold text-slate-800">{shop.name}</h3>
                  <p className="mt-1 text-sm text-slate-500 line-clamp-2">{shop.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default HomePage;
