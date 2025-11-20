import React from 'react';
import { Product } from '../types';
import { ShoppingBag, Heart, Plus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group relative bg-white rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-500 flex flex-col overflow-hidden">
      
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
        <img 
          src={product.image} 
          alt={product.title} 
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-slate-900 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md">
              Nouveau
            </span>
          )}
          {product.oldPrice && (
            <span className="bg-secondary text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md">
              Sale
            </span>
          )}
        </div>

        {/* Quick Action Button (visible on hover desktop, always mobile) */}
        <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-50 hover:text-red-500 transform translate-x-2 group-hover:translate-x-0">
          <Heart size={18} />
        </button>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="text-xs font-medium text-primary mb-1.5 uppercase tracking-wide">
          {product.category}
        </div>
        
        <h3 className="font-semibold text-slate-800 leading-snug mb-2 group-hover:text-primary transition-colors line-clamp-2" title={product.title}>
          {product.title}
        </h3>
        
        <div className="mt-auto flex items-end justify-between gap-4">
          <div className="flex flex-col">
             {product.oldPrice && (
              <span className="text-xs text-slate-400 line-through mb-0.5">
                {product.oldPrice} DH
              </span>
            )}
            <span className="text-lg font-bold text-slate-900">
              {product.price} <span className="text-xs font-medium text-slate-500">DH</span>
            </span>
          </div>

          <button 
            onClick={() => onAddToCart(product)}
            className="bg-slate-900 hover:bg-primary text-white p-2.5 rounded-xl transition-colors shadow-sm active:scale-95"
            aria-label="Add to cart"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;