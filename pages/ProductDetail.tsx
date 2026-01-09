
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  const [quantity, setQuantity] = useState(1);
  const [purchaseType, setPurchaseType] = useState<'one-time' | 'subscribe'>('one-time');
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-10 py-10 animate-fade-in">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm mb-10 text-slate-500">
        <Link to="/" className="hover:text-primary">Home</Link>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <Link to="/products" className="hover:text-primary">Products</Link>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="font-bold text-slate-900 dark:text-white">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
        {/* Gallery */}
        <div className="lg:col-span-7 space-y-6">
          <div className="aspect-square w-full rounded-2xl overflow-hidden bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 shadow-sm relative group">
            <img src={product.image} alt={product.name} className="w-full h-full object-contain p-10 group-hover:scale-105 transition-transform duration-700" />
            <span className="absolute top-4 left-4 bg-green-100 text-green-700 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-widest">In Stock</span>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {[1, 2, 3, 4].map(i => (
              <button key={i} className="shrink-0 w-24 h-24 rounded-xl overflow-hidden border-2 border-slate-200 dark:border-slate-800 hover:border-primary transition-all">
                <img src={`https://picsum.photos/400/400?random=${i + 10}`} alt="Thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-8 mb-8">
            <h1 className="text-3xl md:text-4xl font-black leading-tight mb-4">{product.name}</h1>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-0.5 text-yellow-400">
                {[1, 2, 3, 4, 5].map(i => (
                  <span key={i} className="material-symbols-outlined filled text-[20px]">star</span>
                ))}
              </div>
              <span className="text-sm font-bold text-primary">{product.reviews} Reviews</span>
            </div>
            <div className="flex items-baseline gap-4 mb-6">
              <span className="text-5xl font-black text-primary">${product.price}</span>
              {product.oldPrice && (
                <span className="text-xl text-slate-400 line-through">${product.oldPrice}</span>
              )}
            </div>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
              {product.description || "Premium quality essentials designed for your family's hygiene and comfort. Sustainability meets luxury in every pack."}
            </p>
          </div>

          <div className="space-y-4 mb-10">
            <button 
              onClick={() => setPurchaseType('one-time')}
              className={`w-full p-5 rounded-2xl border-2 transition-all flex items-center justify-between group ${purchaseType === 'one-time' ? 'border-primary bg-primary/5' : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800'}`}
            >
              <div className="flex items-center gap-4">
                <div className={`size-5 rounded-full border-2 flex items-center justify-center ${purchaseType === 'one-time' ? 'border-primary' : 'border-slate-300'}`}>
                  {purchaseType === 'one-time' && <div className="size-2.5 rounded-full bg-primary" />}
                </div>
                <span className="font-bold">One-time purchase</span>
              </div>
              <span className="font-black text-lg">${product.price}</span>
            </button>
            <button 
              onClick={() => setPurchaseType('subscribe')}
              className={`w-full p-5 rounded-2xl border-2 transition-all flex items-center justify-between group ${purchaseType === 'subscribe' ? 'border-primary bg-primary/5' : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800'}`}
            >
              <div className="flex items-center gap-4 text-left">
                <div className={`size-5 rounded-full border-2 flex items-center justify-center ${purchaseType === 'subscribe' ? 'border-primary' : 'border-slate-300'}`}>
                  {purchaseType === 'subscribe' && <div className="size-2.5 rounded-full bg-primary" />}
                </div>
                <div>
                  <span className={`font-bold block ${purchaseType === 'subscribe' ? 'text-primary' : ''}`}>Subscribe & Save</span>
                  <span className="text-xs text-slate-500">Auto-delivered every 4 weeks</span>
                </div>
              </div>
              <div className="text-right">
                <span className="font-black text-lg block">${(product.price * 0.9).toFixed(2)}</span>
                <span className="text-xs font-bold text-green-500">SAVE 10%</span>
              </div>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 h-14 w-full sm:w-36">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-full flex items-center justify-center text-slate-400 hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined">remove</span>
              </button>
              <input 
                type="number" 
                value={quantity}
                onChange={e => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="flex-1 w-full text-center border-none bg-transparent font-bold text-lg focus:ring-0"
              />
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-full flex items-center justify-center text-slate-400 hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined">add</span>
              </button>
            </div>
            <button 
              onClick={handleAddToCart}
              className="flex-1 h-14 bg-primary hover:bg-blue-600 text-white font-bold rounded-xl flex items-center justify-center gap-3 shadow-xl shadow-blue-500/20 active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined filled">shopping_cart</span>
              Add to Cart
            </button>
          </div>

          <div className="grid grid-cols-4 gap-4 mt-12 py-8 border-t border-slate-100 dark:border-slate-800">
            {[
              { icon: 'recycling', label: '100% Recycled' },
              { icon: 'water_drop', label: 'Septic Safe' },
              { icon: 'local_shipping', label: 'Fast Shipping' },
              { icon: 'verified_user', label: 'Secure Pay' }
            ].map(item => (
              <div key={item.label} className="flex flex-col items-center gap-2 text-center">
                <div className="size-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                  <span className="material-symbols-outlined">{item.icon}</span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommended Section */}
      <section className="pt-20 border-t border-slate-100 dark:border-slate-800">
        <h2 className="text-3xl font-black mb-10">You Might Also Need</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.filter(p => p.id !== product.id).slice(0, 4).map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
};
