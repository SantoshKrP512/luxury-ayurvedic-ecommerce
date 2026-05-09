'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useSession, signOut } from 'next-auth/react';
import { Search, ShoppingBag, Heart, User, Menu, X, Leaf, Globe, LogOut, Settings, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/store/cartStore';
import CartDrawer from './CartDrawer';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSwitcher } from './LanguageSwitcher';
import { cn } from '@/utils/cn';

const Navbar = () => {
  const { data: session } = useSession();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const pathname = usePathname();
  const { getTotalItems, setIsOpen } = useCartStore();
  const [cartCount, setCartCount] = useState(0);

  // Avoid hydration mismatch
  useEffect(() => {
    setCartCount(getTotalItems());
  }, [getTotalItems()]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled ? "py-4 glass luxury-shadow" : "py-6 bg-transparent"
        )}
      >
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Leaf className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-serif font-bold tracking-tighter text-primary">
              HERBAL<span className="text-accent">.</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={cn(
                  "text-xs font-bold uppercase tracking-[0.2em] hover:text-accent transition-colors relative group",
                  pathname === link.path ? "text-accent" : "text-primary"
                )}
              >
                {link.name}
                <span className={cn(
                  "absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full",
                  pathname === link.path ? "w-full" : "w-0"
                )} />
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button suppressHydrationWarning className="p-2 hover:text-accent transition-colors hidden lg:block">
              <Search className="w-5 h-5" />
            </button>
            <Link href="/wishlist" className="p-2 hover:text-accent transition-colors hidden sm:block relative">
              <Heart className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full animate-pulse" />
            </Link>
            <button 
              suppressHydrationWarning
              onClick={() => setIsOpen(true)}
              className="p-2 hover:text-accent transition-colors relative"
            >
              <ShoppingBag className="w-5 h-5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <div className="h-6 w-[1px] bg-border mx-2 hidden sm:block" />

            {session ? (
              <div className="relative">
                <button 
                  suppressHydrationWarning
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="w-10 h-10 rounded-full border-2 border-accent/20 overflow-hidden hover:border-accent transition-colors"
                >
                  <img src={session.user?.image || "https://avatar.vercel.sh/user"} alt="Avatar" className="w-full h-full object-cover" />
                </button>
                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-3 w-56 bg-card border border-border rounded-2xl shadow-2xl overflow-hidden py-2"
                    >
                      <div className="px-4 py-3 border-b border-border mb-2">
                        <p className="text-sm font-bold truncate">{session.user?.name}</p>
                        <p className="text-[10px] text-muted-foreground truncate uppercase tracking-widest">{session.user?.email}</p>
                      </div>
                      <Link href="/profile" className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted transition-colors">
                        <User className="w-4 h-4 text-accent" /> Profile
                      </Link>
                      <Link href="/orders" className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted transition-colors">
                        <ShoppingBag className="w-4 h-4 text-accent" /> My Orders
                      </Link>
                      <Link href="/admin" className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted transition-colors">
                        <Settings className="w-4 h-4 text-accent" /> Admin Panel
                      </Link>
                      <hr className="my-2 border-border" />
                      <button 
                        suppressHydrationWarning
                        onClick={() => signOut()}
                        className="w-full flex items-center gap-3 px-4 py-2 text-sm text-rose-500 hover:bg-rose-500/5 transition-colors"
                      >
                        <LogOut className="w-4 h-4" /> Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link href="/login" className="hidden sm:block">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-full px-6 text-xs uppercase tracking-widest font-bold">
                  Login
                </Button>
              </Link>
            )}
            
            <LanguageSwitcher />
            <ThemeToggle />

            <button
              suppressHydrationWarning
              className="md:hidden p-2 text-primary"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden fixed inset-0 top-[72px] bg-background z-40 overflow-hidden"
            >
              <div className="flex flex-col p-8 gap-8">
                {navLinks.map((link, idx) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Link
                      href={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-4xl font-serif font-bold text-foreground hover:text-accent transition-colors flex items-center justify-between group"
                    >
                      {link.name}
                      <ChevronRight className="w-8 h-8 text-accent opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
                    </Link>
                  </motion.div>
                ))}
                
                <hr className="border-border my-4" />
                
                <div className="space-y-6">
                  {session ? (
                    <motion.button 
                      suppressHydrationWarning
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      onClick={() => signOut()}
                      className="w-full text-left text-rose-500 text-xl font-bold flex items-center gap-3"
                    >
                      <LogOut className="w-6 h-6" /> Logout
                    </motion.button>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-serif text-foreground flex items-center gap-3">
                        <User className="w-6 h-6 text-accent" /> Login / Register
                      </Link>
                    </motion.div>
                  )}
                  
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="flex gap-4 pt-4"
                  >
                     <Button className="flex-1 rounded-2xl py-6 bg-accent text-white font-bold uppercase tracking-widest text-[10px]">
                       Start Healing
                     </Button>
                     <Button variant="outline" className="flex-1 rounded-2xl py-6 border-border text-foreground font-bold uppercase tracking-widest text-[10px]">
                       View Shop
                     </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      <CartDrawer />
    </>
  );
};

export default Navbar;

