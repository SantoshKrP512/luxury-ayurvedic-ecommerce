'use client';

import React from 'react';
import { ShieldCheck, Leaf, FlaskConical, Rabbit } from 'lucide-react';

const badges = [
  { icon: Leaf, label: "100% Organic" },
  { icon: ShieldCheck, label: "Ayurvedic Certified" },
  { icon: Rabbit, label: "Cruelty Free" },
  { icon: FlaskConical, label: "Paraben Free" }
];

const TrustBadges = () => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-12 border-t border-b border-border my-12">
      {badges.map((badge, i) => (
        <div key={i} className="flex flex-col items-center text-center gap-3">
          <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center group hover:bg-accent transition-colors duration-500">
            <badge.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-500" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-primary/60">{badge.label}</span>
        </div>
      ))}
    </div>
  );
};

export default TrustBadges;

