'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, ShieldCheck, Award, Zap, Heart, Globe } from 'lucide-react';

const reasons = [
  {
    icon: <Leaf className="w-8 h-8" />,
    title: '100% Organic',
    description: 'Sourced from high-altitude Himalayan regions, free from pesticides and harmful chemicals.'
  },
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: 'Scientifically Proven',
    description: 'We combine ancient Ayurvedic texts with modern laboratory testing for maximum efficacy.'
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: 'Premium Quality',
    description: 'Only the first-press oils and most potent herb extracts make it into our formulations.'
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: 'Cruelty Free',
    description: 'Our products are never tested on animals, and we maintain ethical sourcing throughout.'
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-muted/20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-accent font-bold uppercase tracking-[0.3em] text-xs mb-4"
            >
              The Herbal Standard
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-serif font-bold text-primary"
            >
              Why Discerning Wellness Seekers <br />
              <span className="text-accent italic">Choose Us.</span>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary/60 max-w-sm mb-2"
          >
            We don't just sell products; we offer a return to purity in a world of synthetic shortcuts.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-10 rounded-[2.5rem] luxury-shadow group hover:bg-primary transition-colors duration-500"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-8 text-accent group-hover:bg-white/10 group-hover:text-white transition-colors">
                {reason.icon}
              </div>
              <h3 className="text-xl font-serif font-bold text-primary mb-4 group-hover:text-white transition-colors">
                {reason.title}
              </h3>
              <p className="text-primary/60 text-sm leading-relaxed group-hover:text-white/60 transition-colors">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

