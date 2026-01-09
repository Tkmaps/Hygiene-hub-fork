
import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES, PRODUCTS } from '../constants';
import { ProductCard } from '../components/ProductCard';

export const Home: React.FC = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="px-4 py-8 md:px-10 lg:px-40">
        <div className="max-w-[1200px] mx-auto">
          <div 
            className="flex min-h-[450px] md:min-h-[550px] flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-2xl items-start justify-center px-8 py-10 md:px-16 md:py-20 relative overflow-hidden group shadow-2xl transition-transform duration-700 hover:scale-[1.01]" 
            style={{
              backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCxGecxtlYGapzUMhIPLGcjJi3aLSADm-2CVbh1LNMGJkOIvCuY5-N_hVCef5t5HWlqT1WCGsG9sCkOH3tAdZclNH7Lj_yNnW4ieESSuKyX_Yu4NTDwVUNYX0Twn5gbdjRWyQZ_5z02SGo-Us65qvFr5PZ8R9uGz3qtzCbGPaWQy5eGHlNUTbrqrxuRJ9_7tChp7ZiTo0hOkxy9s-cn8pkprBWYJmCOTRacYNmcN5P87-BRt6iUNVYJzsDibWYUov4eziZ5jhR0MGo")'
            }}
          >
            <div className="flex flex-col gap-6 text-left max-w-2xl z-10 animate-fade-in-up">
              <h1 className="text-white text-5xl md:text-7xl font-black leading-tight tracking-tight drop-shadow-xl">
                Premium Comfort for Your Home
              </h1>
              <p className="text-white/90 text-lg md:text-xl font-medium leading-relaxed drop-shadow-lg">
                Experience ultimate softness with our new range of luxury weaves and eco-friendly toilet paper. Pure hygiene, delivered to your door.
              </p>
              <Link to="/products" className="w-fit flex items-center justify-center rounded-xl h-14 px-8 bg-primary hover:bg-blue-600 transition-all text-white text-lg font-bold shadow-xl shadow-blue-500/20 active:scale-95">
                Shop New Arrivals
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800 py-12 px-4">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-10">
          <div className="flex items-center gap-5 p-6 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-3xl">local_shipping</span>
            </div>
            <div>
              <h3 className="font-bold text-lg">Fast Delivery</h3>
              <p className="text-sm text-slate-500">Free shipping on orders over $50</p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-6 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-3xl">verified_user</span>
            </div>
            <div>
              <h3 className="font-bold text-lg">Hygiene Certified</h3>
              <p className="text-sm text-slate-500">Tested for safety and quality</p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-6 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-3xl">eco</span>
            </div>
            <div>
              <h3 className="font-bold text-lg">Eco-Friendly</h3>
              <p className="text-sm text-slate-500">Sustainable materials used</p>
            </div>
          </div>
        </div>
      </section>

      {/* Browse Categories */}
      <section className="max-w-[1200px] mx-auto px-4 py-16 md:px-10">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-black tracking-tight">Browse Categories</h2>
          <Link to="/products" className="text-primary font-bold hover:underline flex items-center gap-1">
            View all <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {CATEGORIES.map(cat => (
            <Link key={cat.id} to="/products" className="group flex flex-col items-center gap-4 text-center">
              <div className="w-full aspect-square rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl group-hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
                <div 
                  className="w-full h-full bg-center bg-cover transform group-hover:scale-110 transition-transform duration-700"
                  style={{ backgroundImage: `url(${cat.image})` }}
                />
              </div>
              <div>
                <p className="text-lg font-bold group-hover:text-primary transition-colors">{cat.name}</p>
                <p className="text-slate-500 text-sm font-medium">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Products */}
      <section className="max-w-[1200px] mx-auto px-4 py-16 md:px-10">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-black tracking-tight">Popular Products</h2>
          <Link to="/products" className="text-primary font-bold hover:underline">Explore all</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-primary/5 dark:bg-slate-900/50 py-20 px-4">
        <div className="max-w-[600px] mx-auto text-center flex flex-col gap-8">
          <div className="flex justify-center text-primary animate-bounce">
            <span className="material-symbols-outlined !text-[56px]">mail</span>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-4xl font-black tracking-tight">Join the Hub</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg">
              Subscribe to our newsletter for hygiene tips and get <span className="text-primary font-bold">10% off</span> your first order.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row w-full gap-3">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 rounded-xl border-none bg-white dark:bg-slate-800 px-6 py-4 text-lg shadow-sm focus:ring-2 focus:ring-primary transition-all"
            />
            <button className="rounded-xl bg-primary px-10 py-4 font-bold text-white hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/20 active:scale-95 whitespace-nowrap">
              Subscribe Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
