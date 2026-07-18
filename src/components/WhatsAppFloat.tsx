"use client";

import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  // Pre-filled message for local interior inquiries
  const whatsappNumber = "919054792748";
  const message = encodeURIComponent(
    "Hello SP Creative Home Interior, I would like to inquire about interior design services for my space."
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center bg-[#25D366] text-white p-4 shadow-lg hover:shadow-xl transition-shadow duration-300"
      style={{ borderRadius: "50%" }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
        delay: 1.5,
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Chat on WhatsApp"
    >
      {/* Decorative pulse glow */}
      <span className="absolute inset-0 rounded-full bg-[#25D366]/30 animate-ping -z-10" />
      <MessageCircle size={24} className="fill-current" />
    </motion.a>
  );
}
