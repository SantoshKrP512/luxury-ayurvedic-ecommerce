'use client';

import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    title: "Purify",
    description: "Start with a clean canvas. Use lukewarm water to open your pores gently.",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=300&auto=format&fit=crop"
  },
  {
    title: "Apply",
    description: "Dispense 2-3 drops onto your fingertips. Warm them by rubbing your hands together.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=300&auto=format&fit=crop"
  },
  {
    title: "Massage",
    description: "Gently press into the skin using upward circular motions. Don't forget the neck.",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=300&auto=format&fit=crop"
  }
];

const HowToUse = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-serif font-bold text-primary mb-12 text-center">The Daily Ritual</h2>
        
        <div className="relative">
          {/* Progress Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-border -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-24 h-24 rounded-full bg-background border-4 border-accent flex items-center justify-center text-2xl font-serif font-bold text-primary mb-8 relative">
                   <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent text-white text-xs flex items-center justify-center">0{i+1}</div>
                   <img src={step.image} alt={step.title} className="w-full h-full object-cover rounded-full" />
                </div>
                <h3 className="text-xl font-serif font-bold text-primary mb-4">{step.title}</h3>
                <p className="text-primary/60 text-sm leading-relaxed max-w-[250px]">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-16 p-8 bg-muted/30 rounded-2xl border border-border text-center max-w-2xl mx-auto">
          <p className="text-primary/70 italic">
            "For best results, we recommend following this ritual twice daily - once in the morning to protect and once at night to repair."
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowToUse;

