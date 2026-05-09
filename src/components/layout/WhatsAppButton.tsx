"use client";

import React from "react";
import { motion } from "framer-motion";
import { PhoneIcon as WhatsApp } from "lucide-react";

export function WhatsAppButton() {
  const phoneNumber = "911234567890"; // Example number
  const message = "Namaste! I'm interested in Herbal Essentials products. Can you help me?";
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-24 right-6 z-40 w-14 h-14 bg-[#25D366] text-white rounded-full shadow-xl flex items-center justify-center hover:bg-[#128C7E] transition-colors"
      aria-label="Contact on WhatsApp"
    >
      <WhatsApp className="w-7 h-7" />
    </motion.a>
  );
}

