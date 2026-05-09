'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "Is this suitable for sensitive skin?",
    answer: "Yes, our formulation is pH balanced and tested on sensitive skin. However, we always recommend a patch test before full application."
  },
  {
    question: "How long until I see results?",
    answer: "While many customers notice a difference in skin texture within 7 days, optimal results for pigmentation and fine lines are typically seen after 4-6 weeks of consistent use."
  },
  {
    question: "Can I use this with my current moisturizer?",
    answer: "Absolutely. This serum is designed to be lightweight and can be layered under your favorite moisturizer or sunscreen."
  }
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl font-serif font-bold text-primary mb-12 text-center">Frequently Asked</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-border">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-6 flex items-center justify-between text-left hover:text-accent transition-colors"
              >
                <span className="font-serif font-bold text-lg text-primary">{faq.question}</span>
                {openIndex === i ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-primary/70 leading-relaxed">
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

export default FAQSection;

