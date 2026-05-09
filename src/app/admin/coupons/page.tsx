'use client';

import React from 'react';
import { Plus, Ticket, Calendar, TrendingUp, Search, Trash2 } from 'lucide-react';

const coupons = [
  { id: 1, code: 'HERBAL20', discount: '20%', type: 'Percentage', usage: '154 / 500', expiry: 'May 30, 2026', status: 'Active' },
  { id: 2, code: 'WELCOME50', discount: '$50', type: 'Fixed Amount', usage: '82 / Unlimited', expiry: 'Dec 31, 2026', status: 'Active' },
  { id: 3, code: 'SUMMER_SALE', discount: '15%', type: 'Percentage', usage: '320 / 1000', expiry: 'Aug 15, 2026', status: 'Active' },
  { id: 4, code: 'EXPIRED_DEAL', discount: '30%', type: 'Percentage', usage: '500 / 500', expiry: 'May 01, 2026', status: 'Expired' },
];

const CouponsPage = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Sacred Blessings</h1>
          <p className="text-muted-foreground mt-1">Create and manage divine discount codes for your sanctuary.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-4 bg-accent text-white rounded-xl font-bold hover:bg-accent/90 transition-all shadow-xl shadow-accent/20 w-fit uppercase tracking-widest text-[10px]">
          <Plus className="w-5 h-5" />
          Create New Blessing
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Active Blessings', value: '12', icon: Ticket, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
          { label: 'Total Claims', value: '1,452', icon: TrendingUp, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'Revenue Saved', value: '₹42,500', icon: Calendar, color: 'text-amber-500', bg: 'bg-amber-500/10' },
          { label: 'Conversion Lift', value: '+15%', icon: TrendingUp, color: 'text-purple-500', bg: 'bg-purple-500/10' },
        ].map((stat) => (
          <div key={stat.label} className="p-8 bg-card border border-border rounded-[2rem] luxury-shadow group hover:border-accent/30 transition-all">
             <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
               <stat.icon className="w-6 h-6" />
             </div>
             <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">{stat.label}</p>
             <h4 className="text-3xl font-bold text-foreground mt-2">{stat.value}</h4>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border rounded-[2.5rem] luxury-shadow overflow-hidden">
        <div className="p-8 border-b border-border">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search blessing codes..."
              className="w-full bg-muted/30 border border-border/50 rounded-2xl py-3 pl-12 pr-4 text-sm text-foreground focus:outline-none focus:ring-4 focus:ring-accent/5 focus:border-accent/50 transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-muted/30 text-muted-foreground text-[10px] font-bold uppercase tracking-[0.2em]">
                <th className="px-8 py-5">Blessing Code</th>
                <th className="px-8 py-5">Value</th>
                <th className="px-8 py-5">Ritual Type</th>
                <th className="px-8 py-5">Usage Path</th>
                <th className="px-8 py-5">Expiry Date</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {coupons.map((coupon) => (
                <tr key={coupon.id} className="hover:bg-muted/20 transition-colors group">
                  <td className="px-8 py-6">
                    <span className="font-mono font-bold text-accent bg-accent/10 px-3 py-1.5 rounded-xl border border-accent/20 uppercase tracking-widest text-xs">
                      {coupon.code}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-sm font-bold text-foreground">{coupon.discount}</td>
                  <td className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-muted-foreground">{coupon.type}</td>
                  <td className="px-8 py-6 text-sm text-muted-foreground">
                    <div className="flex flex-col gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest">{coupon.usage}</span>
                      <div className="w-32 h-1.5 bg-muted rounded-full overflow-hidden border border-border/50">
                        <div className="h-full bg-accent shadow-[0_0_10px_rgba(var(--accent),0.3)]" style={{ width: '40%' }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-xs text-muted-foreground font-medium">{coupon.expiry}</td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      coupon.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
                    }`}>
                      {coupon.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="p-3 bg-muted/50 hover:bg-rose-500/10 hover:text-rose-500 rounded-2xl transition-all group-hover:scale-110">
                      <Trash2 className="w-4 h-4" />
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

export default CouponsPage;

