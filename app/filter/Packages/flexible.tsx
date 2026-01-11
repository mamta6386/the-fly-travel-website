"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function FlexibleHero() {
  return (
    <section className="w-full bg-transparent py-12">
      <div className="max-w-[1000px] lg:ml-115 mx-auto px-4 overflow-hidden">
        
        {/* HERO IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative w-full h-[260px] sm:h-[380px] lg:h-[520px] rounded-[18px] overflow-hidden"
        >
          
          <Image
            src="/hero/mountains.png"
            alt="Keep things flexible"
            fill
            priority
            className="object-cover"
          />

          {/* Dark Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.35 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="absolute inset-0 bg-black"
          />
          
        </motion.div>

      </div>
    </section>
  );
}
