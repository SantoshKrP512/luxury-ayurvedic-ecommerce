'use client';

import React from 'react';
import { Search, Filter, Download, MoreHorizontal, Eye, Package, Truck, CheckCircle, Clock } from 'lucide-react';

const orders = [
  { id: '#ORD-7821', customer: 'Sarah Johnson', email: 'sarah.j@example.com', amount: '$45.00', status: 'Delivered', date: 'May 08, 2026', method: 'Razorpay' },
  { id: '#ORD-7820', customer: 'Michael Chen', email: 'm.chen@example.com', amount: '$32.50', status: 'Processing', date: 'May 08, 2026', method: 'Cash on Delivery' },
  { id: '#ORD-7819', customer: 'Emma Wilson', email: 'emma.w@example.com', amount: '$28.00', status: 'Shipped', date: 'May 07, 2026', method: 'Razorpay' },
  { id: '#ORD-7818', customer: 'David Ross', email: 'd.ross@example.com', amount: '$19.99', status: 'Pending', date: 'May 07, 2026', method: 'Razorpay' },
  { id: '#ORD-7817', customer: 'Elena Rodriguez', email: 'elena.r@example.com', amount: '$124.00', status: 'Cancelled', date: 'May 06, 2026', method: 'Razorpay' },
];

const OrdersPage = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Sacred Orders</h1>
          <p className="text-muted-foreground mt-1">Track and manage the journey of every ritual purchase.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-4 bg-muted/50 border border-border/50 rounded-xl font-bold hover:bg-muted transition-all w-fit uppercase tracking-widest text-[10px] text-muted-foreground hover:text-foreground">
          <Download className="w-5 h-5" />
          Export Rituals (CSV)
        </button>
      </div>

      {/* Order Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Pending', count: '12', icon: Clock, color: 'text-amber-500', bg: 'bg-amber-500/10' },
          { label: 'Processing', count: '08', icon: Package, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'Shipped', count: '24', icon: Truck, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
          { label: 'Cancelled', count: '03', icon: CheckCircle, color: 'text-rose-500', bg: 'bg-rose-500/10' },
        ].map((item) => (
          <div key={item.label} className="p-6 bg-card border border-border rounded-[2rem] flex items-center gap-5 luxury-shadow">
            <div className={`p-4 rounded-2xl ${item.bg} ${item.color}`}>
              <item.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">{item.label}</p>
              <h4 className="text-2xl font-bold text-foreground mt-1">{item.count}</h4>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border rounded-[2.5rem] luxury-shadow overflow-hidden">
        {/* Table Filters */}
        <div className="p-8 border-b border-border flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search by Order ID or Customer..."
              className="w-full bg-muted/30 border border-border/50 rounded-2xl py-3 pl-12 pr-4 text-sm text-foreground focus:outline-none focus:ring-4 focus:ring-accent/5 focus:border-accent/50 transition-all"
            />
          </div>
          <div className="flex items-center gap-4">
             <select className="bg-muted/50 border border-border/50 rounded-2xl px-5 py-3 text-[10px] font-bold uppercase tracking-widest text-muted-foreground focus:outline-none hover:bg-muted transition-all">
              <option>All Status</option>
              <option>Pending</option>
              <option>Shipped</option>
              <option>Delivered</option>
              <option>Cancelled</option>
            </select>
            <button className="p-3 bg-muted/50 border border-border/50 rounded-2xl text-muted-foreground hover:text-foreground hover:bg-muted transition-all">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-muted/30 text-muted-foreground text-[10px] font-bold uppercase tracking-[0.2em]">
                <th className="px-8 py-5">Order ID</th>
                <th className="px-8 py-5">Customer Path</th>
                <th className="px-8 py-5">Ritual Value</th>
                <th className="px-8 py-5">Sacred Date</th>
                <th className="px-8 py-5">Gateway</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-muted/20 transition-colors group">
                  <td className="px-8 py-6 text-sm font-bold text-foreground">{order.id}</td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col">
                      <span className="font-bold text-foreground text-sm group-hover:text-accent transition-colors">{order.customer}</span>
                      <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest mt-0.5">{order.email}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-sm font-bold text-foreground">{order.amount}</td>
                  <td className="px-8 py-6 text-xs text-muted-foreground font-medium">{order.date}</td>
                  <td className="px-8 py-6 text-xs text-muted-foreground font-bold uppercase tracking-widest">{order.method}</td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      order.status === 'Delivered' ? 'bg-emerald-500/10 text-emerald-500' :
                      order.status === 'Processing' ? 'bg-blue-500/10 text-blue-500' :
                      order.status === 'Shipped' ? 'bg-purple-500/10 text-purple-500' :
                      order.status === 'Pending' ? 'bg-amber-500/10 text-amber-500' :
                      'bg-rose-500/10 text-rose-500'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="p-3 bg-muted/50 hover:bg-accent/10 hover:text-accent rounded-2xl transition-all group-hover:scale-110">
                      <Eye className="w-5 h-5" />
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

export default OrdersPage;

