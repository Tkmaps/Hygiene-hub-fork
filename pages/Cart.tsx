
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../constants';
import { ProductCard } from '../components/ProductCard';

export const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, subtotal, totalItems } = useCart();
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  if (cart.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 py-20 text-center animate-fade-in">
        <div className="size-32 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-8">
          <span className="material-symbols-outlined !text-6xl text-slate-300">shopping_cart_off</span>
        </div>
        <h2 className="text-3xl font-black mb-4">Your cart is empty</h2>
        <p className="text-slate-500 text-lg mb-10 max-w-md mx-auto">Looks like you haven't added anything to your hub yet. Start shopping our premium essentials.</p>
        <Link to="/products" className="inline-flex items-center justify-center rounded-xl h-14 px-10 bg-primary text-white font-bold hover:bg-blue-600 transition-all shadow-xl shadow-blue-500/20 active:scale-95">
          Go Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-10 py-10 animate-fade-in">
      <h1 className="text-4xl font-black tracking-tight mb-10 flex items-center gap-4">
        Your Cart <span className="text-xl font-medium text-slate-400">({totalItems} items)</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-8 space-y-6">
          {cart.map(item => (
            <div key={item.id} className="group flex flex-col sm:flex-row gap-6 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-all">
              <Link to={`/products/${item.id}`} className="shrink-0 size-32 rounded-xl bg-slate-50 dark:bg-slate-800 overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform" />
              </Link>
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{item.name}</h3>
                    <p className="text-sm text-slate-500 mb-2">{item.category}</p>
                    <div className="flex items-center gap-2 text-green-600 dark:text-green-400 text-xs font-bold uppercase tracking-wider">
                      <span className="material-symbols-outlined text-sm">check_circle</span>
                      In Stock
                    </div>
                  </div>
                  <p className="text-xl font-black text-slate-900 dark:text-white">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <div className="flex items-center justify-between mt-6">
                  <div className="flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 h-10 w-32">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-10 h-full flex items-center justify-center text-slate-400 hover:text-primary"
                    >
                      <span className="material-symbols-outlined text-sm">remove</span>
                    </button>
                    <span className="flex-1 text-center font-bold text-sm">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-10 h-full flex items-center justify-center text-slate-400 hover:text-primary"
                    >
                      <span className="material-symbols-outlined text-sm">add</span>
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="flex items-center gap-2 text-sm font-bold text-red-500 hover:text-red-600 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-8">
            <h2 className="text-2xl font-black tracking-tight">Order Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between text-slate-600 dark:text-slate-400 font-medium">
                <span>Subtotal</span>
                <span className="text-slate-900 dark:text-white">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400 font-medium">
                <span>Shipping</span>
                <span className="text-green-600 font-bold uppercase tracking-widest text-xs">Free</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400 font-medium">
                <span>Tax estimate</span>
                <span className="text-slate-900 dark:text-white">${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-100 dark:border-slate-800">
              <div className="flex justify-between items-end mb-8">
                <span className="text-lg font-bold">Total</span>
                <div className="text-right">
                  <span className="text-3xl font-black text-primary block">${total.toFixed(2)}</span>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mt-1">Inclusive of all taxes</p>
                </div>
              </div>
              <Link 
                to="/checkout" 
                className="w-full flex items-center justify-center rounded-xl h-16 bg-primary text-white font-bold text-lg hover:bg-blue-600 transition-all shadow-xl shadow-blue-500/20 active:scale-95"
              >
                Proceed to Checkout
              </Link>
              <div className="mt-8 flex flex-col items-center gap-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
                  <span className="material-symbols-outlined text-[18px]">lock</span>
                  Secure 256-bit SSL Transaction
                </div>
                <div className="flex gap-4 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all">
                   <div className="h-6 w-10 bg-slate-200 dark:bg-slate-700 rounded" />
                   <div className="h-6 w-10 bg-slate-200 dark:bg-slate-700 rounded" />
                   <div className="h-6 w-10 bg-slate-200 dark:bg-slate-700 rounded" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cross Sell */}
      <section className="mt-24 border-t border-slate-100 dark:border-slate-800 pt-20">
        <h2 className="text-3xl font-black mb-10">You might also like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.slice(0, 4).map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
};
