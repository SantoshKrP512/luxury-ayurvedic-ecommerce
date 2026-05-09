'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Leaf, ArrowLeft, Home, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const NotFoundPage = () => {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <div className="flex-1 flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10"
        >
          <div className="inline-block p-4 bg-muted rounded-full mb-8">
            <Leaf className="w-12 h-12 text-accent animate-pulse" />
          </div>
          
          <h1 className="text-[12rem] font-serif font-bold text-primary/10 leading-none select-none">
            404
          </h1>
          
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary -mt-16 mb-6">
            Lost in the <span className="text-accent italic">Healings?</span>
          </h2>
          
          <p className="text-primary/60 max-w-md mx-auto mb-12 text-lg leading-relaxed">
            The ritual path you're looking for seems to have vanished like morning mist. Let's guide you back to wellness.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/">
              <Button className="bg-primary text-white rounded-full px-8 py-6 text-sm font-bold uppercase tracking-widest flex items-center gap-2 group luxury-shadow">
                <Home className="w-4 h-4" />
                Back to Sanctuary
              </Button>
            </Link>
            <Link href="/shop">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-full px-8 py-6 text-sm font-bold uppercase tracking-widest flex items-center gap-2 transition-all">
                <Search className="w-4 h-4" />
                Explore Rituals
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Floating Decorative Leaves */}
        {mounted && [...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0, 0.2, 0],
              y: [0, -100, -200],
              x: [0, Math.random() * 50 - 25, Math.random() * 100 - 50],
              rotate: [0, 360]
            }}
            transition={{ 
              duration: 10 + Math.random() * 5, 
              repeat: Infinity, 
              delay: i * 2,
              ease: "linear"
            }}
            className="absolute text-primary/20 pointer-events-none"
            style={{ 
              left: `${10 + Math.random() * 80}%`,
              top: '80%'
            }}
          >
            <Leaf className="w-8 h-8" />
          </motion.div>
        ))}
      </div>
      
      <Footer />
    </main>
  );
};

export default NotFoundPage;

