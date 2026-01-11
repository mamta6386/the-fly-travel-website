
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ContactImageForm() {
  return (
    <section className="w-full -mt-16 py-16 overflow-x-hidden">
      <div className="w-full flex justify-center px-4 overflow-x-hidden">
        <div className="relative w-full overflow-x-hidden">

          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 1.03 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="
              hidden md:block
              relative
              w-full
              h-[420px] sm:h-[520px] md:h-[600px]
              overflow-hidden
            "
          >
            <Image
              src="/legal/Background.png"
              alt="Enjoy Your Vacations"
              fill
              priority
              className="object-cover"
            />
          </motion.div>

          {/* RIGHT FORM (DESKTOP) */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
            className="
              absolute top-1/2
              right-4 lg:right-10
              -translate-y-1/2
              w-full max-w-[420px]
              bg-white/95 backdrop-blur
              rounded-2xl shadow-2xl
              p-7 md:w-80 
              hidden md:block
            "
          >
            <h2 className="text-[20px] font-semibold text-[#0E1F51] mb-1">
              Contact With Us
            </h2>
            <p className="text-[13px] text-gray-500 mb-5">
              Plan your perfect trip with us
            </p>

            <form className="space-y-4">
              <input
                placeholder="From"
                className="w-full h-[46px] px-4 rounded-lg border border-gray-200 text-[14px]
                           focus:outline-none focus:border-orange-400"
              />
              <input
                placeholder="To"
                className="w-full h-[46px] px-4 rounded-lg border border-gray-200 text-[14px]
                           focus:outline-none focus:border-orange-400"
              />
              <input
                type="date"
                className="w-full h-[46px] px-4 rounded-lg border border-gray-200 text-[14px]
                           focus:outline-none focus:border-orange-400"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Guests"
                  className="h-[46px] px-4 rounded-lg border border-gray-200 text-[14px]
                             focus:outline-none focus:border-orange-400"
                />
                <input
                  placeholder="Budget"
                  className="h-[46px] px-4 rounded-lg border border-gray-200 text-[14px]
                             focus:outline-none focus:border-orange-400"
                />
              </div>

              <button
                className="
                  w-full h-[48px]
                  bg-orange-500 hover:bg-orange-600
                  text-white text-[14px] font-semibold
                  rounded-lg transition cursor-pointer
                "
              >
                EXPLORE NOW
              </button>
            </form>
          </motion.div>

          {/* MOBILE FORM */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
            className="md:hidden mt-8 bg-white rounded-2xl shadow-xl p-6 overflow-hidden"
          >
            <h2 className="text-[18px] font-semibold text-[#0E1F51] mb-1">
              Contact With Us
            </h2>
            <p className="text-[13px] text-gray-500 mb-5">
              Plan your perfect trip
            </p>

            <form className="space-y-4">
              <input className="w-full h-[46px] px-4 rounded-lg border text-[14px]" placeholder="From" />
              <input className="w-full h-[46px] px-4 rounded-lg border text-[14px]" placeholder="To" />
              <input type="date" className="w-full h-[46px] px-4 rounded-lg border text-[14px]" />
              <input className="w-full h-[46px] px-4 rounded-lg border text-[14px]" placeholder="Guests" />
              <input className="w-full h-[46px] px-4 rounded-lg border text-[14px]" placeholder="Budget" />

              <button className="w-full h-[48px] bg-orange-500 cursor-pointer text-white rounded-lg font-semibold">
                EXPLORE NOW
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
