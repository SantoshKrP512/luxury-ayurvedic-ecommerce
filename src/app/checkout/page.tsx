'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, 
  MapPin, 
  CreditCard, 
  ShoppingBag, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowLeft,
  Truck,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCartStore } from '@/store/cartStore';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { cn } from '@/utils/cn';

const steps = [
  { id: 'shipping', title: 'Shipping', icon: MapPin },
  { id: 'payment', title: 'Payment', icon: CreditCard },
  { id: 'review', title: 'Review', icon: CheckCircle2 },
];

const CheckoutPage = () => {
  const router = useRouter();
  const { items, getTotalPrice, clearCart } = useCartStore();
  const [currentStep, setCurrentStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: '',
    phone: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleFinalizeOrder();
    }
  };

  const handleFinalizeOrder = async () => {
    setIsProcessing(true);
    // Mock Razorpay / Order Logic
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
    }, 2000);
  };

  if (items.length === 0 && !isSuccess) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-8"
        >
          <ShoppingBag className="w-12 h-12 text-primary/20" />
        </motion.div>
        <h2 className="text-3xl font-serif font-bold text-primary mb-2">Your Ritual is Empty</h2>
        <p className="text-primary/60 mb-8 max-w-sm">Add some healing products before checking out to begin your journey.</p>
        <Link href="/shop">
          <Button className="bg-primary text-white rounded-full px-10 py-6 text-sm font-bold uppercase tracking-widest luxury-shadow">Return to Shop</Button>
        </Link>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(16,185,129,0.3)]"
        >
          <CheckCircle2 className="w-12 h-12 text-white" />
        </motion.div>
        <h2 className="text-4xl font-serif font-bold text-primary mb-4 text-center">Order Confirmed!</h2>
        <p className="text-primary/60 mb-8 text-center max-w-md">
          Your Ayurvedic rituals are being prepared. You'll receive a confirmation email at <span className="text-primary font-bold">{formData.email}</span> shortly.
        </p>
        <div className="flex gap-4">
          <Link href="/shop">
            <Button variant="outline" className="rounded-full px-8 py-6 uppercase text-[10px] font-bold tracking-widest border-primary">Continue Shopping</Button>
          </Link>
          <Link href="/orders">
            <Button className="bg-primary text-white rounded-full px-8 py-6 uppercase text-[10px] font-bold tracking-widest">View Orders</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background pb-20">
      <Navbar />
      
      <div className="pt-32 container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Checkout Flow */}
          <div className="flex-1">
            {/* Steps Indicator */}
            <div className="flex items-center justify-between mb-16 max-w-xl mx-auto">
              {steps.map((step, idx) => (
                <div key={step.id} className="flex flex-col items-center gap-3 relative">
                  <div className={cn(
                    "w-14 h-14 rounded-full flex items-center justify-center transition-all duration-700 relative z-10",
                    currentStep >= idx ? 'bg-primary text-white shadow-2xl scale-110' : 'bg-muted text-muted-foreground'
                  )}>
                    <step.icon className="w-6 h-6" />
                  </div>
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-[0.2em]",
                    currentStep >= idx ? 'text-primary' : 'text-muted-foreground'
                  )}>{step.title}</span>
                  {idx < steps.length - 1 && (
                    <div className="absolute top-7 left-14 w-[120px] h-[2px] bg-border hidden sm:block">
                      <div className={cn(
                        "h-full bg-primary transition-all duration-700",
                        currentStep > idx ? 'w-full' : 'w-0'
                      )} />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {currentStep === 0 && (
                <motion.div
                  key="shipping"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="bg-card border border-border p-8 md:p-12 rounded-[2.5rem] luxury-shadow">
                    <div className="flex items-center gap-4 mb-10">
                      <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center">
                        <Truck className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-serif font-bold text-primary">Where shall we send your ritual?</h3>
                        <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold mt-1">Shipping Details</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="md:col-span-2">
                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-3 block">Email for Confirmation</label>
                        <Input 
                          name="email" 
                          placeholder="your@ritual.com" 
                          value={formData.email} 
                          onChange={handleInputChange}
                          className="bg-muted/30 border-border/50 rounded-2xl p-6 h-14 text-sm focus:bg-background transition-all"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-3 block">First Name</label>
                        <Input 
                          name="firstName" 
                          placeholder="Aria" 
                          value={formData.firstName} 
                          onChange={handleInputChange}
                          className="bg-muted/30 border-border/50 rounded-2xl p-6 h-14 text-sm focus:bg-background transition-all"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-3 block">Last Name</label>
                        <Input 
                          name="lastName" 
                          placeholder="Veda" 
                          value={formData.lastName} 
                          onChange={handleInputChange}
                          className="bg-muted/30 border-border/50 rounded-2xl p-6 h-14 text-sm focus:bg-background transition-all"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-3 block">Full Delivery Address</label>
                        <Input 
                          name="address" 
                          placeholder="Apt 4B, 88 Healing Garden St" 
                          value={formData.address} 
                          onChange={handleInputChange}
                          className="bg-muted/30 border-border/50 rounded-2xl p-6 h-14 text-sm focus:bg-background transition-all"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 1 && (
                <motion.div
                  key="payment"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="bg-card border border-border p-8 md:p-12 rounded-[2.5rem] luxury-shadow">
                    <div className="flex items-center gap-4 mb-10">
                      <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center">
                        <CreditCard className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-serif font-bold text-primary">Secure Payment Ritual</h3>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mt-1">Select your method</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="p-6 border-2 border-accent bg-accent/5 rounded-3xl flex items-center justify-between cursor-pointer group hover:bg-accent/10 transition-all">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-10 bg-white rounded-xl flex items-center justify-center border border-border/50 shadow-sm">
                            <span className="text-[10px] font-bold text-primary italic">Razorpay</span>
                          </div>
                          <div>
                            <p className="font-bold text-primary text-sm uppercase tracking-widest">Online Payment</p>
                            <p className="text-xs text-primary/60">Pay via Cards, UPI, or NetBanking</p>
                          </div>
                        </div>
                        <div className="w-6 h-6 rounded-full border-[6px] border-accent" />
                      </div>
                      <div className="p-6 border border-border rounded-3xl flex items-center justify-between cursor-not-allowed opacity-50 grayscale">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-10 bg-white rounded-xl flex items-center justify-center border border-border/50 shadow-sm">
                            <span className="text-[10px] font-bold text-primary">COD</span>
                          </div>
                          <div>
                            <p className="font-bold text-primary text-sm uppercase tracking-widest">Cash on Delivery</p>
                            <p className="text-xs text-primary/60">Temporarily unavailable for your PIN</p>
                          </div>
                        </div>
                        <div className="w-6 h-6 rounded-full border-2 border-border" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="review"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="bg-card border border-border p-8 md:p-12 rounded-[2.5rem] luxury-shadow">
                    <div className="flex items-center gap-4 mb-10">
                      <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-serif font-bold text-primary">Review Your Ritual</h3>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mt-1">Final confirmation</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4">Shipping To</h4>
                        <div className="bg-muted/30 p-6 rounded-2xl border border-border/50">
                          <p className="font-bold text-primary text-lg">{formData.firstName} {formData.lastName}</p>
                          <p className="text-sm text-primary/70 mt-1 leading-relaxed">{formData.address}</p>
                          <p className="text-xs text-primary/60 mt-4">{formData.email} • {formData.phone || 'No phone added'}</p>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4">Payment Journey</h4>
                        <div className="bg-muted/30 p-6 rounded-2xl border border-border/50">
                          <p className="font-bold text-primary text-lg">Razorpay Online</p>
                          <p className="text-sm text-primary/70 mt-1">256-bit Secure Encryption</p>
                          <div className="mt-6 flex items-center gap-2">
                            <ShieldCheck className="w-5 h-5 text-emerald-500" />
                            <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Verified Merchant</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-16 flex items-center justify-between">
              <button 
                onClick={() => currentStep > 0 && setCurrentStep(currentStep - 1)}
                className={cn(
                  "flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary/60 hover:text-primary transition-all",
                  currentStep === 0 ? "invisible" : "visible"
                )}
              >
                <ArrowLeft className="w-4 h-4" /> Go Back
              </button>
              <Button 
                onClick={handleNextStep}
                disabled={isProcessing}
                className="bg-primary text-white rounded-full px-16 py-8 text-xs font-bold uppercase tracking-[0.2em] group shadow-2xl hover:scale-105 active:scale-95 transition-all"
              >
                {isProcessing ? (
                  <span className="flex items-center gap-3">
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Finalizing Ritual...
                  </span>
                ) : currentStep === steps.length - 1 ? `Confirm Ritual (₹${getTotalPrice()})` : 'Continue Journey'}
                {!isProcessing && <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />}
              </Button>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <aside className="w-full lg:w-[400px]">
            <div className="bg-card border border-border rounded-[2.5rem] p-8 md:p-10 sticky top-32 luxury-shadow overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-accent" />
              <h3 className="text-2xl font-serif font-bold text-primary mb-10 flex items-center justify-between">
                Your Selection
                <span className="text-[10px] font-bold uppercase tracking-widest bg-muted px-3 py-1 rounded-full text-muted-foreground">{items.length} items</span>
              </h3>
              
              <div className="space-y-8 mb-10 max-h-[350px] overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-accent/20">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-5 group">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden bg-muted border border-border/50 flex-shrink-0 group-hover:scale-105 transition-transform">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-primary text-sm line-clamp-2 leading-tight group-hover:text-accent transition-colors">{item.name}</h4>
                      <div className="flex justify-between items-end mt-3">
                        <span className="text-[10px] font-bold text-primary/40 uppercase tracking-widest">Qty: {item.quantity}</span>
                        <span className="font-bold text-accent">₹{item.price * item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="space-y-5 border-t border-border/50 pt-8">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                  <span className="text-primary/40">Subtotal Journey</span>
                  <span className="text-primary">₹{getTotalPrice()}</span>
                </div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                  <span className="text-primary/40">Shipping Ritual</span>
                  <span className="text-emerald-500">Sacred Free Delivery</span>
                </div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                  <span className="text-primary/40">Taxes</span>
                  <span className="text-primary">Included</span>
                </div>
                <hr className="border-border border-dashed my-6" />
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] font-bold text-primary/40 uppercase tracking-[0.2em] mb-1">Total Ritual Value</p>
                    <p className="text-4xl font-bold text-accent tracking-tighter">₹{getTotalPrice()}</p>
                  </div>
                  <div className="text-right pb-1">
                    <p className="text-[8px] text-primary/30 uppercase tracking-widest font-bold">Guaranteed Purity</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 p-6 bg-emerald-500/5 rounded-3xl border border-emerald-500/10 flex items-start gap-4">
                <ShieldCheck className="w-6 h-6 text-emerald-500 flex-shrink-0" />
                <div>
                  <p className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest mb-1">Secure Checkout</p>
                  <p className="text-[10px] text-emerald-600/80 leading-relaxed">Your healing journey is protected with world-class security standards.</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
      
      <Footer />
    </main>
  );
};

export default CheckoutPage;

