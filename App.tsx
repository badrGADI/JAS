import React, { useState } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import AIChatAssistant from './components/AIChatAssistant';
import { Product } from './types';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [cartItems, setCartItems] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const addToCart = (product: Product) => {
    setCartItems(prev => prev + 1);
    // Show basic toast
    setToastMessage(`${product.title} ajouté au panier!`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <HashRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-gray-50 font-sans text-gray-900">
        <Header cartCount={cartItems} />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home onAddToCart={addToCart} />} />
            <Route path="/shop" element={<Shop onAddToCart={addToCart} />} />
          </Routes>
        </main>

        <Footer />
        <AIChatAssistant />

        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-dark text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in-up flex items-center gap-2">
            <span className="text-green-400">✓</span>
            {toastMessage}
          </div>
        )}
      </div>
    </HashRouter>
  );
}

export default App;
