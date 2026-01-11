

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

/* ================= ALL DESTINATIONS ================= */
const allDestinations = [
  { title: "", image: "/destinations/america.png" },
  { title: "", image: "/destinations/france.png" },
  { title: "", image: "/destinations/japan.png" },
  { title: "Paris", image: "/destinations/paris.png" },
  { title: "", image: "/destinations/usa.png" },
  { title: "", image: "/destinations/usa.png" },
  { title: "Paris", image: "/destinations/Paris.png" },
  { title: "", image: "/destinations/japan.png" },
  { title: "", image: "/destinations/france.png" },
  { title: "", image: "/destinations/america.png" },
];

export default function TrendingDestinations() {
  return (
    <>
      {/* ================= TRENDING SECTION ================= */}
      <section className="w-full bg-[#EAF7FD] py-12">
        <div className="max-w-[1300px] mx-auto px-4">

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-[36px] font-bold text-black mb-8"
          >
            Trending Destinations
          </motion.h2>

          <div className="flex gap-6 overflow-x-auto scrollbar-hide">
            {destinations.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className="flex-shrink-0 w-full sm:w-[32%] lg:w-[190px] cursor-pointer"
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

      {/* ================= ALL DESTINATIONS (MOBILE SCROLL FIX) ================= */}
      <section className="w-full bg-[#EAF7FD] py-14">
        <div className="max-w-[1000px] mx-auto px-4">

          {/* MOBILE → horizontal scroll | DESKTOP → grid */}
          <div
            className="
              flex gap-5 overflow-x-auto scrollbar-hide
              lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible
            "
          >
            {allDestinations.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 220, damping: 16 }}
                className="
                  flex-shrink-0
                  w-[160px] sm:w-[180px]
                  lg:w-auto
                  relative h-[90px] sm:h-[100px]
                  rounded-xl overflow-hidden cursor-pointer group
                "
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-125 group-hover:rotate-1"
                />

                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/45 transition duration-500" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white text-[16px] font-semibold tracking-wide group-hover:scale-110 transition">
                    {item.title}
                  </span>
                </div>

                <div className="absolute inset-0 rounded-xl ring-1 ring-white/20 group-hover:ring-white/60 transition" />
              </motion.div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}
