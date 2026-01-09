
import React from 'react';

export const AdminAddProduct: React.FC = () => {
  return (
    <div className="p-4 md:p-10 space-y-10 animate-fade-in max-w-6xl mx-auto">
      <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
        <span>Dashboard</span>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span>Products</span>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="font-bold text-slate-900 dark:text-white">Add New Product</span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-2">Add New Product</h1>
          <p className="text-slate-500 text-lg">Create a new item for your hygiene catalog.</p>
        </div>
        <div className="flex gap-4">
          <button className="h-12 px-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-all shadow-sm">
            Save Draft
          </button>
          <button className="h-12 px-6 bg-primary text-white rounded-xl font-bold flex items-center gap-2 hover:bg-blue-600 transition-all shadow-xl shadow-blue-500/20 active:scale-95">
            <span className="material-symbols-outlined text-lg">check</span>
            Publish Product
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-8">
            <h3 className="text-xl font-bold">General Information</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Product Name</label>
                <input 
                  type="text" 
                  className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 p-4 focus:ring-primary" 
                  placeholder="e.g. Premium Bamboo Toilet Paper (12 Pack)"
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Description</label>
                <textarea 
                  className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 p-4 focus:ring-primary h-48" 
                  placeholder="Write a detailed description..."
                />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <h3 className="text-xl font-bold mb-8">Product Images</h3>
            <div className="border-4 border-dashed border-slate-100 dark:border-slate-800 rounded-3xl p-16 flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all group">
              <div className="size-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                 <span className="material-symbols-outlined !text-4xl">cloud_upload</span>
              </div>
              <p className="text-xl font-bold mb-2">Click to upload or drag and drop</p>
              <p className="text-slate-500">Supports SVG, PNG, JPG or GIF (max. 20MB)</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-8">
            <h3 className="text-xl font-bold">Pricing & Inventory</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Base Price</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                  <input type="number" className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 pl-8 p-4 focus:ring-primary" placeholder="0.00" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Discount Price</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                  <input type="number" className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 pl-8 p-4 focus:ring-primary" placeholder="0.00" />
                </div>
              </div>
              <hr className="border-slate-100 dark:border-slate-800" />
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">SKU Number</label>
                <input type="text" className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 p-4 focus:ring-primary" placeholder="HGN-001-TP" />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Stock Quantity</label>
                <input type="number" className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 p-4 focus:ring-primary" placeholder="100" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-8">
             <h3 className="text-xl font-bold">Organization</h3>
             <div className="space-y-6">
                <div>
                   <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Category</label>
                   <select className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 p-4 focus:ring-primary cursor-pointer">
                      <option>Select Category</option>
                      <option>Toilet Paper</option>
                      <option>Paper Towels</option>
                      <option>Sanitizers</option>
                      <option>Weaves</option>
                   </select>
                </div>
                <div>
                   <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Visibility</label>
                   <select className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 p-4 focus:ring-primary cursor-pointer">
                      <option>Public (Visible)</option>
                      <option>Hidden</option>
                      <option>Members Only</option>
                   </select>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
