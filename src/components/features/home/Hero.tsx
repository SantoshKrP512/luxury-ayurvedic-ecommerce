'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ChevronRight, Play, ArrowDown, Leaf } from 'lucide-react';
import Link from 'next/link';

const Hero = () => {
  return (
    <section className="relative h-[100vh] w-full flex items-center overflow-hidden">
      {/* Background with parallax-like effect */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=2070&auto=format&fit=crop" 
          alt="Ayurvedic Ritual"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/40 to-transparent" />
      </motion.div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="w-12 h-[1px] bg-accent" />
            <span className="text-accent font-bold uppercase tracking-[0.4em] text-xs">The Essence of Ayurveda</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-serif font-bold text-white mb-8 leading-[1.1]"
          >
            Nurture Your <br />
            <span className="text-accent italic font-light">Inner Radiance.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-white/80 mb-12 max-w-xl leading-relaxed font-light"
          >
            Experience the profound wisdom of 5,000-year-old Ayurvedic traditions, meticulously refined for the modern soul.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <Link href="/shop">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white rounded-full px-10 h-16 text-sm font-bold uppercase tracking-widest luxury-shadow group">
                Discover Collection
                <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 backdrop-blur-md rounded-full px-10 h-16 text-sm font-bold uppercase tracking-widest">
              <Play className="w-4 h-4 mr-2 fill-white" />
              Our Story
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Floating Elements */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-20 z-20 hidden lg:flex flex-col items-center gap-4"
      >
        <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
          <Leaf className="w-8 h-8 text-accent" />
        </div>
        <p className="text-[10px] uppercase tracking-[0.4em] text-white/60 font-bold">100% Organic</p>
      </motion.div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="text-[10px] uppercase tracking-widest font-bold">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

