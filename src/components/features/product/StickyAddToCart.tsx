'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface StickyAddToCartProps {
  product: {
    id: number;
    name: string;
    price: number;
    image: string;
  };
  onAddToCart: (quantity: number) => void;
}

const StickyAddToCart: React.FC<StickyAddToCartProps> = ({ product, onAddToCart }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled past 600px
      setIsVisible(window.scrollY > 800);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-t border-border p-4 luxury-shadow"
        >
          <div className="container mx-auto flex items-center justify-between gap-4">
            <div className="hidden md:flex items-center gap-4">
              <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover" />
              <div>
                <h4 className="font-serif font-bold text-primary text-sm">{product.name}</h4>
                <p className="text-accent font-bold text-sm">₹{product.price}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="flex items-center border border-border rounded-full p-1 h-12 bg-white">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:text-accent transition-colors"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-8 text-center font-bold text-sm">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center hover:text-accent transition-colors"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
              
              <Button 
                onClick={() => onAddToCart(quantity)}
                className="flex-1 md:flex-none h-12 px-8 bg-primary hover:bg-primary/90 text-white rounded-full uppercase tracking-widest font-bold text-xs luxury-shadow"
              >
                <ShoppingBag className="w-4 h-4 mr-2" />
                Add to Cart
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StickyAddToCart;

