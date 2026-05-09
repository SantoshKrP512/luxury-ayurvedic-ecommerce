"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ShoppingBag, Sparkles, TrendingUp, History } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

const ALL_PRODUCTS: Product[] = [
  { id: 1, name: "Eternal Glow Face Wash", price: 899, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=600&auto=format&fit=crop", category: "Skincare" },
  { id: 2, name: "Nourishing Hair Oil", price: 1250, image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=600&auto=format&fit=crop", category: "Haircare" },
  { id: 3, name: "Immunity Booster Powder", price: 1500, image: "https://images.unsplash.com/photo-1611073123048-3ad18431818e?q=80&w=600&auto=format&fit=crop", category: "Wellness" },
  { id: 4, name: "Saffron Facial Oil", price: 2450, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop", category: "Skincare" },
  { id: 5, name: "Amla Rejuvenating Tonic", price: 750, image: "https://images.unsplash.com/photo-1617897903246-7392ce73c804?q=80&w=600&auto=format&fit=crop", category: "Wellness" },
];

export function RecommendationEngine({ type = "related", currentProductId }: { type?: "related" | "trending" | "recent", currentProductId?: number }) {
  const [recommendations, setRecommendations] = useState<Product[]>([]);

  useEffect(() => {
    let filtered = [...ALL_PRODUCTS];
    if (type === "related" && currentProductId) {
      const current = ALL_PRODUCTS.find(p => p.id === currentProductId);
      filtered = ALL_PRODUCTS.filter(p => p.id !== currentProductId && p.category === current?.category);
      if (filtered.length === 0) filtered = ALL_PRODUCTS.filter(p => p.id !== currentProductId).slice(0, 4);
    } else if (type === "trending") {
      filtered = [...ALL_PRODUCTS].sort(() => 0.5 - Math.random()).slice(0, 4);
    } else if (type === "recent") {
      // In a real app, get from localStorage
      filtered = ALL_PRODUCTS.slice(0, 3);
    }
    setRecommendations(filtered);
  }, [type, currentProductId]);

  const icons = {
    related: <Sparkles className="w-4 h-4 text-accent" />,
    trending: <TrendingUp className="w-4 h-4 text-accent" />,
    recent: <History className="w-4 h-4 text-accent" />,
  };

  const titles = {
    related: "You Might Also Love",
    trending: "Trending in Ayurveda",
    recent: "Recently Viewed",
  };

  if (recommendations.length === 0) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        {icons[type]}
        <h3 className="font-serif font-bold text-xl text-primary">{titles[type]}</h3>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {recommendations.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="group relative bg-white dark:bg-primary/10 rounded-2xl p-3 border border-border/50 hover:border-accent/50 transition-all luxury-shadow"
          >
            <Link href={`/product/${product.id}`}>
              <div className="aspect-square rounded-xl overflow-hidden mb-4">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
              </div>
              <h4 className="font-bold text-sm text-primary mb-1 truncate">{product.name}</h4>
              <p className="text-accent font-bold text-sm">₹{product.price}</p>
            </Link>
            <Button size="sm" variant="ghost" className="absolute bottom-3 right-3 w-8 h-8 p-0 rounded-full bg-primary/5 hover:bg-accent hover:text-white">
              <ShoppingBag className="w-4 h-4" />
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

