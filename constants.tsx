import { Product, Category } from './types';
import { Laptop, Smartphone, Wrench, Headphones, Watch, Home, Briefcase, Car, Camera, Gamepad2, Zap } from 'lucide-react';

// Helper to generate consistent placeholder images
// Using specific keywords to get better placeholder relevance
const getImg = (id: number, keyword: string) => `https://picsum.photos/seed/${keyword}${id}/800/800`;

export const CATEGORIES: Category[] = [
  { id: 'tech', name: 'Tech & Gadgets', icon: <Laptop size={24} /> },
  { id: 'phone-acc', name: 'Accessoires Mobile', icon: <Smartphone size={24} /> },
  { id: 'audio', name: 'Audio Premium', icon: <Headphones size={24} /> },
  { id: 'watch', name: 'Wearables', icon: <Watch size={24} /> },
  { id: 'gaming', name: 'Gaming', icon: <Gamepad2 size={24} /> },
  { id: 'home', name: 'Maison Smart', icon: <Home size={24} /> },
  { id: 'travel', name: 'Voyage', icon: <Briefcase size={24} /> },
  { id: 'auto', name: 'Auto & Moto', icon: <Car size={24} /> },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    title: "Écouteurs Sans Fil JadePod Pro - Réduction de Bruit",
    category: "Audio Premium",
    price: 499,
    oldPrice: 799,
    image: getImg(101, 'headphones'),
    isNew: true,
  },
  {
    id: 2,
    title: "Smartwatch Horizon X - AMOLED & GPS",
    category: "Wearables",
    price: 899,
    oldPrice: 1200,
    image: getImg(102, 'smartwatch'),
  },
  {
    id: 3,
    title: "Support Auto MagSafe 360° Premium",
    category: "Accessoires Mobile",
    price: 149,
    oldPrice: 199,
    image: getImg(103, 'carholder'),
  },
  {
    id: 4,
    title: "SSD Externe Ultra-Rapide 1TB - USB-C",
    category: "Tech & Gadgets",
    price: 999,
    oldPrice: 1299,
    image: getImg(104, 'harddrive'),
    isNew: true,
  },
  {
    id: 5,
    title: "Lampe de Bureau LED Intelligente - Charge Sans Fil",
    category: "Maison Smart",
    price: 299,
    oldPrice: 399,
    image: getImg(105, 'lamp'),
  },
  {
    id: 6,
    title: "Kit de Démarrage Maison Connectée",
    category: "Maison Smart",
    price: 1499,
    oldPrice: 1899,
    image: getImg(106, 'smarthome'),
  },
  {
    id: 7,
    title: "Organisateur de Câbles de Voyage",
    category: "Voyage",
    price: 89,
    oldPrice: 129,
    image: getImg(107, 'bag'),
  },
  {
    id: 8,
    title: "Enceinte Bluetooth Portable Waterproof",
    category: "Audio Premium",
    price: 349,
    oldPrice: 499,
    image: getImg(108, 'speaker'),
  },
  {
    id: 9,
    title: "Caméra de Sécurité Wifi 360°",
    category: "Maison Smart",
    price: 450,
    oldPrice: 599,
    image: getImg(109, 'camera'),
  },
  {
    id: 10,
    title: "Chargeur Rapide GaN 65W - 3 Ports",
    category: "Tech & Gadgets",
    price: 249,
    oldPrice: 349,
    image: getImg(110, 'charger'),
  },
  {
    id: 11,
    title: "Sac à Dos Tech Antivol - Port USB",
    category: "Voyage",
    price: 399,
    oldPrice: 550,
    image: getImg(111, 'backpack'),
  },
  {
    id: 12,
    title: "Clavier Mécanique RGB Compact",
    category: "Gaming",
    price: 599,
    oldPrice: 750,
    image: getImg(112, 'keyboard'),
    isNew: true,
  }
];

export const HERO_SLIDES = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1600&q=80", // Tech setup
    title: "Le Futur de la Tech",
    subtitle: "Découvrez notre nouvelle collection Gaming & Productivité."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1600&q=80", // Minimalist laptop
    title: "Soldes d'Hiver",
    subtitle: "Jusqu'à -40% sur une sélection d'accessoires premium."
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1600&q=80", // Desk setup
    title: "Travaillez Mieux",
    subtitle: "Équipez votre bureau avec le meilleur du matériel ergonomique."
  }
];