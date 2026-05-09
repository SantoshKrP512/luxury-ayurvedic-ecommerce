'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, ChevronDown, LayoutGrid, List, Search, ShoppingBag, Heart, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { ProductCardSkeleton } from '@/components/ui/skeleton';
import { cn } from '@/utils/cn';

const categories = ['All', 'Skin Care', 'Hair Care', 'Immunity', 'Wellness', 'Essential Oils'];

const products = [
  { id: 1, name: 'Eternal Glow Face Wash', price: 899, image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1974&auto=format&fit=crop', category: 'Skin Care', rating: 4.8 },
  { id: 2, name: 'Nourishing Hair Oil', price: 1250, image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=2042&auto=format&fit=crop', category: 'Hair Care', rating: 4.9 },
  { id: 3, name: 'Immunity Booster Powder', price: 1500, image: 'https://images.unsplash.com/photo-1611073123048-3ad18431818e?q=80&w=1974&auto=format&fit=crop', category: 'Immunity', rating: 4.7 },
  { id: 4, name: 'Saffron Facial Oil', price: 2450, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1974&auto=format&fit=crop', category: 'Skin Care', rating: 5.0 },
  { id: 5, name: 'Stress Relief Balm', price: 599, image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070&auto=format&fit=crop', category: 'Wellness', rating: 4.6 },
  { id: 6, name: 'Rose Water Toner', price: 750, image: 'https://images.unsplash.com/photo-1590156221122-c748e7892b07?q=80&w=2070&auto=format&fit=crop', category: 'Skin Care', rating: 4.5 },
];

const ShopPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState(5000);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = p.price <= priceRange;
    return matchesCategory && matchesSearch && matchesPrice;
  });

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header */}
      <section className="pt-32 pb-16 bg-muted/30">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1 rounded-full bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-widest mb-6"
          >
            Purely Organic. Purely Ayurvedic.
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-serif font-bold text-primary mb-6"
          >
            Curated <span className="text-accent italic">Rituals</span>
          </motion.h1>
          <p className="text-primary/60 max-w-2xl mx-auto text-lg leading-relaxed">
            Discover our full range of authentic Ayurvedic solutions, crafted with the finest organic ingredients for your wellness.
          </p>
        </div>
      </section>

      {/* Toolbar */}
      <div className="sticky top-20 z-40 bg-background/80 backdrop-blur-md border-y border-border">
        <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              className="rounded-full border-border lg:hidden"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <div className="hidden lg:flex items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "px-4 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all duration-300",
                    selectedCategory === cat ? "bg-primary text-white shadow-lg" : "hover:bg-muted text-primary/60 hover:text-primary"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/40" />
              <input 
                placeholder="Search rituals..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 bg-muted/50 border border-transparent focus:border-accent/30 rounded-full text-sm focus:outline-none focus:ring-4 focus:ring-accent/5 w-48 lg:w-72 transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-12 flex gap-12 relative">
        {/* Sidebar Filters - Desktop */}
        <aside className="hidden lg:block w-64 flex-shrink-0 sticky top-44 h-fit">
          <div className="flex flex-col gap-10">
            <div>
              <h4 className="font-bold text-primary mb-6 uppercase tracking-widest text-[10px]">Price Journey</h4>
              <div className="flex flex-col gap-4">
                <input 
                  type="range" 
                  className="accent-accent w-full" 
                  min="0" 
                  max="5000" 
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                />
                <div className="flex justify-between text-[10px] font-bold text-primary/60 uppercase">
                  <span>₹0</span>
                  <span className="text-accent font-serif italic text-lg">Under ₹{priceRange}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-primary mb-6 uppercase tracking-widest text-[10px]">Brand Badges</h4>
              <div className="flex flex-col gap-4">
                {['100% Organic', 'Paraben Free', 'Cruelty Free', 'Ethically Sourced'].map((badge) => (
                  <label key={badge} className="flex items-center gap-3 text-sm text-primary/70 cursor-pointer group hover:text-primary transition-colors">
                    <div className="relative flex items-center justify-center">
                      <input type="checkbox" className="peer appearance-none w-5 h-5 border border-border rounded-md checked:bg-accent checked:border-accent transition-all" />
                      <div className="absolute opacity-0 peer-checked:opacity-100 text-white w-3 h-3 pointer-events-none">✓</div>
                    </div>
                    {badge}
                  </label>
                ))}
              </div>
            </div>

            <div className="p-6 bg-accent/5 rounded-2xl border border-accent/10">
              <h5 className="font-serif font-bold text-primary mb-2">Need Guidance?</h5>
              <p className="text-xs text-primary/60 mb-4 leading-relaxed">Consult our Ayurvedic doctors for a personalized ritual recommendation.</p>
              <Button variant="outline" className="w-full text-[10px] uppercase font-bold tracking-widest border-accent/20 hover:bg-accent hover:text-white">Start Quiz</Button>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-12">
              {[...Array(6)].map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-12">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="group"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-muted mb-6 luxury-shadow">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                      />
                      <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                        <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-accent hover:text-white shadow-xl transition-all">
                          <Heart className="w-5 h-5" />
                        </button>
                        <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-accent hover:text-white shadow-xl transition-all">
                          <Search className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="absolute inset-x-4 bottom-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-75">
                        <button 
                          onClick={() => addItem(product)}
                          className="w-full bg-primary text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-accent transition-all shadow-2xl"
                        >
                          <ShoppingBag className="w-4 h-4" />
                          Add to Ritual
                        </button>
                      </div>
                    </div>
                    <div className="text-center px-4">
                      <div className="flex items-center justify-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <div key={i} className={cn("w-1.5 h-1.5 rounded-full", i < Math.floor(product.rating) ? "bg-accent" : "bg-muted")} />
                        ))}
                        <span className="text-[10px] text-muted-foreground ml-2">({product.rating})</span>
                      </div>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mb-1">{product.category}</p>
                      <Link href={`/product/${product.id}`}>
                        <h3 className="text-xl font-serif font-bold text-primary mb-2 hover:text-accent transition-colors line-clamp-1">{product.name}</h3>
                      </Link>
                      <p className="font-bold text-accent text-lg">₹{product.price}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="min-h-[400px] flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
                <Search className="w-8 h-8 text-primary/20" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-primary mb-2">No Rituals Found</h3>
              <p className="text-primary/60 mb-8">Try adjusting your search or filters to find what you're looking for.</p>
              <Button onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setPriceRange(5000); }} className="bg-primary text-white rounded-full">Reset All Filters</Button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer (Simple Overlay for now) */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 bottom-0 w-[80%] max-w-xs bg-background z-[101] p-8 lg:hidden"
            >
              <div className="flex items-center justify-between mb-12">
                <h3 className="text-2xl font-serif font-bold">Filters</h3>
                <button onClick={() => setIsSidebarOpen(false)}><X className="w-6 h-6" /></button>
              </div>
              {/* Reuse sidebar components here or map them */}
              <div className="space-y-12">
                <div>
                  <h4 className="font-bold text-primary mb-6 uppercase tracking-widest text-[10px]">Categories</h4>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => { setSelectedCategory(cat); setIsSidebarOpen(false); }}
                        className={cn(
                          "px-4 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold border transition-all",
                          selectedCategory === cat ? "bg-primary text-white border-primary" : "border-border text-primary/60"
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
                {/* Add price range and others similarly */}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  );
};

export default ShopPage;

