'use client';

import React from 'react';
import { Bell, Search, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSession } from 'next-auth/react';

const Navbar = () => {
  const { data: session } = useSession();
  const user = session?.user;

  return (
    <header className="h-20 bg-card/80 backdrop-blur-md border-b border-border sticky top-0 z-40 px-8 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="relative w-full group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-accent transition-colors" />
          <input 
            type="text" 
            placeholder="Search analytics, products, orders..."
            className="w-full bg-muted/50 border border-border/50 rounded-xl py-2.5 pl-10 pr-4 text-sm text-foreground focus:outline-none focus:ring-4 focus:ring-accent/5 focus:border-accent/50 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-all relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-accent rounded-full border-2 border-card"></span>
        </button>
        
        <div className="h-8 w-px bg-border mx-2"></div>
        
        <div className="flex items-center gap-3 pl-2">
          <div className="text-right hidden md:block">
            <p className="text-sm font-bold text-foreground leading-none">{user?.name || 'Admin User'}</p>
            <p className="text-[10px] text-muted-foreground mt-1 uppercase tracking-widest font-bold">
              {(user as any)?.role === 'admin' ? 'Super Admin' : 'Staff'}
            </p>
          </div>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 bg-accent/10 border border-accent/20 rounded-xl flex items-center justify-center cursor-pointer overflow-hidden shadow-lg shadow-accent/5"
          >
            {user?.image ? (
              <img src={user.image} alt={user.name || ''} className="w-full h-full object-cover" />
            ) : (
              <User className="w-6 h-6 text-accent" />
            )}
          </motion.div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

