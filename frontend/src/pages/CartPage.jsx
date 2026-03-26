import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function CartPage() {
  const navigate = useNavigate();
  const { cart, removeFromCart, clearCart } = useCart();

  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
        <header className="flex items-center justify-between border-b border-slate-200 pb-4">
           <div>
             <button onClick={() => navigate("/home")} className="mb-2 text-sm text-slate-500 hover:text-slate-800 flex items-center gap-1">
               &larr; Back to Mall
             </button>
             <h1 className="text-2xl font-bold text-slate-800">Your Cart</h1>
           </div>
           
           {cart.length > 0 && (
             <button
               onClick={clearCart}
               className="text-sm font-medium text-rose-600 hover:text-rose-700"
             >
               Clear Cart
             </button>
           )}
        </header>

        <main className="mt-8">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-500 mb-4">Your cart is empty.</p>
              <button
                onClick={() => navigate("/home")}
                className="rounded-lg bg-slate-900 px-6 py-2 text-white transition hover:bg-black"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-4">
                    <img 
                      src={`https://source.unsplash.com/100x100/?${encodeURIComponent(`${item.category},${item.style},${item.color},fashion`)}&sig=${item.id}`} 
                      alt="" 
                      className="w-16 h-16 rounded-md object-cover" 
                    />
                    <div>
                      <h3 className="font-semibold text-slate-800">{item.name}</h3>
                      <p className="text-sm text-slate-500">{item.style} | {item.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <p className="font-bold text-slate-800">Rs. {item.price}</p>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-rose-500 hover:text-rose-700 font-medium text-sm"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}

              <div className="pt-4 flex justify-between items-center text-lg font-bold">
                <span>Total:</span>
                <span>Rs. {total}</span>
              </div>

              <div className="pt-6">
                <button className="w-full rounded-xl bg-emerald-600 py-3 text-lg font-bold text-white transition hover:bg-emerald-700">
                  Checkout
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default CartPage;
