"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const attractions = [
  { title: "Colosseum", image: "/attractions/colosseum.png" },
  { title: "Statue of Liberty", image: "/attractions/liberty.png" },
  { title: "Vatican Museums", image: "/attractions/vatican.png" },
  { title: "Eiffel Tower", image: "/attractions/eiffel.png" },
  { title: "Tower of London", image: "/attractions/london.png" },
  { title: "National September 11 Memorial", image: "/attractions/attractions.png" },
  { title: "Stonehenge", image: "/attractions/stonehenge.png" },
  { title: "Antelope Canyon", image: "/attractions/antelope.png" },
  { title: "Louvre", image: "/attractions/louvre.png" },
];

/* Animations */
const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function TopAttractions() {
  return (
    <section className="w-full bg-transparent py-12">
      <div className="max-w-[1000px] lg:ml-115 mx-auto px-4 overflow-hidden">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-10"
        >
          <h2 className="text-[28px] font-bold text-[#0E1F51]">
            Top Attractions
          </h2>
          <button className="text-[14px] cursor-pointer text-[#0E1F51] hover:underline">
            See all
          </button>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-20"
        >
          {attractions.map((itemData, i) => (
            <motion.div
              key={i}
              variants={item}
              whileHover={{ y: -6 }}
              className="group flex items-center gap-4 cursor-pointer"
            >
              {/* Image */}
              <div className="relative w-[60px] h-[60px] rounded-[14px] overflow-hidden flex-shrink-0">
                <Image
                  src={itemData.image}
                  alt={itemData.title}
                  fill
                  className="
                    object-cover
                    transition-transform
                    duration-500
                    group-hover:scale-110
                  "
                />
              </div>

              {/* Text */}
              <div>
                <h3 className="text-[16px] font-semibold text-[#0E1F51]">
                  {itemData.title}
                </h3>
                <p className="text-[14px] text-gray-600">
                  100+ Tours
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
