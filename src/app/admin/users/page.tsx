'use client';

import React from 'react';
import { Search, UserPlus, Mail, Phone, MapPin, MoreVertical, ShieldCheck, UserX } from 'lucide-react';

const users = [
  { id: 1, name: 'Sarah Johnson', email: 'sarah.j@example.com', phone: '+1 234 567 8901', location: 'London, UK', orders: 12, joined: 'Jan 2024', status: 'Active' },
  { id: 2, name: 'Michael Chen', email: 'm.chen@example.com', phone: '+1 234 567 8902', location: 'New York, USA', orders: 5, joined: 'Feb 2024', status: 'Active' },
  { id: 3, name: 'Emma Wilson', email: 'emma.w@example.com', phone: '+1 234 567 8903', location: 'Berlin, Germany', orders: 24, joined: 'Dec 2023', status: 'Blocked' },
  { id: 4, name: 'David Ross', email: 'd.ross@example.com', phone: '+1 234 567 8904', location: 'Toronto, Canada', orders: 2, joined: 'Mar 2024', status: 'Active' },
];

const UsersPage = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Sanctuary Seekers</h1>
          <p className="text-muted-foreground mt-1">Manage and connect with your community of Ayurvedic enthusiasts.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-4 bg-accent text-white rounded-xl font-bold hover:bg-accent/90 transition-all shadow-xl shadow-accent/20 w-fit uppercase tracking-widest text-[10px]">
          <UserPlus className="w-5 h-5" />
          Onboard Seeker
        </button>
      </div>

      <div className="bg-card border border-border rounded-[2.5rem] luxury-shadow overflow-hidden">
        <div className="p-8 border-b border-border">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search by name, email or location..."
              className="w-full bg-muted/30 border border-border/50 rounded-2xl py-3 pl-12 pr-4 text-sm text-foreground focus:outline-none focus:ring-4 focus:ring-accent/5 focus:border-accent/50 transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-muted/30 text-muted-foreground text-[10px] font-bold uppercase tracking-[0.2em]">
                <th className="px-8 py-5">Seeker Profile</th>
                <th className="px-8 py-5">Contact Channels</th>
                <th className="px-8 py-5">Origin</th>
                <th className="px-8 py-5">Ritual Count</th>
                <th className="px-8 py-5">Commencement</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-muted/20 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent font-bold text-lg group-hover:scale-110 transition-transform">
                        {user.name.charAt(0)}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-foreground text-sm group-hover:text-accent transition-colors">{user.name}</span>
                        <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest mt-0.5">{user.email}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col gap-1.5">
                       <span className="text-[10px] font-bold text-muted-foreground flex items-center gap-2 uppercase tracking-widest"><Phone className="w-3 h-3 text-accent" /> {user.phone}</span>
                       <span className="text-[10px] font-bold text-muted-foreground flex items-center gap-2 uppercase tracking-widest"><Mail className="w-3 h-3 text-accent" /> {user.email}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-xs text-muted-foreground font-bold uppercase tracking-widest">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3 h-3 text-accent" /> {user.location}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-sm font-bold text-foreground">{user.orders} Rituals</td>
                  <td className="px-8 py-6 text-xs text-muted-foreground font-medium">{user.joined}</td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      user.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                       <button title="Verify Account" className="p-2.5 bg-muted/50 hover:bg-emerald-500/10 hover:text-emerald-500 rounded-xl transition-all text-muted-foreground">
                        <ShieldCheck className="w-4 h-4" />
                      </button>
                      <button title="Block User" className="p-2.5 bg-muted/50 hover:bg-rose-500/10 hover:text-rose-500 rounded-xl transition-all text-muted-foreground">
                        <UserX className="w-4 h-4" />
                      </button>
                      <button className="p-2.5 bg-muted/50 hover:bg-muted rounded-xl transition-all text-muted-foreground">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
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

export default UsersPage;

