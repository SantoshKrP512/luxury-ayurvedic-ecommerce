'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle } from 'lucide-react';

const instaPosts = [
  { img: "https://images.unsplash.com/photo-1540555700478-4be289fbecee?q=80&w=2070&auto=format&fit=crop", likes: "1.2k" },
  { img: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=2042&auto=format&fit=crop", likes: "856" },
  { img: "https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=2070&auto=format&fit=crop", likes: "2.1k" },
  { img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1974&auto=format&fit=crop", likes: "1.5k" }
];

const certifications = [
  { name: "GMP Certified", img: "https://cdn-icons-png.flaticon.com/512/3246/3246237.png" },
  { name: "ISO 9001", img: "https://cdn-icons-png.flaticon.com/512/3246/3246237.png" },
  { name: "Organic Certified", img: "https://cdn-icons-png.flaticon.com/512/3246/3246237.png" },
  { name: "Cruelty Free", img: "https://cdn-icons-png.flaticon.com/512/3246/3246237.png" }
];

const InstaCert = () => {
  return (
    <section className="py-24 bg-muted/10 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        {/* Instagram Feed */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-accent font-bold uppercase tracking-[0.3em] text-xs mb-4"
            >
              Social Rituals
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-5xl font-serif font-bold text-primary mb-4"
            >
              Join Our Community <span className="text-accent italic">@herbalessentials</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {instaPosts.map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative aspect-square rounded-3xl overflow-hidden group cursor-pointer"
              >
                <img src={post.img} alt="Insta" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 text-white font-bold">
                  <div className="flex items-center gap-2">
                    <Heart className="w-5 h-5 fill-white" />
                    <span>{post.likes}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-5 h-5" />
                    <span>24</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <hr className="border-border mb-24" />

        {/* Certifications */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center gap-4"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center p-4">
                <img src={cert.img} alt={cert.name} className="w-full h-full object-contain" />
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary">{cert.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstaCert;

