"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "react-hot-toast";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      toast.success("Welcome to the Herbal Family! Check your inbox for your 10% discount.");
      setEmail("");
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section className="py-24 bg-primary text-white overflow-hidden relative">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md mb-8">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Exclusive Access</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
              Join the Herbal <span className="text-accent italic text-gradient">Ritual</span>
            </h2>
            <p className="text-lg text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed">
              Subscribe to receive Ayurvedic wellness tips, early access to new launches, and a <span className="text-white font-bold">10% discount</span> on your first order.
            </p>

            <form onSubmit={handleSubmit} className="relative max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4 p-2 bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl sm:rounded-full">
                <div className="flex-1 flex items-center px-6 gap-3">
                  <Mail className="w-5 h-5 text-accent" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="bg-transparent border-none outline-none text-white placeholder:text-white/40 w-full py-3"
                    required
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="bg-accent hover:bg-accent/90 text-white rounded-xl sm:rounded-full px-8 py-6 h-auto uppercase tracking-widest font-bold text-xs luxury-shadow"
                >
                  {isSubmitting ? "Joining..." : "Join Now"}
                  {!isSubmitting && <Send className="w-4 h-4 ml-2" />}
                </Button>
              </div>
            </form>
            
            <p className="mt-6 text-[10px] text-white/40 uppercase tracking-widest">
              By subscribing, you agree to our Privacy Policy. No spam, ever.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

