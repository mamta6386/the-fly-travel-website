"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="w-full bg-[#FFF1E6] py-16 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* LEFT : IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -60, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative w-full max-w-[420px] mx-auto lg:mx-0"
          >
            <div className="relative w-full h-[650px] bg-white flex items-center justify-center">
              <Image
                src="/legal/ab.png"
                alt="About us"
                fill
                priority
                className="object-contain"
              />
            </div>
          </motion.div>

          {/* RIGHT : CONTENT */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.18 },
              },
            }}
          >
            <motion.h2
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="text-[28px] sm:text-[34px] font-bold text-[#0E1F51] leading-tight mb-4"
            >
              We Don’t Just Match Profiles. <br />
              We Connect Families.
            </motion.h2>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-[14px] sm:text-[15px] leading-[24px] text-[#4B5563] mb-4"
            >
              We go beyond profiles and preferences to build meaningful connections.
              Our approach focuses on shared values, family compatibility, and long-term happiness—because a successful match brings two families together, not just two individuals.
            </motion.p>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-[14px] sm:text-[15px] leading-[24px] text-[#4B5563]"
            >
              Marriage is not just about two people—it’s about two families coming together.
              We carefully understand values, traditions, and expectations to create matches that are meaningful, respectful, and built to last.
            </motion.p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
