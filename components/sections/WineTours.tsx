
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function WineTours() {
  return (
    <section className="w-full bg-[#EAF7FD] py-10">
      <div className="max-w-[1300px] mx-auto px-4">
        
        {/* HERO IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative w-full h-[220px] sm:h-[320px] lg:h-[550px] rounded-[18px] overflow-hidden mb-8"
        >
          <Image
            src="/wine/wine.png"
            alt="Wine Tours"
            fill
            className="object-cover"
            priority
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/30" />

          {/* Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="text-[26px] sm:text-[32px] lg:text-[38px] font-bold"
            >
              Wine Tours
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="text-[14px] sm:text-[16px] opacity-90 mt-1"
            >
              Explore stunning vineyards
            </motion.p>

          </div>
        </motion.div>

        {/* CTA BAR */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="bg-[#F36B2A] rounded-[12px] px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-white text-[14px] sm:text-[15px]">
            Early Booking Discounts Up To 50%!
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={() => {
              const enquiryBtn = document.querySelector(
                "button[style*='vertical-rl']"
              ) as HTMLButtonElement | null;

              enquiryBtn?.click();
            }}
            className="bg-white text-[#F36B2A] cursor-pointer px-6 py-2 rounded-[8px] text-[14px] font-medium hover:bg-gray-100 transition"
          >
            Book Now
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
}
