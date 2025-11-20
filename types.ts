import React from 'react';

export interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  oldPrice?: number; // Optional for strike-through
  image: string;
  rating?: number;
  isNew?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  icon?: React.ReactNode;
  image?: string;
}

export type SortOption = 'latest' | 'price-low' | 'price-high' | 'popularity';

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}