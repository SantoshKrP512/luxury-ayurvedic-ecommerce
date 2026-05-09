'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Ananya Sharma',
    role: 'Wellness Enthusiast',
    content: 'The Saffron Facial Oil is pure magic. My skin has never felt this radiant and balanced. Truly a luxury experience from start to finish.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Vikram Malhotra',
    role: 'Professional Athlete',
    content: 'Their immunity booster powder is a game-changer. I love that it’s completely natural and rooted in traditional Ayurvedic principles.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Priya Iyer',
    role: 'Yoga Instructor',
    content: 'Authenticity is hard to find, but Herbal Essentials delivers. The hair oil ritual has become my favorite part of the week.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1974&auto=format&fit=crop',
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-muted/20 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-20">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-accent font-bold uppercase tracking-[0.3em] text-xs mb-4"
          >
            Kind Words
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-serif font-bold text-primary"
          >
            From Our <span className="text-accent italic font-light">Community.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-12 rounded-[3rem] luxury-shadow relative group hover:-translate-y-2 transition-all duration-500"
            >
              <div className="absolute top-0 right-12 -translate-y-1/2 w-16 h-16 bg-accent rounded-full flex items-center justify-center luxury-shadow group-hover:scale-110 transition-transform duration-500">
                <Quote className="text-white w-6 h-6" />
              </div>
              
              <div className="flex gap-1 mb-8">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                ))}
              </div>

              <p className="text-primary/70 italic leading-relaxed mb-10 text-xl font-light">
                "{item.content}"
              </p>

              <div className="flex items-center gap-5 border-t border-border pt-8">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-accent/20">
                  <img src={item.avatar} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-primary text-lg">{item.name}</h4>
                  <p className="text-accent text-xs uppercase tracking-widest font-bold">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

