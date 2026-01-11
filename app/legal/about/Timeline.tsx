"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function TimelineImage() {
  return (
    <section className="w-full bg-[#EAF6FF] py-16 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative w-full h-[520px] sm:h-[600px] md:h-[720px]"
        >
          <Image
            src="/legal/time.png"
            alt="Journey Timeline"
            fill
            priority
            className="object-contain"
          />
        </motion.div>
      </div>
    </section>
  );
}
