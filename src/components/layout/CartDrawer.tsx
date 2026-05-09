'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const CartDrawer = () => {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, getTotalPrice, getTotalItems } = useCartStore();

  // Abandoned Cart Recovery Trigger
  React.useEffect(() => {
    if (!isOpen && items.length > 0) {
      const timer = setTimeout(() => {
        // Mock API call to recovery endpoint
        console.log("Triggering abandoned cart recovery for items:", items);
        fetch('/api/cart/recovery', {
          method: 'POST',
          body: JSON.stringify({ 
            email: 'user@example.com', // In a real app, get from auth
            cartItems: items 
          }),
        }).catch(err => console.error("Recovery trigger failed", err));
      }, 5000); // Trigger if cart stays full for 5 seconds after closing
      return () => clearTimeout(timer);
    }
  }, [isOpen, items]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-background z-[101] shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col border-l border-border"
          >
            {/* Header */}
            <div className="p-8 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-serif font-bold text-foreground">Your Rituals</h2>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">{getTotalItems()} Items Selected</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-3 hover:bg-muted rounded-2xl transition-all hover:rotate-90"
              >
                <X className="w-6 h-6 text-foreground" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-24 h-24 bg-muted rounded-[2rem] flex items-center justify-center mb-6 border border-border">
                    <ShoppingBag className="w-10 h-10 text-muted-foreground/20" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-3">Your cart is empty</h3>
                  <p className="text-muted-foreground mb-8 max-w-[200px]">Start your wellness journey by adding some rituals to your collection.</p>
                  <Button 
                    onClick={() => setIsOpen(false)}
                    className="bg-primary text-white rounded-full px-10 py-6 text-xs font-bold uppercase tracking-widest shadow-xl shadow-primary/20"
                  >
                    Continue Shopping
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col gap-8">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-5 group relative">
                      <div className="w-24 h-24 rounded-2xl overflow-hidden bg-muted flex-shrink-0 border border-border group-hover:border-accent/30 transition-all duration-300">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-serif font-bold text-foreground text-base group-hover:text-accent transition-colors truncate pr-4">{item.name}</h4>
                          <button 
                            onClick={() => removeItem(item.id)}
                            className="p-1 text-muted-foreground/40 hover:text-rose-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-accent font-bold text-sm mb-4">₹{item.price}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center bg-muted/50 border border-border rounded-xl p-1 shadow-inner">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1.5 hover:text-accent transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-10 text-center text-xs font-bold text-foreground">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1.5 hover:text-accent transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-sm font-bold text-foreground">₹{item.price * item.quantity}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-8 border-t border-border bg-muted/20">
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground text-xs font-bold uppercase tracking-widest">Subtotal</span>
                    <span className="text-sm font-bold text-foreground">₹{getTotalPrice()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-foreground text-sm font-bold uppercase tracking-[0.2em]">Grand Total</span>
                    <span className="text-3xl font-serif font-bold text-primary">₹{getTotalPrice()}</span>
                  </div>
                </div>
                
                <div className="flex flex-col gap-4">
                  <Link href="/checkout" onClick={() => setIsOpen(false)}>
                    <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-[1.25rem] py-8 text-xs font-bold uppercase tracking-[0.2em] group shadow-2xl shadow-primary/20">
                      Proceed to Checkout
                      <ArrowRight className="w-4 h-4 ml-3 group-hover:translate-x-2 transition-transform" />
                    </Button>
                  </Link>
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground hover:text-accent transition-all text-center py-2"
                  >
                    Or Continue Shopping
                  </button>
                </div>
                
                <div className="mt-8 flex items-center justify-center gap-6 opacity-30 grayscale hover:grayscale-0 transition-all cursor-default">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-3" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4" />
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;

