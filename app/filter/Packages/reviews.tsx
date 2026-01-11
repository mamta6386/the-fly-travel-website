"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const reviews = [
  {
    name: "John",
    date: "Oct 24, 2024",
    rating: "4.8",
    image: "/users/user.png",
    text: "The historical sites were breathtaking, but the queues were long and it was..."
  },
  {
    name: "Emma",
    date: "Oct 18, 2024",
    rating: "4.7",
    image: "/users/user.png",
    text: "Amazing experience overall, the guide was very knowledgeable and friendly..."
  },
  {
    name: "Alex",
    date: "Oct 12, 2024",
    rating: "4.9",
    image: "/users/user.png",
    text: "Everything was perfectly planned, hotels and transport were top class..."
  },
  {
    name: "Sophia",
    date: "Oct 05, 2024",
    rating: "4.8",
    image: "/users/user.png",
    text: "Loved every moment of the trip, highly recommended for first-time travelers..."
  },
];

export default function VerifiedReviews() {
  return (
    <section className="w-full bg-transparent py-12">
      <div className="max-w-[1000px] lg:ml-115 mx-auto px-4 overflow-hidden">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-[34px] font-bold text-black mb-8"
        >
          Verified Reviews <span className="font-normal">(675)</span>
        </motion.h2>

        {/* Reviews */}
        <div
          className="
            flex gap-6 overflow-x-auto scrollbar-hide justify-start
            lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-x-hidden
          "
        >
          {reviews.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: i * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="
                flex-shrink-0
                w-full                /* mobile: 1 card */
                md:w-[48%]            /* tablet: 2 cards */
                lg:w-auto             /* laptop/xl: grid handles */
              "
            >
              <div className="border border-gray-300 rounded-[18px] p-5 h-full bg-transparent">
                
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={40}
                      height={40}
                      className="rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-[15px]">
                        {item.name}
                      </p>
                      <p className="text-[12px] text-gray-500">
                        {item.date}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-[14px] font-medium">
                    ⭐ {item.rating}
                  </div>
                </div>

                {/* Text */}
                <p className="text-[14px] text-gray-600 leading-relaxed">
                  {item.text}
                </p>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
