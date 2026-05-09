'use client';

import React from 'react';
import { Search, Globe, Tag, LineChart, Save, RefreshCw } from 'lucide-react';

const SEOPage = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Digital Presence</h1>
          <p className="text-muted-foreground mt-1">Optimize your sanctuary's visibility across the global digital web.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-4 bg-accent text-white rounded-xl font-bold hover:bg-accent/90 transition-all shadow-xl shadow-accent/20 w-fit uppercase tracking-widest text-[10px]">
          <Save className="w-5 h-5" />
          Manifest Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - General Settings */}
        <div className="lg:col-span-2 space-y-8">
          <div className="p-8 bg-card border border-border rounded-[2.5rem] luxury-shadow">
            <h3 className="text-lg font-bold text-foreground mb-8 flex items-center gap-3">
              <Globe className="w-6 h-6 text-accent" /> Universal Meta Essence
            </h3>
            <div className="space-y-6">
              <div>
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-3 block">Sanctuary Title</label>
                <input 
                  type="text" 
                  defaultValue="Herbal Essentials | Premium Ayurvedic Wellness"
                  className="w-full bg-muted/30 border border-border/50 rounded-2xl py-4 px-5 text-sm text-foreground focus:outline-none focus:ring-4 focus:ring-accent/5 focus:border-accent/50 transition-all font-medium"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-3 block">Essence Description</label>
                <textarea 
                  rows={4}
                  defaultValue="Discover the power of nature with Herbal Essentials. High-quality Ayurvedic supplements and wellness products for a balanced life."
                  className="w-full bg-muted/30 border border-border/50 rounded-2xl py-4 px-5 text-sm text-foreground focus:outline-none focus:ring-4 focus:ring-accent/5 focus:border-accent/50 transition-all resize-none font-medium leading-relaxed"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-3 block">Sacred Keywords (Comma separated)</label>
                <input 
                  type="text" 
                  defaultValue="ayurveda, herbal, supplements, wellness, health, organic"
                  className="w-full bg-muted/30 border border-border/50 rounded-2xl py-4 px-5 text-sm text-foreground focus:outline-none focus:ring-4 focus:ring-accent/5 focus:border-accent/50 transition-all font-medium"
                />
              </div>
            </div>
          </div>

          <div className="p-8 bg-card border border-border rounded-[2.5rem] luxury-shadow">
            <h3 className="text-lg font-bold text-foreground mb-8 flex items-center gap-3">
              <Tag className="w-6 h-6 text-primary" /> Pathfinding & Guardians
            </h3>
            <div className="flex items-center justify-between p-6 bg-muted/30 border border-border/50 rounded-2xl">
              <div>
                <p className="text-sm font-bold text-foreground uppercase tracking-widest">Sitemap Generation</p>
                <p className="text-xs text-muted-foreground mt-1.5 font-medium">Automatically update sitemap.xml on ritual changes.</p>
              </div>
              <div className="w-14 h-7 bg-accent rounded-full relative cursor-pointer shadow-lg shadow-accent/20">
                <div className="absolute right-1.5 top-1.5 w-4 h-4 bg-white rounded-full shadow-sm"></div>
              </div>
            </div>
            <div className="mt-6 flex gap-4">
              <button className="text-[10px] font-bold text-muted-foreground hover:text-accent flex items-center gap-2 uppercase tracking-widest transition-colors">
                <RefreshCw className="w-4 h-4" /> Regenerate Sacred Map
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - Stats/Preview */}
        <div className="space-y-8">
          <div className="p-8 bg-card border border-border rounded-[2.5rem] luxury-shadow">
            <h3 className="text-lg font-bold text-foreground mb-8 flex items-center gap-3">
              <LineChart className="w-6 h-6 text-amber-500" /> SEO Vitality
            </h3>
            <div className="text-center py-6">
              <div className="relative inline-flex items-center justify-center">
                <svg className="w-40 h-40 transform -rotate-90">
                  <circle className="text-muted" strokeWidth="10" stroke="currentColor" fill="transparent" r="70" cx="80" cy="80" />
                  <circle className="text-accent" strokeWidth="10" strokeDasharray="439.8" strokeDashoffset="65.9" strokeLinecap="round" stroke="currentColor" fill="transparent" r="70" cx="80" cy="80" />
                </svg>
                <span className="absolute text-4xl font-serif font-bold text-foreground">85%</span>
              </div>
              <p className="text-accent text-[10px] font-bold mt-6 uppercase tracking-[0.2em]">High Vitality Score</p>
            </div>
            <div className="space-y-4 mt-6">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest">
                <span className="text-muted-foreground">Mobile Intuition</span>
                <span className="text-emerald-500">100%</span>
              </div>
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest">
                <span className="text-muted-foreground">Celestial Speed</span>
                <span className="text-emerald-500">92%</span>
              </div>
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest">
                <span className="text-muted-foreground">Broken Links</span>
                <span className="text-rose-500">2 Found</span>
              </div>
            </div>
          </div>

          <div className="p-8 bg-card border border-border rounded-[2.5rem] luxury-shadow">
            <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-6">Oracle Preview</h3>
            <div className="bg-white p-6 rounded-2xl space-y-2 shadow-inner">
              <p className="text-[#1a0dab] text-lg font-medium hover:underline cursor-pointer truncate">
                Herbal Essentials | Premium Ayurvedic Wellness
              </p>
              <p className="text-[#006621] text-xs truncate">
                https://herbalessentials.com
              </p>
              <p className="text-[#545454] text-xs line-clamp-3 leading-relaxed">
                Discover the power of nature with Herbal Essentials. High-quality Ayurvedic supplements and wellness products for a balanced life.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SEOPage;

