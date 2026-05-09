'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingBag, Eye, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';

const products = [
  {
    id: 1,
    name: 'Eternal Glow Face Wash',
    price: 899,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1974&auto=format&fit=crop',
    category: 'Skin Care',
    rating: 4.8,
  },
  {
    id: 2,
    name: 'Nourishing Hair Oil',
    price: 1250,
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=2042&auto=format&fit=crop',
    category: 'Hair Care',
    rating: 4.9,
  },
  {
    id: 3,
    name: 'Immunity Booster Powder',
    price: 1500,
    image: 'https://images.unsplash.com/photo-1611073123048-3ad18431818e?q=80&w=1974&auto=format&fit=crop',
    category: 'Wellness',
    rating: 4.7,
  },
  {
    id: 4,
    name: 'Saffron Facial Oil',
    price: 2450,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1974&auto=format&fit=crop',
    category: 'Premium Care',
    rating: 5.0,
  },
];

const FeaturedProducts = () => {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-accent font-bold uppercase tracking-[0.3em] text-xs mb-4"
          >
            Curated For You
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-serif font-bold text-primary"
          >
            Bestselling Rituals
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-muted mb-6">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <Button 
                    size="icon" 
                    onClick={() => addItem(product)}
                    className="bg-white text-primary hover:bg-accent hover:text-white rounded-full"
                  >
                    <ShoppingBag className="w-5 h-5" />
                  </Button>
                  <Link href={`/product/${product.id}`}>
                    <Button size="icon" className="bg-white text-primary hover:bg-accent hover:text-white rounded-full">
                      <Eye className="w-5 h-5" />
                    </Button>
                  </Link>
                  <Button size="icon" className="bg-white text-primary hover:bg-accent hover:text-white rounded-full">
                    <Heart className="w-5 h-5" />
                  </Button>
                </div>
                {product.rating >= 4.9 && (
                  <div className="absolute top-4 left-4 bg-accent text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                    Best Seller
                  </div>
                )}
              </div>

              <div className="text-center">
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">{product.category}</p>
                <Link href={`/product/${product.id}`}>
                  <h3 className="text-xl font-serif font-bold text-primary group-hover:text-accent transition-colors mb-2">
                    {product.name}
                  </h3>
                </Link>
                <div className="flex items-center justify-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'text-accent fill-accent' : 'text-muted'}`} 
                    />
                  ))}
                  <span className="text-xs text-muted-foreground ml-2">({product.rating})</span>
                </div>
                <p className="text-lg font-bold text-primary">₹{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href="/shop">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-full px-12 py-6">
              View All Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;

