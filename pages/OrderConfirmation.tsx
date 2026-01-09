
import React from 'react';
import { Link } from 'react-router-dom';

export const OrderConfirmation: React.FC = () => {
  return (
    <div className="max-w-[1440px] mx-auto px-4 py-20 text-center animate-fade-in">
      <div className="size-32 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
        <span className="material-symbols-outlined !text-6xl text-green-600 dark:text-green-400">check_circle</span>
      </div>
      <h1 className="text-5xl font-black tracking-tight mb-4">Thanks for your order!</h1>
      <p className="text-slate-500 text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
        Your order <span className="text-primary font-bold">#HH-89201</span> has been successfully placed. We've sent a confirmation email with all the details to your inbox.
      </p>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-left mb-16">
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">local_shipping</span>
            Shipping Information
          </h3>
          <p className="font-bold text-slate-900 dark:text-white leading-loose">
            Sarah Jenkins<br />
            123 Clean Street, Apt 4B<br />
            New York, NY 10012<br />
            <span className="text-sm font-medium text-slate-500 mt-2 block italic">Delivery estimated: Thursday, Oct 24</span>
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">payments</span>
            Payment Summary
          </h3>
          <div className="space-y-3 font-medium">
             <div className="flex justify-between text-slate-500">
               <span>Payment Method</span>
               <span className="text-slate-900 dark:text-white">Visa ending in 4242</span>
             </div>
             <div className="flex justify-between text-slate-500">
               <span>Subtotal</span>
               <span className="text-slate-900 dark:text-white">$148.00</span>
             </div>
             <div className="flex justify-between text-slate-500">
               <span>Shipping</span>
               <span className="text-green-600 font-bold">FREE</span>
             </div>
             <div className="flex justify-between text-xl font-black text-slate-900 dark:text-white pt-4 border-t border-slate-100 dark:border-slate-800">
               <span>Total</span>
               <span className="text-primary">$165.40</span>
             </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link to="/" className="inline-flex items-center justify-center rounded-xl h-14 px-10 bg-primary text-white font-bold hover:bg-blue-600 transition-all shadow-xl shadow-blue-500/20 active:scale-95">
          Continue Shopping
        </Link>
        <button className="inline-flex items-center justify-center rounded-xl h-14 px-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all active:scale-95">
          View Order History
        </button>
      </div>
    </div>
  );
};
