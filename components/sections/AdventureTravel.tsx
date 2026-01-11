"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const categories = [
  { title: "Nature", count: 2, image: "/adventure/nature.png" },
  { title: "Safari", count: 5, image: "/adventure/safari.png" },
  { title: "City", count: 7, image: "/adventure/city.png" },
  { title: "City", count: 7, image: "/adventure/city.png" },
];

export default function AdventureTravel() {
  return (
    <section className="w-full bg-[#EAF7FD] py-12">
      <div className="max-w-[1300px] mx-auto px-4">
        
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-[34px] font-bold text-black mb-6"
        >
          Adventure Travel
        </motion.h2>

        {/* Cards */}
        <div className="flex gap-6 overflow-x-auto scrollbar-hide">
          {categories.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
                delay: i * 0.08,
              }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="
                relative cursor-pointer
                flex-shrink-0
                w-full
                sm:w-[48%]
                lg:w-[300px]
                h-[160px]
                rounded-[18px]
                overflow-hidden
              "
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="
                  object-cover 
                  transition-transform
                  duration-500
                  group-hover:scale-110
                "
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/30" />

              {/* Text */}
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-[20px] font-semibold">
                  {item.title}
                </h3>
                <p className="text-[14px] opacity-90">
                   ({item.count})
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
