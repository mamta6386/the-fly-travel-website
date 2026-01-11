"use client";

import { motion } from "framer-motion";

export default function ContactInfoCard() {
  const itemFade = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="w-full py-16 bg-[#EAF6FF] overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="bg-white rounded-xl shadow-sm p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">

            {/* LEFT CONTENT */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                visible: {
                  transition: { staggerChildren: 0.15 },
                },
              }}
              className="space-y-6"
            >
              {/* Address */}
              <motion.div variants={itemFade} className="flex gap-3">
                <span className="text-orange-500 text-[18px] mt-1">📍</span>
                <div>
                  <p className="text-[14px] font-semibold text-[#0E1F51]">
                    Address
                  </p>
                  <p className="text-[13px] text-gray-600 mt-1">
                    H NO 19 Old Bus Stand Road, Sector 18A, Phase 2,
                    Panchkula 134113, Haryana
                  </p>
                </div>
              </motion.div>

              {/* Phone */}
              <motion.div variants={itemFade} className="flex gap-3">
                <span className="text-orange-500 text-[18px] mt-1">📞</span>
                <div>
                  <p className="text-[14px] font-semibold text-[#0E1F51]">
                    Phone
                  </p>
                  <p className="text-[13px] text-gray-600 mt-1">
                    +91 98765 43210
                  </p>
                </div>
              </motion.div>

              {/* Email */}
              <motion.div variants={itemFade} className="flex gap-3">
                <span className="text-orange-500 text-[18px] mt-1">✉️</span>
                <div>
                  <p className="text-[14px] font-semibold text-[#0E1F51]">
                    Email
                  </p>
                  <p className="text-[13px] text-gray-600 mt-1">
                    support@tourz.com
                  </p>
                </div>
              </motion.div>

              {/* Business Hours */}
              <motion.div variants={itemFade} className="flex gap-3">
                <span className="text-orange-500 text-[18px] mt-1">⏰</span>
                <div>
                  <p className="text-[14px] font-semibold text-[#0E1F51]">
                    Business Hours
                  </p>
                  <p className="text-[13px] text-gray-600 mt-1">
                    Monday – Saturday: 9 AM – 7 PM
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* RIGHT GOOGLE MAP */}
            {/* MAP – HIDE ON MOBILE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
              viewport={{ once: true }}
              className="hidden sm:block mt-6 rounded-2xl overflow-hidden"
            >
              <iframe
                src="https://www.google.com/maps?q=Panchkula&output=embed"
                width="100%"
                height="260"
                loading="lazy"
                className="rounded-2xl border-0"
              />
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
