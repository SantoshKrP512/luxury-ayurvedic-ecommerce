'use client';

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

const BeforeAfter = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e 
      ? e.touches[0].clientX - rect.left 
      : (e as React.MouseEvent).clientX - rect.left;
    
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(position);
  };

  return (
    <section className="py-24 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-6">Real Results, Naturally</h2>
            <p className="text-lg text-primary/70 mb-8 leading-relaxed">
              Experience the power of authentic Ayurvedic formulations. Our clinical trials show a 45% reduction in fine lines and a 60% increase in skin hydration over 4 weeks.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-4xl font-serif font-bold text-accent mb-2">98%</div>
                <p className="text-sm text-primary/60">Reported smoother skin</p>
              </div>
              <div>
                <div className="text-4xl font-serif font-bold text-accent mb-2">92%</div>
                <p className="text-sm text-primary/60">Saw reduced dark spots</p>
              </div>
            </div>
          </div>

          <div 
            ref={containerRef}
            className="lg:w-1/2 aspect-video rounded-[2rem] overflow-hidden relative luxury-shadow cursor-ew-resize select-none"
            onMouseMove={handleMove}
            onTouchMove={handleMove}
          >
            {/* After Image */}
            <img 
              src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=1000&auto=format&fit=crop" 
              alt="After" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            
            {/* Before Image */}
            <div 
              className="absolute inset-0 w-full h-full overflow-hidden"
              style={{ width: `${sliderPos}%` }}
            >
              <img 
                src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1000&auto=format&fit=crop" 
                alt="Before" 
                className="absolute inset-0 w-full h-full object-cover grayscale-[0.3]"
                style={{ width: `${100 / (sliderPos / 100)}%` }}
              />
            </div>

            {/* Slider Handle */}
            <div 
              className="absolute inset-y-0 w-1 bg-white z-20 pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center">
                <div className="flex gap-1">
                  <div className="w-1 h-1 rounded-full bg-primary" />
                  <div className="w-1 h-1 rounded-full bg-primary" />
                  <div className="w-1 h-1 rounded-full bg-primary" />
                </div>
              </div>
            </div>

            {/* Labels */}
            <div className="absolute bottom-6 left-6 px-4 py-1 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest rounded-full">Before</div>
            <div className="absolute bottom-6 right-6 px-4 py-1 bg-accent text-white text-[10px] font-bold uppercase tracking-widest rounded-full">After 4 Weeks</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;

