'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Users, 
  Ticket, 
  Warehouse, 
  Search, 
  Image as ImageIcon,
  ChevronRight,
  LogOut
} from 'lucide-react';
import { cn } from '@/utils/cn';
import { signOut } from 'next-auth/react';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/admin' },
  { icon: Package, label: 'Products', href: '/admin/products' },
  { icon: ShoppingBag, label: 'Orders', href: '/admin/orders' },
  { icon: Users, label: 'Customers', href: '/admin/users' },
  { icon: Ticket, label: 'Coupons', href: '/admin/coupons' },
  { icon: Warehouse, label: 'Inventory', href: '/admin/inventory' },
  { icon: Search, label: 'SEO Management', href: '/admin/seo' },
  { icon: ImageIcon, label: 'Banners', href: '/admin/banners' },
];

const Sidebar = () => {
  const pathname = usePathname();

  const handleLogout = () => {
    signOut({ callbackUrl: '/login' });
  };

  return (
    <div className="flex flex-col h-full bg-card border-r border-border w-64 fixed left-0 top-0 z-50">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <span className="text-white font-bold text-xl">H</span>
          </div>
          <span className="text-xl font-serif font-bold text-foreground tracking-tight">
            Herbal<span className="text-accent">Admin</span>
          </span>
        </Link>
      </div>

      <nav className="flex-1 px-4 space-y-1 mt-4">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center justify-between px-3 py-3 rounded-xl transition-all duration-300 relative overflow-hidden",
                isActive 
                  ? "text-primary bg-primary/10" 
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              <div className="flex items-center gap-3 z-10">
                <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "group-hover:text-primary")} />
                <span className="text-sm font-bold uppercase tracking-widest text-[10px]">{item.label}</span>
              </div>
              
              {isActive && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute left-0 w-1 h-6 bg-primary rounded-r-full"
                />
              )}
              
              <ChevronRight className={cn(
                "w-4 h-4 transition-transform duration-300",
                isActive ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
              )} />
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-border">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-3 w-full text-muted-foreground hover:text-rose-500 hover:bg-rose-500/5 rounded-xl transition-all duration-300"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-xs font-bold uppercase tracking-widest">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;

