"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Gift, Copy, Check, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "react-hot-toast";

export function ReferralSection({ userPoints = 250, referralCode = "HERBAL-RAJ-123" }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    toast.success("Referral code copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-card rounded-2xl border border-border shadow-sm">
      {/* Loyalty Points */}
      <div className="flex flex-col justify-between p-6 bg-primary/5 rounded-xl border border-primary/10">
        <div>
          <div className="flex items-center gap-2 text-primary mb-2">
            <Award className="w-5 h-5" />
            <span className="font-bold uppercase tracking-wider text-xs">Loyalty Rewards</span>
          </div>
          <h3 className="text-3xl font-serif font-bold text-primary mb-1">{userPoints}</h3>
          <p className="text-sm text-muted-foreground">Available Reward Points</p>
        </div>
        <div className="mt-6">
          <p className="text-xs text-muted-foreground mb-3 italic">
            You're just 50 points away from a ₹100 discount!
          </p>
          <Button variant="outline" className="w-full rounded-full border-primary text-primary hover:bg-primary hover:text-white">
            Redeem Points
          </Button>
        </div>
      </div>

      {/* Referral System */}
      <div className="flex flex-col justify-between p-6 bg-accent/5 rounded-xl border border-accent/10">
        <div>
          <div className="flex items-center gap-2 text-accent mb-2">
            <Gift className="w-5 h-5" />
            <span className="font-bold uppercase tracking-wider text-xs">Refer & Earn</span>
          </div>
          <h3 className="text-xl font-serif font-bold text-primary mb-1">Give ₹200, Get ₹200</h3>
          <p className="text-sm text-muted-foreground">Share your code with friends and earn rewards on their first purchase.</p>
        </div>
        
        <div className="mt-6">
          <div className="flex items-center gap-2 p-2 bg-background border border-dashed border-accent/50 rounded-lg">
            <code className="flex-1 text-center font-mono font-bold text-accent uppercase">{referralCode}</code>
            <button
              onClick={copyToClipboard}
              className="p-2 hover:bg-accent/10 rounded-md transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4 text-accent" />}
            </button>
          </div>
          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <Users className="w-3 h-3" />
              <span>3 Friends Joined</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

