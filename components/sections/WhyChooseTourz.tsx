"use client";

import {
  Ticket,
  Lightbulb,
  Gem,
  BadgeCheck,
} from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Ticket,
    title: "Ultimate flexibility",
    desc: "You're in control, with free cancellation and payment options to satisfy any plan or budget.",
  },
  {
    icon: Lightbulb,
    title: "Memorable experiences",
    desc: "Browse and book tours and activities so incredible, you'll want to tell your friends.",
  },
  {
    icon: Gem,
    title: "Quality at our core",
    desc: "High-quality standards. Millions of reviews. A tourz company.",
  },
  {
    icon: BadgeCheck,
    title: "Award-winning support",
    desc: "New price? New plan? No problem. We're here to help, 24/7.",
  },
];

/* Animations */
const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemAnim = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function WhyChooseTourz() {
  return (
    <section className="w-full bg-[#EAF7FD] py-20">
      <div className="max-w-[1300px] mx-auto px-4">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-[28px] sm:text-[32px] font-bold text-[#0E1F51] text-center mb-16"
        >
          Why choose Tourz
        </motion.h2>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12"
        >
          {features.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                variants={itemAnim}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 180 }}
                className="text-center max-w-[280px] mx-auto"
              >
                
                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.15, rotate: -4 }}
                  transition={{ type: "spring", stiffness: 250 }}
                  className="flex justify-center mb-5"
                >
                  <Icon
                    size={42}
                    className="text-[#F36B2A]"
                    strokeWidth={1.6}
                  />
                </motion.div>

                {/* Title */}
                <h3 className="text-[16px] font-semibold text-[#0E1F51] mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-[14px] text-gray-600 leading-relaxed">
                  {item.desc}
                </p>

              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
