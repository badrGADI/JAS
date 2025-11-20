import React, { useState } from 'react';
import { PRODUCTS, CATEGORIES } from '../constants';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import { Filter, ChevronDown, SlidersHorizontal } from 'lucide-react';

interface ShopProps {
  onAddToCart: (product: Product) => void;
}

const Shop: React.FC<ShopProps> = ({ onAddToCart }) => {
  const [priceRange, setPriceRange] = useState<number>(2000);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filter Logic
  const filteredProducts = PRODUCTS.filter(p => {
    const matchPrice = p.price <= priceRange;
    const matchCategory = selectedCategory === 'all' ? true : true; // Simplified for demo
    return matchPrice && matchCategory;
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col gap-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end pb-6 border-b border-gray-200">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">Notre Boutique</h1>
            <p className="text-slate-500">Découvrez nos meilleurs produits sélectionnés pour vous.</p>
          </div>
          
          <button 
            className="lg:hidden flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-lg text-slate-700 font-medium shadow-sm"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
          >
            <SlidersHorizontal size={18} /> Filtres
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 relative">
          
          {/* Sidebar Filters */}
          <aside className={`lg:w-64 flex-shrink-0 space-y-8 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
            
            {/* Categories Filter */}
            <div className="space-y-4">
              <h3 className="font-bold text-slate-900">Catégories</h3>
              <div className="space-y-1">
                <button 
                   onClick={() => setSelectedCategory('all')}
                   className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${selectedCategory === 'all' ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  Tout Voir
                </button>
                {CATEGORIES.map(cat => (
                  <button 
                     key={cat.id}
                     onClick={() => setSelectedCategory(cat.id)}
                     className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-between group ${selectedCategory === cat.id ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-100'}`}
                  >
                    {cat.name}
                    {selectedCategory === cat.id && <ChevronDown size={14} className="-rotate-90" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="space-y-4">
              <h3 className="font-bold text-slate-900">Prix Max</h3>
              <div className="px-1">
                <input 
                  type="range" 
                  min="0" 
                  max="3000" 
                  step="50"
                  value={priceRange} 
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-xs font-medium text-slate-500 mt-3">
                  <span>0 DH</span>
                  <span className="text-primary">{priceRange} DH</span>
                </div>
              </div>
            </div>

            {/* Extra Filter Example */}
            <div className="space-y-4 pt-4 border-t border-gray-100">
               <h3 className="font-bold text-slate-900">Disponibilité</h3>
               <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                 <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                 En stock uniquement
               </label>
               <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                 <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                 Promotions
               </label>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Toolbar */}
            <div className="flex justify-between items-center mb-6">
               <span className="text-sm text-slate-500">
                 <span className="font-bold text-slate-900">{filteredProducts.length}</span> résultats trouvés
               </span>
               <div className="flex items-center gap-3">
                 <span className="text-sm text-slate-500 hidden sm:inline">Trier par:</span>
                 <select className="text-sm bg-white border border-gray-200 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-primary/20 text-slate-700 font-medium">
                   <option value="latest">Nouveauté</option>
                   <option value="price-low">Prix croissant</option>
                   <option value="price-high">Prix décroissant</option>
                 </select>
               </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
              ))}
            </div>

            {/* Load More */}
            {filteredProducts.length > 0 && (
               <div className="mt-16 text-center">
                <button className="bg-white border border-gray-300 hover:border-primary hover:text-primary text-slate-700 font-semibold py-3 px-10 rounded-full transition-all">
                  Charger plus de produits
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Shop;