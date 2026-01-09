
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export const Checkout: React.FC = () => {
  const { cart, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: ''
  });

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate payment logic
    clearCart();
    navigate('/confirmation');
  };

  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-10 py-10 animate-fade-in">
      <div className="lg:grid lg:grid-cols-12 lg:gap-x-16">
        {/* Form Area */}
        <div className="lg:col-span-7">
          <h1 className="text-4xl font-black tracking-tight mb-12">Checkout</h1>
          
          <form onSubmit={handlePay} className="space-y-12">
            <section className="space-y-8">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-2xl font-black">Shipping Information</h2>
                <span className="material-symbols-outlined text-slate-300">local_shipping</span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Email address</label>
                  <input 
                    required 
                    type="email" 
                    className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 py-4 px-6 focus:ring-primary transition-all"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">First name</label>
                  <input 
                    required 
                    type="text" 
                    className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 py-4 px-6 focus:ring-primary transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Last name</label>
                  <input 
                    required 
                    type="text" 
                    className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 py-4 px-6 focus:ring-primary transition-all"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Address</label>
                  <input 
                    required 
                    type="text" 
                    className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 py-4 px-6 focus:ring-primary transition-all"
                    placeholder="Street name and number"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">City</label>
                  <input 
                    required 
                    type="text" 
                    className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 py-4 px-6 focus:ring-primary transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Postal code</label>
                  <input 
                    required 
                    type="text" 
                    className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 py-4 px-6 focus:ring-primary transition-all"
                  />
                </div>
              </div>
            </section>

            <section className="space-y-8">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-2xl font-black">Payment Method</h2>
                <div className="flex gap-2 text-slate-300">
                  <span className="material-symbols-outlined">credit_card</span>
                  <span className="material-symbols-outlined">lock</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-6 rounded-2xl border-2 border-primary bg-primary/5 flex flex-col gap-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="size-5 rounded-full border-2 border-primary flex items-center justify-center">
                        <div className="size-2.5 rounded-full bg-primary" />
                      </div>
                      <span className="font-bold">Credit Card</span>
                    </div>
                    <div className="flex gap-2">
                      <div className="h-6 w-9 bg-slate-200 rounded" />
                      <div className="h-6 w-9 bg-slate-200 rounded" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Card number</label>
                      <input type="text" className="w-full rounded-lg border-slate-200 dark:bg-slate-800 py-3 px-4 focus:ring-primary" placeholder="0000 0000 0000 0000" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Expiry Date</label>
                        <input type="text" className="w-full rounded-lg border-slate-200 dark:bg-slate-800 py-3 px-4 focus:ring-primary" placeholder="MM / YY" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">CVC</label>
                        <input type="text" className="w-full rounded-lg border-slate-200 dark:bg-slate-800 py-3 px-4 focus:ring-primary" placeholder="CVC" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-6 rounded-2xl border-2 border-slate-100 dark:border-slate-800 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-all cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="size-5 rounded-full border-2 border-slate-300" />
                    <span className="font-bold">PayPal</span>
                  </div>
                  <span className="text-[10px] font-black tracking-widest text-slate-400">PAYPAL</span>
                </div>
              </div>
            </section>

            <button type="submit" className="w-full hidden lg:flex items-center justify-center rounded-xl h-20 bg-primary text-white font-black text-2xl hover:bg-blue-600 transition-all shadow-2xl shadow-blue-500/30 active:scale-[0.98]">
               Pay Now ${total.toFixed(2)}
            </button>
          </form>
        </div>

        {/* Sidebar Summary */}
        <div className="mt-16 lg:mt-0 lg:col-span-5">
          <div className="sticky top-24 bg-white dark:bg-[#1a2632] rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-100 dark:border-slate-700/50">
               <h2 className="text-2xl font-black mb-8">Review Order</h2>
               <div className="space-y-6">
                 {cart.map(item => (
                   <div key={item.id} className="flex gap-4">
                     <div className="relative size-20 shrink-0 bg-slate-50 dark:bg-slate-800 rounded-lg overflow-hidden border border-slate-100 dark:border-slate-700">
                       <img src={item.image} alt={item.name} className="w-full h-full object-contain p-2" />
                       <span className="absolute top-0 right-0 size-5 bg-primary text-[10px] font-bold text-white flex items-center justify-center rounded-bl-lg">
                         {item.quantity}
                       </span>
                     </div>
                     <div className="flex-1 flex flex-col justify-center">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">{item.name}</h4>
                        <p className="text-xs text-slate-500">{item.category}</p>
                        <p className="text-sm font-black mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                     </div>
                   </div>
                 ))}
               </div>
            </div>

            <div className="p-8 space-y-4">
              <div className="flex justify-between text-sm font-medium text-slate-500">
                <span>Subtotal</span>
                <span className="text-slate-900 dark:text-white">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm font-medium text-slate-500">
                <span>Shipping</span>
                <span className="text-green-600 font-bold uppercase tracking-widest text-[10px]">Free</span>
              </div>
              <div className="flex justify-between text-sm font-medium text-slate-500">
                <span>Tax</span>
                <span className="text-slate-900 dark:text-white">${tax.toFixed(2)}</span>
              </div>
              <div className="pt-6 border-t border-slate-100 dark:border-slate-700/50 flex justify-between items-baseline">
                <span className="text-xl font-bold">Total</span>
                <div className="text-right">
                  <span className="text-3xl font-black text-primary">${total.toFixed(2)}</span>
                  <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Order Summary</p>
                </div>
              </div>
            </div>
            
            <div className="p-8 bg-slate-50 dark:bg-slate-800/50">
               <button 
                onClick={(e) => handlePay(e as any)}
                className="lg:hidden w-full flex items-center justify-center rounded-xl h-16 bg-primary text-white font-black text-xl hover:bg-blue-600 transition-all shadow-xl shadow-blue-500/20 mb-4"
               >
                 Pay Now ${total.toFixed(2)}
               </button>
               <div className="flex justify-center gap-4 text-slate-300 opacity-60">
                 <span className="material-symbols-outlined text-2xl">verified_user</span>
                 <span className="material-symbols-outlined text-2xl">lock</span>
                 <span className="material-symbols-outlined text-2xl">credit_score</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
