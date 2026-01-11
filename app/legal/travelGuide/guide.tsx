"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function TravelGuideBanner() {
  return (
    <motion.section
      initial={{ opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="
        relative w-full
        h-[420px] sm:h-[500px] md:h-[450px] lg:h-[500px]
        overflow-hidden
        mt-16 lg:mt-20
        z-10
      "
    >
      {/* BG IMAGE */}
      <Image
        src="/legal/guide.png"
        alt="Travel Guide Banner"
        fill
        priority
        className="object-cover"
      />

      {/* DARK OVERLAY */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"
      />

      {/* TITLE */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <h1 className="text-white text-[28px] sm:text-[36px] md:text-[44px] lg:text-[52px] font-bold">
          Travel Guide
        </h1>
      </motion.div>
    </motion.section>
  );
}
