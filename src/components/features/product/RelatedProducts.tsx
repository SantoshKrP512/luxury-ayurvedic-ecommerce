'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ShoppingBag, Star } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Eternal Glow Face Wash',
    price: 899,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=600&auto=format&fit=crop',
    rating: 4.8
  },
  {
    id: 2,
    name: 'Nourishing Hair Oil',
    price: 1250,
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=600&auto=format&fit=crop',
    rating: 4.9
  },
  {
    id: 3,
    name: 'Immunity Booster Powder',
    price: 1500,
    image: 'https://images.unsplash.com/photo-1611073123048-3ad18431818e?q=80&w=600&auto=format&fit=crop',
    rating: 4.7
  },
  {
    id: 4,
    name: 'Saffron Facial Oil',
    price: 2450,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop',
    rating: 5.0
  }
];

const RelatedProducts = () => {
  return (
    <section className="py-24 bg-white rounded-[3rem] my-12 luxury-shadow overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px]">Curated Sets</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mt-2">Complete the Ritual</h2>
          </div>
          <Link href="/shop" className="text-sm font-bold uppercase tracking-widest text-primary hover:text-accent transition-colors border-b-2 border-accent/20 hover:border-accent pb-1">
            View All Products
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <Link href={`/product/${product.id}`}>
                <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-muted mb-6 relative">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-500" />
                  
                  <div className="absolute top-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <button className="w-10 h-10 rounded-full bg-white text-primary flex items-center justify-center luxury-shadow hover:bg-accent hover:text-white">
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3 text-accent fill-accent" />
                    <span className="text-[10px] font-bold text-primary">{product.rating}</span>
                  </div>
                </div>
                
                <h3 className="font-serif font-bold text-primary text-lg mb-2 group-hover:text-accent transition-colors">{product.name}</h3>
                <p className="text-accent font-bold">₹{product.price}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedProducts;

