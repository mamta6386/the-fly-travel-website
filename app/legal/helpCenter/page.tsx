"use client";

import { motion } from "framer-motion";

export default function HelpCenter() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="w-full bg-[#F9FAFB] mt-10 py-20 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          className="text-center mb-14"
        >
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-[34px] md:text-[42px] font-bold text-[#0B1A4A]"
          >
            Help Center
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mt-4 text-[16px] text-gray-600 max-w-[700px] mx-auto"
          >
            Welcome to <span className="font-semibold">The Fly Trips</span> Help Center.  
            We’re here to assist you with planning, booking, and managing your trips.
          </motion.p>
        </motion.div>

        {/* Content Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          className="grid grid-cols-1 md:grid-cols-2 gap-10"
        >
          {[
            {
              title: "Booking Assistance",
              text:
                "Need help booking your holiday? Our travel experts assist you with International Tours, Honeymoon Packages, Pilgrimage Tours, and customized travel plans tailored to your needs.",
            },
            {
              title: "Payments & Pricing",
              text:
                "We offer transparent pricing with secure payment options. If you have any queries regarding pricing, offers, or payment methods, feel free to reach out to our support team.",
            },
            {
              title: "Cancellations & Refunds",
              text:
                "Cancellation and refund policies vary depending on the package and service provider. Our team will guide you clearly through the process to ensure a smooth experience.",
            },
            {
              title: "Customer Support",
              text:
                "Our support team is always ready to assist you. Whether it’s pre-booking queries or on-trip assistance, The Fly Trips is just a message away.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{ y: -6 }}
              className="
                bg-white rounded-2xl p-8 shadow-sm
                transition-all duration-300
                hover:shadow-xl
              "
            >
              <h3 className="text-[20px] font-semibold text-[#0B1A4A] mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 text-[15px] leading-relaxed">
                {item.text}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 text-[15px]">
            Still need help? Visit our{" "}
            <a
              href="https://wa.me/919876543210?text=Hello%20Teams"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#F98F17] cursor-pointer hover:underline"
            >
              Contact Us
            </a>{" "}
            page or use Live Chat for instant support.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
