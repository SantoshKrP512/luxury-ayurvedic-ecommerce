'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight,
  Clock
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { name: 'Jan', sales: 4000 },
  { name: 'Feb', sales: 3000 },
  { name: 'Mar', sales: 5000 },
  { name: 'Apr', sales: 4500 },
  { name: 'May', sales: 6000 },
  { name: 'Jun', sales: 5500 },
  { name: 'Jul', sales: 7000 },
];

const stats = [
  { label: 'Total Revenue', value: '$124,563', change: '+12.5%', icon: DollarSign, positive: true },
  { label: 'Active Users', value: '2,450', change: '+18.2%', icon: Users, positive: true },
  { label: 'Total Orders', value: '1,280', change: '-3.1%', icon: ShoppingBag, positive: false },
  { label: 'Conversion Rate', value: '4.8%', change: '+0.5%', icon: TrendingUp, positive: true },
];

const recentOrders = [
  { id: '#ORD-7821', customer: 'Sarah Johnson', product: 'Ashwagandha Forte', amount: '$45.00', status: 'Delivered', date: '2 mins ago' },
  { id: '#ORD-7820', customer: 'Michael Chen', product: 'Turmeric Gold', amount: '$32.50', status: 'Processing', date: '15 mins ago' },
  { id: '#ORD-7819', customer: 'Emma Wilson', product: 'Brahmi Brain', amount: '$28.00', status: 'Shipped', date: '1 hour ago' },
  { id: '#ORD-7818', customer: 'David Ross', product: 'Amla Extract', amount: '$19.99', status: 'Pending', date: '3 hours ago' },
];

const DashboardPage = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return (
    <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="space-y-10 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-serif font-bold text-foreground">Celestial Insights</h1>
          <p className="text-muted-foreground mt-2 text-lg">Welcome back, Guardian of Wellness. Here is the pulse of your sanctuary.</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="px-6 py-4 bg-muted/50 border border-border/50 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-all">
            Download Wisdom (CSV)
          </button>
          <button className="px-6 py-4 bg-accent text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-accent/90 transition-all shadow-xl shadow-accent/20">
            Create New Ritual
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-8 bg-card border border-border rounded-[2.5rem] luxury-shadow group hover:border-accent/30 transition-all"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="p-4 bg-accent/10 rounded-2xl group-hover:scale-110 transition-transform">
                <stat.icon className="w-6 h-6 text-accent" />
              </div>
              <div className={cn(
                "flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                stat.positive ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
              )}>
                {stat.change}
                {stat.positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
              </div>
            </div>
            <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-3xl font-bold text-foreground mt-2">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-2 p-10 bg-card border border-border rounded-[3rem] luxury-shadow"
        >
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-xl font-bold text-foreground uppercase tracking-widest">Ritual Prosperity</h3>
              <p className="text-muted-foreground text-xs mt-1">Growth of the sanctuary's influence over time.</p>
            </div>
            <select className="bg-muted/50 border border-border/50 rounded-2xl px-5 py-3 text-[10px] font-bold uppercase tracking-widest text-muted-foreground focus:outline-none hover:bg-muted transition-all">
              <option>Past 7 Moon Cycles</option>
              <option>Past 30 Moon Cycles</option>
              <option>Full Solar Year</option>
            </select>
          </div>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" strokeOpacity={0.5} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontWeight: 700 }} 
                  dy={15}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontWeight: 700 }}
                  dx={-10}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))', 
                    borderRadius: '24px',
                    padding: '16px',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.1)'
                  }}
                  itemStyle={{ color: 'hsl(var(--accent))', fontWeight: 700, fontSize: '14px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="hsl(var(--accent))" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorSales)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Recent Activity / Orders */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="p-10 bg-card border border-border rounded-[3rem] luxury-shadow"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-foreground uppercase tracking-widest">Recent Journeys</h3>
            <button className="text-[10px] font-bold text-accent hover:underline uppercase tracking-widest">See All Rituals</button>
          </div>
          <div className="space-y-8">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center gap-5 group">
                <div className="w-14 h-14 bg-muted/50 rounded-[1.25rem] border border-border/50 flex items-center justify-center group-hover:bg-accent/10 group-hover:border-accent/20 transition-all duration-300">
                  <ShoppingBag className="w-6 h-6 text-muted-foreground group-hover:text-accent" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-foreground truncate group-hover:text-accent transition-colors">{order.customer}</p>
                    <span className="text-[10px] font-bold text-muted-foreground flex items-center gap-1.5 uppercase tracking-widest">
                      <Clock className="w-3.5 h-3.5 text-accent" /> {order.date}
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-muted-foreground mt-1 uppercase tracking-widest">{order.product} • {order.amount}</p>
                </div>
                <div className="text-right">
                   <span className={cn(
                     "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm",
                     order.status === 'Delivered' ? "bg-emerald-500/10 text-emerald-500" : 
                     order.status === 'Processing' ? "bg-amber-500/10 text-amber-500" :
                     "bg-blue-500/10 text-blue-500"
                   )}>
                     {order.status}
                   </span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 p-6 bg-accent/5 border border-accent/10 rounded-[2rem] flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-accent text-white rounded-xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold text-foreground uppercase tracking-widest">Growth Phase</p>
            </div>
            <p className="text-[10px] font-bold text-accent uppercase tracking-widest">+24% Today</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardPage;

