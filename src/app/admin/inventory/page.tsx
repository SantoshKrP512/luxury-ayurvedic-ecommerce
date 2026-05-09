'use client';

import React from 'react';
import { AlertTriangle, Package, ArrowRight, RefreshCw, BarChart3, Search } from 'lucide-react';

const inventoryItems = [
  { id: 1, name: 'Ashwagandha Forte', sku: 'HB-ASH-001', stock: 12, threshold: 20, supplier: 'Green Herbs Co.', lastRestock: 'Apr 12, 2026' },
  { id: 2, name: 'Turmeric Gold', sku: 'HB-TUR-005', stock: 5, threshold: 15, supplier: 'Wellness India', lastRestock: 'Mar 30, 2026' },
  { id: 3, name: 'Brahmi Brain', sku: 'HB-BRA-002', stock: 0, threshold: 10, supplier: 'Nature Pure', lastRestock: 'Feb 15, 2026' },
  { id: 4, name: 'Amla Extract', sku: 'HB-AML-010', stock: 210, threshold: 30, supplier: 'Green Herbs Co.', lastRestock: 'May 05, 2026' },
];

const InventoryPage = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Stock Sanctuary</h1>
          <p className="text-muted-foreground mt-1">Monitor the flow of your Ayurvedic reserves and ingredients.</p>
        </div>
        <div className="flex gap-4">
           <button className="flex items-center gap-2 px-5 py-3 bg-muted/50 border border-border/50 rounded-xl text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-all">
            <BarChart3 className="w-4 h-4" />
            Stock Wisdom
          </button>
          <button className="flex items-center gap-2 px-6 py-4 bg-accent text-white rounded-xl font-bold hover:bg-accent/90 transition-all shadow-xl shadow-accent/20 w-fit uppercase tracking-widest text-[10px]">
            <RefreshCw className="w-5 h-5" />
            Update Reserves
          </button>
        </div>
      </div>

      {/* Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-8 bg-rose-500/5 border border-rose-500/10 rounded-[2rem] flex items-start gap-5 luxury-shadow">
          <div className="p-4 rounded-2xl bg-rose-500/10 text-rose-500 shadow-lg shadow-rose-500/5">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-foreground">Depleted Reserves</h4>
            <p className="text-muted-foreground text-sm mt-1 leading-relaxed">3 rituals have vanished from our stocks and require immediate re-creation.</p>
            <button className="text-rose-500 text-[10px] font-bold uppercase tracking-widest mt-6 flex items-center gap-2 hover:gap-4 transition-all">
              Restore Now <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="p-8 bg-amber-500/5 border border-amber-500/10 rounded-[2rem] flex items-start gap-5 luxury-shadow">
          <div className="p-4 rounded-2xl bg-amber-500/10 text-amber-500 shadow-lg shadow-amber-500/5">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-foreground">Fading Stocks</h4>
            <p className="text-muted-foreground text-sm mt-1 leading-relaxed">8 rituals are nearing their end. Prepare for replenishment soon.</p>
            <button className="text-amber-500 text-[10px] font-bold uppercase tracking-widest mt-6 flex items-center gap-2 hover:gap-4 transition-all">
              View Collection <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-[2.5rem] luxury-shadow overflow-hidden">
        <div className="p-8 border-b border-border">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search by SKU or Ritual Name..."
              className="w-full bg-muted/30 border border-border/50 rounded-2xl py-3 pl-12 pr-4 text-sm text-foreground focus:outline-none focus:ring-4 focus:ring-accent/5 focus:border-accent/50 transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-muted/30 text-muted-foreground text-[10px] font-bold uppercase tracking-[0.2em]">
                <th className="px-8 py-5">Ritual / SKU</th>
                <th className="px-8 py-5">Current Reserves</th>
                <th className="px-8 py-5">Min Threshold</th>
                <th className="px-8 py-5">Guardian Supplier</th>
                <th className="px-8 py-5">Last Replenished</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {inventoryItems.map((item) => (
                <tr key={item.id} className="hover:bg-muted/20 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex flex-col">
                      <span className="font-bold text-foreground text-sm group-hover:text-accent transition-colors">{item.name}</span>
                      <span className="text-[10px] text-muted-foreground font-mono mt-1 uppercase tracking-widest">{item.sku}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`text-sm font-bold ${
                      item.stock === 0 ? 'text-rose-500' : 
                      item.stock <= item.threshold ? 'text-amber-500' : 'text-emerald-500'
                    }`}>
                      {item.stock} units
                    </span>
                  </td>
                  <td className="px-8 py-6 text-xs text-muted-foreground font-bold">{item.threshold} units</td>
                  <td className="px-8 py-6 text-xs text-muted-foreground font-medium">{item.supplier}</td>
                  <td className="px-8 py-6 text-xs text-muted-foreground font-medium">{item.lastRestock}</td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      item.stock === 0 ? 'bg-rose-500/10 text-rose-500' : 
                      item.stock <= item.threshold ? 'bg-amber-500/10 text-amber-500' : 'bg-emerald-500/10 text-emerald-500'
                    }`}>
                      {item.stock === 0 ? 'Empty' : item.stock <= item.threshold ? 'Fading' : 'Abundant'}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="px-4 py-2 bg-accent/10 text-accent rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-accent hover:text-white transition-all shadow-lg shadow-accent/5">
                      Replenish
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InventoryPage;

