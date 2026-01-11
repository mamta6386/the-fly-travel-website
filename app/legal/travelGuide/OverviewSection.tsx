"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function OverviewSection() {
  const [open, setOpen] = useState(false);

  return (
    <section className="w-full bg-[#EAF6FF] py-16 overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="bg-white rounded-xl shadow-sm p-6 sm:p-8"
        >
          {/* OVERVIEW */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-[16px] font-semibold text-[#0E1F51] mb-2"
          >
            Overview
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="text-[13px] leading-[22px] text-gray-600"
          >
            The secret journey of Tonkin is designed for travelers who want to
            touch, taste and feel the souls of Northern Vietnam through their
            unique highlights and experiences. More than simple whirlwind
            tours, the secret journey of Tonkin marry iconic destinations and
            must-see spots with the hidden corners and below-the-skin
            experiences to discover some of the famous and unique places around
            the Halong region.
          </motion.p>

          {/* HEADING */}
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
            className="text-[15px] font-semibold text-[#0E1F51] mt-6 mb-2"
          >
            Heading
          </motion.h3>

          {/* MAIN TEXT */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.25 }}
            className="text-[13px] leading-[22px] text-gray-600"
          >
            The secret journey of Tonkin is designed for travelers who want to
            touch, taste and feel the souls of Northern Vietnam through their
            unique highlights and experiences. More than simple whirlwind
            tours, the secret journey of Tonkin marry iconic destinations and
            must-see spots with the hidden corners and below-the-skin
            experiences.
          </motion.p>

          {/* HIDDEN TEXT (SHOW MORE) */}
          <AnimatePresence>
            {open && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="text-[13px] leading-[22px] text-gray-600 mt-2 overflow-hidden"
              >
                The secret journey of Tonkin marry iconic destinations and
                must-see spots with the hidden corners and below-the-skin
                experiences to discover some of the famous and unique places
                around the Halong region.
              </motion.p>
            )}
          </AnimatePresence>

          {/* SHOW MORE BUTTON */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpen(!open)}
            className="
              mt-4 inline-flex items-center justify-center
              text-[12px] text-gray-700 border rounded-full
              px-4 py-1.5 hover:bg-gray-100 transition
            "
          >
            {open ? "Show less" : "Show more"}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
