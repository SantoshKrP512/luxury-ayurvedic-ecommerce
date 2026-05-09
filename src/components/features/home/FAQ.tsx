'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "How long does it take to see results?",
    answer: "Ayurveda is a journey of cumulative wellness. While some people notice skin improvements in 7-10 days, we recommend consistent use for at least 3 weeks for deeper hormonal and tissue-level changes."
  },
  {
    question: "Are your products safe for sensitive skin?",
    answer: "Absolutely. We avoid all harsh surfactants, synthetic fragrances, and preservatives. However, we always recommend a patch test, as even pure botanical extracts can be potent."
  },
  {
    question: "Where do you source your ingredients?",
    answer: "We work directly with small organic farms in Kerala and the foothills of the Himalayas. Our ingredients are wild-harvested according to the lunar cycle to preserve their 'Prana' or life force."
  },
  {
    question: "How do I know my Dosha?",
    answer: "You can take our online Dosha Quiz, or look for characteristics of Vata (Air), Pitta (Fire), and Kapha (Earth) in our product descriptions to see which resonates with your current state."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row gap-20">
        <div className="lg:w-1/3">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-accent font-bold uppercase tracking-[0.3em] text-xs mb-4"
          >
            Inquiry
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8 leading-tight"
          >
            Commonly Asked <br />
            <span className="text-accent italic">Questions.</span>
          </motion.h2>
          <p className="text-primary/60 mb-8 leading-relaxed">
            Everything you need to know about starting your Ayurvedic journey with us. Can't find what you're looking for? Reach out to our wellness experts.
          </p>
          <button className="bg-primary text-white rounded-full px-8 py-4 uppercase tracking-widest text-xs font-bold hover:bg-accent transition-colors luxury-shadow">
            Contact Support
          </button>
        </div>

        <div className="lg:w-2/3 flex flex-col gap-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-border">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full py-8 flex items-center justify-between text-left group"
              >
                <span className={`text-xl font-serif font-bold transition-colors ${openIndex === index ? 'text-accent' : 'text-primary group-hover:text-accent'}`}>
                  {faq.question}
                </span>
                <div className={`w-10 h-10 rounded-full border border-border flex items-center justify-center transition-all ${openIndex === index ? 'bg-accent border-accent text-white rotate-180' : 'text-primary group-hover:border-accent'}`}>
                  <ChevronDown className="w-5 h-5" />
                </div>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 text-primary/70 leading-relaxed max-w-2xl">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

