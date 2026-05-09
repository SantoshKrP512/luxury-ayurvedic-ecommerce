'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Wind, Droplets, Flame } from 'lucide-react';

const doshas = [
  {
    icon: <Wind className="w-10 h-10" />,
    name: 'Vata',
    element: 'Air & Space',
    desc: 'Focus on grounding, warming, and routine. Our Vata collection uses nourishing sesame and ashwagandha.'
  },
  {
    icon: <Flame className="w-10 h-10" />,
    name: 'Pitta',
    element: 'Fire & Water',
    desc: 'Focus on cooling and calming. Our Pitta rituals feature sandalwood, rose, and cooling herbs.'
  },
  {
    icon: <Droplets className="w-10 h-10" />,
    name: 'Kapha',
    element: 'Earth & Water',
    desc: 'Focus on stimulating and revitalizing. Our Kapha blends use ginger, pepper, and invigorating botanicals.'
  }
];

const AyurvedicBenefits = () => {
  return (
    <section className="py-24 bg-primary text-white overflow-hidden relative">
      {/* Decorative Blur */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <span className="w-8 h-[1px] bg-accent" />
            <Sparkles className="w-5 h-5 text-accent" />
            <span className="w-8 h-[1px] bg-accent" />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-bold mb-8"
          >
            Balance Your <span className="text-accent italic">Dosha</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-white/60 text-lg leading-relaxed"
          >
            Ayurveda teaches us that wellness is the perfect balance of the three vital energies. Discover products tailored to your unique constitution.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {doshas.map((dosha, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="relative mb-10 inline-block">
                <div className="w-24 h-24 rounded-full border border-white/10 flex items-center justify-center relative z-10 bg-primary group-hover:border-accent transition-colors duration-500">
                  <div className="text-accent">{dosha.icon}</div>
                </div>
                <div className="absolute inset-0 bg-accent/20 rounded-full blur-2xl scale-0 group-hover:scale-150 transition-transform duration-700 opacity-0 group-hover:opacity-100" />
              </div>
              <h3 className="text-3xl font-serif font-bold mb-2">{dosha.name}</h3>
              <p className="text-accent uppercase tracking-widest text-xs font-bold mb-4">{dosha.element}</p>
              <p className="text-white/60 leading-relaxed max-w-xs mx-auto">
                {dosha.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-20 text-center"
        >
          <button className="border-b border-accent text-accent font-bold uppercase tracking-widest text-xs pb-2 hover:text-white hover:border-white transition-all">
            Take Our Dosha Quiz
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default AyurvedicBenefits;

