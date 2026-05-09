'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Leaf, Mail, ArrowRight, Loader2, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'react-hot-toast';

export default function ForgotPasswordPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        toast.success("Reset link sent!");
      } else {
        toast.error("Failed to send reset link");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#F9F6EE] dark:bg-[#0D1610] -z-20" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="glass p-8 md:p-12 rounded-[2.5rem] luxury-shadow border border-white/20">
          <div className="text-center mb-10">
            <Link href="/" className="inline-flex items-center gap-2 mb-6 group">
              <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform">
                <Leaf className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-serif font-bold tracking-tighter text-primary">
                HERBAL<span className="text-accent">.</span>
              </span>
            </Link>
            <h1 className="text-3xl font-serif font-bold text-foreground">Restore Access</h1>
            <p className="text-muted-foreground text-sm mt-2 uppercase tracking-widest font-bold">Ayurvedic Account Recovery</p>
          </div>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground ml-1">Your Registered Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/40" />
                  <Input
                    type="email"
                    placeholder="your@sanctuary.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-muted/30 border-border/50 rounded-2xl pl-12 h-14 focus:bg-background transition-all"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-primary hover:bg-primary/90 text-white rounded-2xl py-7 text-xs font-bold uppercase tracking-[0.2em] shadow-xl shadow-primary/20 group"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                  <>
                    Send Reset Ritual
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                  </>
                )}
              </Button>
            </form>
          ) : (
            <div className="text-center py-6">
              <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/20">
                <Mail className="w-10 h-10 text-emerald-600" />
              </div>
              <h3 className="text-xl font-serif font-bold text-foreground mb-3">Ritual Link Sent</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                If an account is associated with {email}, you will receive instructions to reset your password shortly.
              </p>
              <Button onClick={() => setIsSubmitted(false)} variant="outline" className="rounded-full border-primary/20 text-primary uppercase text-[10px] font-bold tracking-widest">
                Try Another Email
              </Button>
            </div>
          )}

          <div className="mt-10 text-center">
            <Link href="/login" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Sign In
            </Link>
          </div>
        </div>
      </motion.div>
    </main>
  );
}

