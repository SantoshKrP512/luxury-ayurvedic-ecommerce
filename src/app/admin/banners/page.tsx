'use client';

import React from 'react';
import { Plus, Image as ImageIcon, Trash2, Edit2, Eye, Layout, Move } from 'lucide-react';

const banners = [
  { id: 1, title: 'Summer Wellness Sale', type: 'Hero Main', status: 'Active', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecee?q=80&w=2070' },
  { id: 2, title: 'New Ashwagandha Range', type: 'Featured Grid', status: 'Active', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=2042' },
  { id: 3, title: 'Organic Skincare Promo', type: 'Sidebar Banner', status: 'Inactive', image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=2070' },
];

const BannersPage = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Celestial Visuals</h1>
          <p className="text-muted-foreground mt-1">Design and schedule the visual aura of your sanctuary.</p>
        </div>
        <button suppressHydrationWarning className="flex items-center gap-2 px-6 py-4 bg-accent text-white rounded-xl font-bold hover:bg-accent/90 transition-all shadow-xl shadow-accent/20 w-fit uppercase tracking-widest text-[10px]">
          <Plus className="w-5 h-5" />
          Create New Aura
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {banners.map((banner) => (
          <div key={banner.id} className="group bg-card border border-border rounded-[2rem] luxury-shadow overflow-hidden hover:border-accent/30 transition-all">
            <div className="relative aspect-video overflow-hidden">
              <img src={banner.image} alt={banner.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-6">
                 <div className="flex gap-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <button suppressHydrationWarning className="p-3 bg-white/10 backdrop-blur-md rounded-2xl text-white hover:bg-accent transition-all"><Edit2 className="w-4 h-4" /></button>
                    <button suppressHydrationWarning className="p-3 bg-white/10 backdrop-blur-md rounded-2xl text-white hover:bg-accent transition-all"><Eye className="w-4 h-4" /></button>
                    <button suppressHydrationWarning className="p-3 bg-rose-500/20 backdrop-blur-md rounded-2xl text-rose-500 hover:bg-rose-500 transition-all hover:text-white"><Trash2 className="w-4 h-4" /></button>
                 </div>
              </div>
              <div className="absolute top-6 right-6">
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-md border ${
                  banner.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-muted/20 text-muted-foreground border-border'
                }`}>
                  {banner.status}
                </span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-bold text-foreground text-lg leading-tight group-hover:text-accent transition-colors">{banner.title}</h4>
                  <p className="text-[10px] font-bold text-muted-foreground mt-2 flex items-center gap-2 uppercase tracking-[0.2em]">
                    <Layout className="w-3 h-3 text-accent" /> {banner.type}
                  </p>
                </div>
                <button suppressHydrationWarning className="p-2 text-muted-foreground hover:text-foreground transition-all">
                  <Move className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Add New Placeholder */}
        <button suppressHydrationWarning className="aspect-video bg-muted/20 border-2 border-dashed border-border rounded-[2rem] flex flex-col items-center justify-center gap-4 text-muted-foreground hover:text-accent hover:border-accent/50 hover:bg-accent/5 transition-all group">
          <div className="p-4 bg-muted/50 rounded-2xl group-hover:scale-110 transition-transform">
            <ImageIcon className="w-8 h-8" />
          </div>
          <span className="text-xs font-bold uppercase tracking-[0.2em]">Upload New Aura</span>
        </button>
      </div>

      <div className="p-8 bg-card border border-border rounded-[2.5rem] luxury-shadow">
         <h3 className="text-lg font-bold text-foreground mb-6 uppercase tracking-widest">Ritual Schedule</h3>
         <div className="space-y-4">
            <div className="flex items-center gap-6 p-6 bg-muted/30 rounded-[1.5rem] border border-border/50 hover:border-accent/30 transition-all group">
               <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center text-accent font-bold text-xl group-hover:scale-110 transition-transform shadow-lg shadow-accent/5">1</div>
               <div className="flex-1">
                  <p className="text-sm font-bold text-foreground uppercase tracking-widest">Main Sanctuary Slider</p>
                  <p className="text-xs text-muted-foreground mt-1.5 font-medium leading-relaxed">Presenting 3 active auras in divine rotation (5s interval)</p>
               </div>
               <button suppressHydrationWarning className="text-[10px] font-bold text-accent hover:underline uppercase tracking-[0.2em]">Configure Path</button>
            </div>
         </div>
      </div>
    </div>
  );
};

export default BannersPage;

