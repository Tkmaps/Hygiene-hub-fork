
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  horizontal?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, horizontal }) => {
  const { addToCart } = useCart();

  if (horizontal) {
    return (
      <div className="flex gap-4 p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 hover:shadow-lg transition-all group">
        <Link to={`/products/${product.id}`} className="shrink-0 w-24 h-24 overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-700">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        </Link>
        <div className="flex flex-col justify-between py-1">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">{product.name}</h3>
            <p className="text-xs text-slate-500 mt-1">{product.category}</p>
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-sm font-black text-primary">${product.price}</span>
            <button 
              onClick={() => addToCart(product)}
              className="p-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group flex flex-col rounded-xl bg-white dark:bg-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-700 overflow-hidden relative">
      {product.badge && (
        <span className={`absolute top-3 left-3 z-10 ${product.badgeColor || 'bg-primary'} text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider`}>
          {product.badge}
        </span>
      )}
      <Link to={`/products/${product.id}`} className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-700">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out" />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center gap-1 mb-2">
          <span className="material-symbols-outlined text-yellow-400 text-[16px] filled">star</span>
          <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{product.rating} ({product.reviews})</span>
        </div>
        <Link to={`/products/${product.id}`} className="hover:text-primary transition-colors">
          <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug mb-1 line-clamp-2">{product.name}</h3>
        </Link>
        <p className="text-xs text-slate-500 mb-4 line-clamp-1">{product.specs?.join(', ')}</p>
        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-lg font-black text-slate-900 dark:text-white">${product.price}</span>
            {product.oldPrice && (
              <span className="text-xs text-slate-400 line-through">${product.oldPrice}</span>
            )}
          </div>
          <button 
            onClick={() => addToCart(product)}
            className="size-10 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-white flex items-center justify-center transition-all transform active:scale-90"
          >
            <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};
