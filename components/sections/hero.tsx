
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const images = [
  "/hero/hero1.png",
  "/hero/taj.png",
  "/hero/pl.png",
  "/hero/tour.png",
];

const overlayImages = [
  "/hero/hero1.png",
  "/hero/taj.png",
  "/hero/pl.png",
  "/hero/tour.png",
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((p) => (p + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className="
        relative overflow-hidden
        mt-[80px] lg:mt-[110px] md:mt-25
        w-full max-w-full rounded-none
        h-[280px] sm:h-[320px]
        md:max-w-[calc(100vw-160px)]
        md:rounded-[65px]
        w-[1600px]
        lg:w-[1450px]
        xl:w-[1450px]
        md:h-[556px]
        max-w-[calc(100vw-128px)]
        scale-[1.15] md:scale-100
        origin-top
        mb-0 md:mb-25
        mx-auto
      "
    >
      {/* BACKGROUND */}
      {images.map((img, i) => (
        <Image
          key={i}
          src={img}
          alt="Hero Background"
          fill
          priority
          className={`object-cover transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div className="absolute inset-0 bg-black/40" />

      {/* RINGS */}
      <div className="absolute bottom-8 right-10 z-20 hidden md:flex">
        {overlayImages.map((img, i) => (
          <motion.div
            key={i}
            onClick={() => setIndex(i)}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className={`relative w-[64px] h-[64px] lg:w-[80px] lg:h-[80px]
              rounded-full border-[3px] border-white overflow-hidden cursor-pointer
              ${i !== 0 ? "-ml-[20px] lg:-ml-[24px]" : ""}`}
          >
            <Image src={img} alt="ring" fill className="object-cover" />
          </motion.div>
        ))}
      </div>

      {/* CONTENT */}
      <div className="relative z-10 h-full px-5 md:px-16 flex flex-col justify-center text-white">

        {/* ✅ MOBILE HEADING (ONLY CHANGE HERE) */}
        <div className="md:hidden text-center">
          <h2 className="text-[18px] font-bold leading-[1.4] tracking-wide">
            Discover Amazing Places <br />
            & Create Stories <br />
            To Remember
          </h2>
        </div>

        {/* DESKTOP / TABLET (UNCHANGED) */}
        <p className="hidden md:block tracking-widest text-sm mb-1">
          YOUR ADVENTURE STARTS HERE
        </p>

       

        <h1
  className="
    hidden md:block
    font-extrabold md:font-bold
    leading-tight max-w-[900px]
    md:text-[34px] lg:text-[60px] xl:text-[60px]
  "
>
  <span className="block">Discover Amazing Places</span>
  <span className="block">And Create Stories</span>
  <span className="block">To Remember</span>
</h1>


        <div className="hidden md:flex flex-col items-start mt-16 md:mt-10">
          {/* BUTTON */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="
              bg-orange-500 text-white font-medium rounded-full
              px-10 py-4 cursor-pointer text-base
            "
          >
            Book A Trip Now
          </motion.button>

          {/* ✈️ PLANE */}
          <motion.div
            whileHover={{ x: -140, rotate: -180 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="relative ml-17 w-[50px] h-[90px] cursor-pointer"
          >
            <Image
              src="/hero/plane.png"
              alt="Plane"
              fill
              className="object-contain"
            />
          </motion.div>
        </div>

      </div>
    </motion.section>
  );
}
