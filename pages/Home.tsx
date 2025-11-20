import React, { useEffect, useState } from 'react';
import { HERO_SLIDES, CATEGORIES, PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import { ArrowRight, Truck, ShieldCheck, Clock, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HomeProps {
  onAddToCart: (product: Product) => void;
}

const Home: React.FC<HomeProps> = ({ onAddToCart }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="animate-fade-in space-y-20 pb-20">
      
      {/* Hero Section - Full Width with overlay */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        {HERO_SLIDES.map((slide, index) => (
          <div 
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 scale-105' : 'opacity-0 scale-100'}`}
          >
            <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/50 to-transparent flex flex-col justify-center px-6 md:px-20 lg:px-32 text-white">
              <div className="max-w-2xl animate-slide-up">
                <span className="inline-block py-1 px-3 rounded-full bg-primary/20 border border-primary/50 text-primary-300 text-sm font-semibold mb-6 backdrop-blur-sm">
                  Nouvelle Collection 2025
                </span>
                <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight tracking-tight">{slide.title}</h2>
                <p className="text-lg md:text-xl text-slate-200 mb-8 font-light max-w-lg">{slide.subtitle}</p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/shop" className="bg-primary hover:bg-primary-dark text-white font-medium py-3.5 px-8 rounded-full transition-all shadow-lg shadow-primary/30 hover:shadow-primary/50 flex items-center gap-2">
                    Découvrir <ArrowRight size={18} />
                  </Link>
                  <Link to="/shop" className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-medium py-3.5 px-8 rounded-full transition-all">
                    Voir les offres
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-6 md:left-20 flex gap-3">
          {HERO_SLIDES.map((_, idx) => (
            <button 
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentSlide ? 'bg-primary w-12' : 'bg-white/30 w-6 hover:bg-white/50'}`}
            />
          ))}
        </div>
      </section>

      {/* Features Strip */}
      <div className="container mx-auto px-4 relative -mt-10 z-10">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureItem icon={<Truck size={28} />} title="Livraison Rapide" desc="Partout au Maroc sous 48h" />
          <FeatureItem icon={<ShieldCheck size={28} />} title="Garantie 1 An" desc="Sur tous les produits tech" />
          <FeatureItem icon={<CreditCard size={28} />} title="Paiement Sécurisé" desc="Paiement à la livraison" />
          <FeatureItem icon={<Clock size={28} />} title="Support 24/7" desc="Une équipe à votre écoute" />
        </div>
      </div>

      {/* Categories */}
      <section className="container mx-auto px-4">
        <SectionHeader title="Nos Catégories" subtitle="Explorez par univers" />
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {CATEGORIES.map((cat) => (
             <Link to="/shop" key={cat.id} className="group flex flex-col items-center p-4 rounded-2xl bg-white border border-gray-100 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 rounded-full bg-slate-50 text-slate-600 flex items-center justify-center mb-3 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {cat.icon}
              </div>
              <span className="text-sm font-medium text-slate-700 group-hover:text-primary text-center leading-tight">
                {cat.name}
              </span>
             </Link>
          ))}
        </div>
      </section>

      {/* Trending Products */}
      <section className="container mx-auto px-4 bg-slate-50 py-12 rounded-3xl">
        <div className="flex items-center justify-between mb-10 px-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Tendances du moment</h2>
            <p className="text-slate-500 mt-1">Les produits les plus plébiscités par nos clients</p>
          </div>
          <Link to="/shop" className="hidden sm:flex items-center gap-2 text-primary font-semibold hover:underline">
            Voir tout le catalogue <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      </section>

      {/* Promo Section */}
      <section className="container mx-auto px-4">
        <div className="rounded-3xl overflow-hidden relative bg-dark text-white">
          <div className="absolute inset-0 opacity-40">
            <img src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1600&q=80" className="w-full h-full object-cover" alt="Promo" />
          </div>
          <div className="relative z-10 p-12 md:p-20 text-center md:text-left max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Promo de Mi-Saison</h2>
            <p className="text-xl text-gray-200 mb-8">Profitez de réductions exceptionnelles jusqu'à -50% sur une sélection d'articles High-Tech.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
               <input type="email" placeholder="Votre adresse email" className="px-6 py-3 rounded-full text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary w-full sm:w-auto" />
               <button className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-full font-bold transition-colors">
                 S'inscrire
               </button>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container mx-auto px-4">
        <SectionHeader title="Nouveautés" subtitle="Les derniers ajouts à notre catalogue" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.slice(4, 8).map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      </section>

    </div>
  );
};

const SectionHeader = ({ title, subtitle }: { title: string, subtitle: string }) => (
  <div className="text-center mb-10">
    <h2 className="text-3xl font-bold text-slate-900 mb-2">{title}</h2>
    <p className="text-slate-500">{subtitle}</p>
  </div>
);

const FeatureItem = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="flex items-start gap-4">
    <div className="text-primary bg-primary/10 p-3 rounded-xl">
      {icon}
    </div>
    <div>
      <h4 className="font-bold text-slate-900">{title}</h4>
      <p className="text-sm text-slate-500 mt-1">{desc}</p>
    </div>
  </div>
);

export default Home;