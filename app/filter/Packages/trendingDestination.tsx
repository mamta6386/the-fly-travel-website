"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/* ================= TRENDING DATA ================= */
const destinations = [
  { title: "Paris", tours: "100+ Tours", image: "/destinations/paris.png" },
  { title: "Singapore", tours: "300+ Tours", image: "/destinations/singapore.png" },
  { title: "Singapore", tours: "300+ Tours", image: "/destinations/paris.png" },
  { title: "Singapore", tours: "300+ Tours", image: "/destinations/singapore.png" },
  { title: "Singapore", tours: "300+ Tours", image: "/destinations/paris.png" },
  { title: "Singapore", tours: "300+ Tours", image: "/destinations/singapore.png" },
];

export default function TrendingDestinations() {
  return (
    <>
      {/* ================= TRENDING SECTION ================= */}
      <section className="w-full bg-transparent py-12">
        <div className="max-w-[1000px] lg:ml-115 mx-auto px-4 overflow-hidden">

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-[36px] font-bold text-black mb-8"
          >
            Trending Destinations
          </motion.h2>

          <div className="flex gap-6 overflow-x-auto scrollbar-hide justify-start">
            {destinations.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className="
                  flex-shrink-0
                  w-full                /* mobile: 1 card */
                  md:w-[48%]            /* tablet: 2 cards */
                  lg:w-[190px]          /* laptop/xl: same as before */
                  cursor-pointer
                "
              >
                <div className="relative w-full h-[220px] rounded-[18px] overflow-hidden mb-3">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>

                <h3 className="text-[16px] font-semibold text-[#0E1F51]">
                  {item.title}
                </h3>
                <p className="text-[14px] text-gray-600">
                  {item.tours}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}
