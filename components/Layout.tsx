
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar: React.FC = () => {
  const { totalItems } = useCart();
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) {
    return (
      <header className="sticky top-0 z-50 w-full bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 shadow-sm px-4 py-3">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
             <div className="bg-primary/10 rounded-full p-2">
                <span className="material-symbols-outlined text-primary">spa</span>
             </div>
             <div className="flex flex-col">
                <h1 className="text-slate-900 dark:text-white text-base font-bold leading-none">Hygiene-Hub</h1>
                <p className="text-slate-500 dark:text-slate-400 text-xs font-normal mt-0.5">Admin Panel</p>
             </div>
          </Link>
          <div className="flex items-center gap-4">
             <Link to="/admin" className="text-sm font-medium hover:text-primary">Dashboard</Link>
             <Link to="/admin/add-product" className="px-3 py-1.5 bg-primary text-white text-xs font-bold rounded-lg hover:bg-blue-600 transition-colors">Add Product</Link>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-all">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-10 py-3 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
              <span className="material-symbols-outlined filled">water_drop</span>
            </div>
            <h2 className="text-lg md:text-xl font-bold tracking-tight text-slate-900 dark:text-white">Hygiene-Hub</h2>
          </Link>
          <nav className="hidden lg:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">Home</Link>
            <Link to="/products" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">Shop</Link>
            <Link to="/admin" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">Admin</Link>
          </nav>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <div className="hidden md:flex relative group">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined text-[20px]">search</span>
            <input 
              type="text" 
              placeholder="Search products..." 
              className="pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-sm w-48 focus:w-64 focus:ring-2 focus:ring-primary transition-all duration-300"
            />
          </div>
          <Link to="/cart" className="relative p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined">shopping_cart</span>
            {totalItems > 0 && (
              <span className="absolute top-1 right-1 size-4 bg-primary text-[10px] font-bold text-white flex items-center justify-center rounded-full animate-bounce">
                {totalItems}
              </span>
            )}
          </Link>
          <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined">account_circle</span>
          </button>
        </div>
      </div>
    </header>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8 transition-colors">
      <div className="max-w-[1440px] mx-auto px-4 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 text-primary">
              <span className="material-symbols-outlined text-3xl">sanitizer</span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Hygiene-Hub</h2>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Premium hygiene essentials for your home. Experience luxury and sustainability combined in every product.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Shop</h4>
            <ul className="flex flex-col gap-3 text-sm text-slate-500 dark:text-slate-400">
              <li><Link to="/products" className="hover:text-primary transition-colors">Toilet Paper</Link></li>
              <li><Link to="/products" className="hover:text-primary transition-colors">Luxury Weaves</Link></li>
              <li><Link to="/products" className="hover:text-primary transition-colors">Sanitizers</Link></li>
              <li><Link to="/products" className="hover:text-primary transition-colors">Value Bundles</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Support</h4>
            <ul className="flex flex-col gap-3 text-sm text-slate-500 dark:text-slate-400">
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Track Order</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Newsletter</h4>
            <p className="text-sm text-slate-500 mb-4">Join our hub for tips and exclusive offers.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="flex-1 rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:ring-primary focus:border-primary transition-all"
              />
              <button className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors">Join</button>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-100 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">© 2024 Hygiene-Hub Inc. All rights reserved.</p>
          <div className="flex gap-6 text-slate-400">
            <span className="material-symbols-outlined text-[20px] cursor-pointer hover:text-primary transition-colors">payments</span>
            <span className="material-symbols-outlined text-[20px] cursor-pointer hover:text-primary transition-colors">credit_card</span>
            <span className="material-symbols-outlined text-[20px] cursor-pointer hover:text-primary transition-colors">account_balance_wallet</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};
