
import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../constants';
import { ProductCard } from '../components/ProductCard';

const FILTERS = {
  Category: ['Toilet Paper', 'Paper Towels', 'Sanitizers', 'Weaves', 'Bundles'],
  Material: ['Recycled Paper', 'Bamboo', 'Virgin Pulp', 'Cotton'],
  'Ply Count': ['1-Ply', '2-Ply', '3-Ply (Premium)']
};

export const ProductListing: React.FC = () => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 200 });
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Best Selling');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(p.category);
      const matchesPrice = p.price >= priceRange.min && p.price <= priceRange.max;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesPrice && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'Price: Low to High') return a.price - b.price;
      if (sortBy === 'Price: High to Low') return b.price - a.price;
      return 0; // Default: Best Selling
    });
  }, [selectedCategories, priceRange, searchQuery, sortBy]);

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-10 py-10 animate-fade-in">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-72 space-y-10">
          <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-2xl font-black">Filters</h3>
            <button 
              onClick={() => { setSelectedCategories([]); setSearchQuery(''); setPriceRange({min: 0, max: 200}); }}
              className="text-xs font-bold text-primary hover:text-blue-600 uppercase tracking-widest"
            >
              Clear All
            </button>
          </div>

          <div className="space-y-8">
            {/* Search filter in sidebar mobile view */}
            <div className="lg:hidden">
               <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full rounded-lg border-slate-200 dark:bg-slate-800 text-sm"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>

            {Object.entries(FILTERS).map(([title, options]) => (
              <div key={title}>
                <h4 className="font-bold mb-4 uppercase text-xs tracking-widest text-slate-400">{title}</h4>
                <div className="space-y-3">
                  {options.map(opt => (
                    <label key={opt} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        className="rounded border-slate-300 text-primary focus:ring-primary/20 transition-all"
                        checked={selectedCategories.includes(opt)}
                        onChange={() => toggleCategory(opt)}
                      />
                      <span className="text-sm font-medium text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}

            <div>
              <h4 className="font-bold mb-4 uppercase text-xs tracking-widest text-slate-400">Price Range</h4>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex-1 relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">$</span>
                    <input 
                      type="number" 
                      className="w-full pl-6 pr-2 py-2 text-sm bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg"
                      value={priceRange.min}
                      onChange={e => setPriceRange(prev => ({ ...prev, min: Number(e.target.value) }))}
                    />
                  </div>
                  <span className="text-slate-400">-</span>
                  <div className="flex-1 relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">$</span>
                    <input 
                      type="number" 
                      className="w-full pl-6 pr-2 py-2 text-sm bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg"
                      value={priceRange.max}
                      onChange={e => setPriceRange(prev => ({ ...prev, max: Number(e.target.value) }))}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid Area */}
        <div className="flex-1">
          <div className="mb-10">
            <h1 className="text-4xl font-black tracking-tight mb-2">Shop All Products</h1>
            <p className="text-slate-500 text-lg">Premium essentials for a cleaner, more comfortable home.</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 mb-8 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
              Showing <span className="font-bold text-slate-900 dark:text-white">{filteredProducts.length}</span> results
            </p>
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-slate-500 whitespace-nowrap">Sort by:</span>
                <select 
                  className="text-sm bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 rounded-lg py-2 pl-3 pr-8 focus:ring-primary cursor-pointer"
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                >
                  <option>Best Selling</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest Arrivals</option>
                </select>
              </div>
              <div className="flex bg-slate-100 dark:bg-slate-900 rounded-lg p-1 gap-1">
                <button className="p-1.5 rounded-md bg-white dark:bg-slate-700 shadow-sm text-primary">
                  <span className="material-symbols-outlined text-[20px]">grid_view</span>
                </button>
                <button className="p-1.5 rounded-md text-slate-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[20px]">view_list</span>
                </button>
              </div>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="size-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-4xl text-slate-400">sentiment_dissatisfied</span>
              </div>
              <h3 className="text-xl font-bold mb-2">No products found</h3>
              <p className="text-slate-500">Try adjusting your filters or search terms.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
