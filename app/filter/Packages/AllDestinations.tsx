"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export type Destination = {
  title: string;
  image: string;
};

export default function AllDestinations() {
  const allDestinations: Destination[] = [
    { title: "Paris", image: "/destinations/paris.png" },
    { title: "Dubai", image: "/destinations/France.png" },
    { title: "Singapore", image: "/destinations/singapore.png" },
    { title: "Thailand", image: "/destinations/japan.png" },
    { title: "Bali", image: "/destinations/usa.png" },
  ];

  return (
    <section className="w-full bg-transparent py-12">
      <div className="max-w-[800px] lg:ml-140 mx-auto px-4 overflow-hidden">
        <div
          className="
            flex gap-5 overflow-x-auto scrollbar-hide justify-start
            lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible
          "
        >
          {allDestinations.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 220, damping: 16 }}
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
                className="
                  object-cover
                  transition-all
                  duration-700
                  group-hover:scale-125
                  group-hover:rotate-1
                "
              />

              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/45 transition" />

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
  );
}
