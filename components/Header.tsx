import React, { useState, useEffect } from 'react';
import { Search, Heart, User, ShoppingBag, Menu, X, Sparkles, ChevronDown, LayoutGrid } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { CATEGORIES } from '../constants';

interface HeaderProps {
  cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ cartCount }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsCategoryOpen(false);
  }, [location]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/shop'); 
  };

  return (
    <>
      {/* Promo Bar */}
      <div className="bg-dark text-white text-center text-xs font-medium py-2 px-4 tracking-wide">
        🚀 Livraison offerte dès 500 DH d'achats | Retours gratuits sous 30 jours
      </div>

      {/* Main Header */}
      <header 
        className={`sticky top-0 z-50 transition-all duration-300 border-b ${
          isScrolled ? 'glass border-gray-200 shadow-sm py-3' : 'bg-white border-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6">
            
            {/* Logo & Mobile Toggle */}
            <div className="flex items-center gap-4">
              <button 
                className="lg:hidden text-slate-700 hover:text-primary transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              
              <Link to="/" className="flex items-center gap-2.5 group relative">
                <div className="bg-primary text-white p-2 rounded-xl shadow-lg shadow-primary/30 group-hover:rotate-12 transition-transform duration-300">
                   <Sparkles size={22} fill="currentColor" />
                </div>
                <div className="flex flex-col justify-center">
                  <span className="text-2xl font-extrabold text-slate-900 tracking-tighter leading-none">
                    J<span className="text-black">A</span>S<span className="text-primary">.</span>
                  </span>
                  <span className="absolute top-full left-0 mt-1 text-[0.6rem] font-bold text-slate-500 tracking-[0.2em] uppercase whitespace-nowrap opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto">
                    Jade Agnine Store
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8 font-medium text-sm text-slate-600 h-full">
              <Link to="/" className={`hover:text-primary transition-colors ${location.pathname === '/' ? 'text-primary font-semibold' : ''}`}>Accueil</Link>
              
              {/* Categories Dropdown */}
              <div className="relative group h-full flex items-center py-2">
                <button className="flex items-center gap-1.5 hover:text-primary transition-colors font-medium outline-none">
                  Catégories <ChevronDown size={14} className="mt-0.5 group-hover:rotate-180 transition-transform duration-300" />
                </button>
                
                {/* Dropdown Menu */}
                <div className="absolute top-full left-0 w-64 pt-4 opacity-0 translate-y-4 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 ease-out z-50">
                  <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-2 overflow-hidden ring-1 ring-black/5">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        to="/shop"
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 text-slate-600 hover:text-primary transition-all group/item"
                      >
                        <div className="text-slate-400 group-hover/item:text-primary group-hover/item:scale-110 transition-all duration-300 scale-75 origin-center">
                          {cat.icon}
                        </div>
                        <span className="text-sm font-medium">{cat.name}</span>
                      </Link>
                    ))}
                    <div className="h-px bg-gray-100 my-1 mx-2"></div>
                    <Link to="/shop" className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 text-primary font-semibold transition-all">
                        <LayoutGrid size={18} />
                        <span className="text-sm">Tout voir</span>
                    </Link>
                  </div>
                </div>
              </div>

              <Link to="/shop" className={`hover:text-primary transition-colors ${location.pathname === '/shop' ? 'text-primary font-semibold' : ''}`}>Boutique</Link>
              <Link to="/shop" className="hover:text-primary transition-colors">Promotions</Link>
            </nav>

            {/* Search Bar (Desktop) */}
            <div className="hidden md:flex flex-1 max-w-md mx-auto">
              <form onSubmit={handleSearch} className="relative w-full group">
                <input
                  type="text"
                  placeholder="Rechercher un produit..."
                  className="w-full bg-slate-100 border-none rounded-full py-2.5 pl-5 pr-12 text-sm focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-white rounded-full shadow-sm text-slate-400 group-hover:text-primary transition-colors">
                  <Search size={16} />
                </button>
              </form>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-5 text-slate-600">
              <button className="hidden sm:block hover:text-primary hover:scale-110 transition-all">
                <Search size={22} className="md:hidden" />
                <Heart size={22} className="hidden md:block" />
              </button>
              <button className="hidden sm:block hover:text-primary hover:scale-110 transition-all">
                <User size={22} />
              </button>
              <button className="relative hover:text-primary hover:scale-110 transition-all">
                <ShoppingBag size={22} />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-secondary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm ring-2 ring-white animate-fade-in">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white lg:hidden pt-24 px-6 animate-fade-in overflow-y-auto pb-10">
          <form onSubmit={handleSearch} className="mb-8 relative">
            <input
              type="text"
              placeholder="Rechercher..."
              className="w-full bg-slate-100 rounded-xl py-3 pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button className="absolute right-4 top-3.5 text-slate-400">
               <Search size={20} />
            </button>
          </form>
          
          <nav className="flex flex-col gap-1 text-lg font-medium text-slate-800">
            <Link to="/" className="py-3 border-b border-slate-50 flex justify-between items-center">
              Accueil
            </Link>
            
            {/* Mobile Categories Accordion */}
            <div className="py-3 border-b border-slate-50">
               <button 
                onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                className="flex items-center justify-between w-full text-left"
               >
                 Catégories
                 <ChevronDown size={18} className={`transition-transform ${isCategoryOpen ? 'rotate-180' : ''}`} />
               </button>
               
               <div className={`mt-2 pl-4 space-y-3 overflow-hidden transition-all duration-300 ${isCategoryOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  {CATEGORIES.map(cat => (
                    <Link to="/shop" key={cat.id} className="flex items-center gap-3 text-sm text-slate-600 py-1">
                       <div className="scale-75">{cat.icon}</div>
                       {cat.name}
                    </Link>
                  ))}
               </div>
            </div>

            <Link to="/shop" className="py-3 border-b border-slate-50">Boutique</Link>
            <Link to="/shop" className="py-3 border-b border-slate-50">Nouveautés</Link>
            <Link to="/shop" className="py-3 border-b border-slate-50 text-secondary">Promotions</Link>
          </nav>

          <div className="mt-8 pt-8 border-t border-slate-100 grid grid-cols-2 gap-4">
             <button className="flex flex-col items-center gap-2 p-4 bg-slate-50 rounded-2xl text-sm font-medium text-slate-600">
               <User size={24} />
               Compte
             </button>
             <button className="flex flex-col items-center gap-2 p-4 bg-slate-50 rounded-2xl text-sm font-medium text-slate-600">
               <Heart size={24} />
               Favoris
             </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;