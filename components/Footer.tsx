import React from 'react';
import { Facebook, Instagram, Youtube, Twitter, Sparkles, Mail, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-slate-300 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex flex-col">
              <div className="flex items-center gap-2 text-white">
                <div className="bg-primary p-1.5 rounded-lg">
                   <Sparkles size={20} fill="currentColor" />
                </div>
                <span className="text-2xl font-bold tracking-tight">J<span className="text-white">A</span>S<span className="text-primary">.</span></span>
              </div>
              <span className="text-xs text-slate-400 mt-1 tracking-wider ml-1 uppercase">Jade Agnine Store</span>
            </div>
            
            <p className="text-slate-400 text-sm leading-relaxed">
              Votre destination premium pour la technologie, la maison et le style de vie. Nous sélectionnons le meilleur pour vous offrir une expérience exceptionnelle.
            </p>
            <div className="flex gap-4 pt-2">
              <SocialLink icon={<Facebook size={18} />} />
              <SocialLink icon={<Instagram size={18} />} />
              <SocialLink icon={<Twitter size={18} />} />
              <SocialLink icon={<Youtube size={18} />} />
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Navigation</h3>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2">Mon Compte</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Suivre ma commande</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Favoris</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Boutique</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Informations</h3>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">À propos de nous</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Politique de livraison</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Conditions générales</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Confidentialité</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Contact</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary mt-0.5" />
                <span>123 Boulevard Anfa,<br/>Casablanca, Maroc</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary" />
                <span>+212 5 22 00 00 00</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary" />
                <span>support@jas.ma</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2025 JAS (Jade Agnine Store). Tous droits réservés.</p>
          <div className="flex gap-6">
            <span>Paiement à la livraison</span>
            <span>Livraison gratuite</span>
            <span>Support 24/7</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialLink: React.FC<{icon: React.ReactNode}> = ({ icon }) => (
  <a href="#" className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
    {icon}
  </a>
);

export default Footer;