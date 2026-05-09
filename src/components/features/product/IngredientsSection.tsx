'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Ingredient {
  name: string;
  benefit: string;
  image?: string;
}

interface IngredientsSectionProps {
  ingredients: Ingredient[];
}

const IngredientsSection: React.FC<IngredientsSectionProps> = ({ ingredients }) => {
  return (
    <section className="py-24 bg-white rounded-[3rem] my-12 luxury-shadow">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">Pure Ayurvedic Alchemy</h2>
        <p className="text-primary/60 max-w-2xl mx-auto mb-16">
          Each ingredient is hand-picked at the peak of its potency and processed according to ancient traditional methods.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {ingredients.map((ing, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center group"
            >
              <div className="w-48 h-48 rounded-full overflow-hidden mb-6 bg-muted relative">
                <div className="absolute inset-0 border-4 border-accent/20 rounded-full group-hover:scale-110 transition-transform duration-500" />
                <img 
                  src={ing.image || `https://images.unsplash.com/photo-1615485290382-441e4d0c9cb5?q=80&w=400&auto=format&fit=crop`} 
                  alt={ing.name} 
                  className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <h3 className="text-xl font-serif font-bold text-primary mb-2">{ing.name}</h3>
              <p className="text-sm text-primary/60 leading-relaxed max-w-[200px]">{ing.benefit}</p>
              
              <div className="mt-4 h-0.5 w-8 bg-accent/30 group-hover:w-16 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IngredientsSection;

