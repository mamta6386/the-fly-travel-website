
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function WhyChooseAndTeam() {
  const features = [
    {
      title: "Ultimate flexibility",
      desc: "You’re in control, with free cancellation and payment options to satisfy any plan or budget.",
      img: "/legal/flexibility.png",
    },
    {
      title: "Memorable experiences",
      desc: "Browse and book tours and activities so incredible, you’ll want to tell your friends.",
      img: "/legal/experience.png",
    },
    {
      title: "Quality at our core",
      desc: "High-quality standards. Millions of reviews. A tour company you can trust.",
      img: "/legal/quality.png",
    },
    {
      title: "Award-winning support",
      desc: "New price? New plan? No problem. We’re here to help, 24/7.",
      img: "/legal/support.png",
    },
  ];

  const team = [
    { name: "Olivia Rhye", role: "Founder & CEO", img: "/legal/1.png" },
    { name: "Phoenix Baker", role: "Engineering Manager", img: "/legal/2.png" },
    { name: "Lana Steiner", role: "Product Manager", img: "/legal/3.png" },
    { name: "Demi Wilkinson", role: "Frontend Developer", img: "/legal/4.png" },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="w-full bg-[#F1FAFF] py-20 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4">

        {/* WHY CHOOSE */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center text-[22px] sm:text-[26px] font-semibold text-[#0E1F51] mb-12"
        >
          Why choose Tourz
        </motion.h2>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {features.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{ y: -8 }}
              className="
                bg-white rounded-xl p-6 text-center
                shadow-sm hover:shadow-xl
                transition-all duration-300
              "
            >
              {/* ICON */}
              <motion.div
                whileHover={{ scale: 1.15, rotate: 4 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="flex justify-center mb-5"
              >
                <div className="relative w-[56px] h-[56px]">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-contain"
                  />
                </div>
              </motion.div>

              <h3 className="text-[15px] font-semibold text-[#0E1F51] mb-2">
                {item.title}
              </h3>
              <p className="text-[13px] leading-[20px] text-gray-600">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* MEET OUR TEAM */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="bg-white rounded-xl py-14 px-6"
        >
          <h3 className="text-center text-[20px] font-semibold text-[#0E1F51] mb-2">
            Meet our team
          </h3>
          <p className="text-center text-[14px] text-gray-600 mb-10">
            Our diverse and passionate team is here to help you succeed.
          </p>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {team.map((member, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                transition={{ duration: 0.6, ease: "easeOut" }}
                whileHover={{ y: -8 }}
                className="text-center transition-all duration-300"
              >
                <div className="relative w-full h-[260px] mb-4 overflow-hidden rounded-lg">
                  <Image
                    src={member.img}
                    alt={member.name}
                    fill
                    className="
                      object-cover
                      transition-all duration-500
                      grayscale hover:grayscale-0
                      hover:scale-105
                    "
                  />
                </div>
                <h4 className="text-[15px] font-semibold text-[#0E1F51]">
                  {member.name}
                </h4>
                <p className="text-[13px] text-gray-600">
                  {member.role}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
