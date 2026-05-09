'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Shield, Zap } from 'lucide-react';

interface Benefit {
  title: string;
  description: string;
}

const benefits = [
  {
    icon: Sparkles,
    title: "Radiant Glow",
    description: "Visibly brightens and evens out skin tone from the first application."
  },
  {
    icon: Shield,
    title: "Deep Protection",
    description: "Forms a breathable barrier against urban pollutants and environmental stress."
  },
  {
    icon: Heart,
    title: "Cellular Repair",
    description: "Stimulates natural collagen production for long-term firmness and elasticity."
  },
  {
    icon: Zap,
    title: "Instant Vitality",
    description: "Reduces signs of fatigue and revitalizes tired skin overnight."
  }
];

const BenefitsSection = () => {
  return (
    <section className="py-24 bg-primary text-white rounded-[3rem] my-12 overflow-hidden relative">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[100px] -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] -ml-48 -mb-48" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="text-accent font-bold uppercase tracking-[0.3em] text-xs">Transformative Results</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mt-4">Why It's Essential</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center mb-6">
                <benefit.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-3">{benefit.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;

