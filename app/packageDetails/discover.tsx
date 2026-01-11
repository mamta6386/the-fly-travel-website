"use client";

import Image from "next/image";
import { Heart, ArrowRight, ArrowLeft } from "lucide-react";

export default function DiscoverAndNewsletter() {
  return (
    <>
      {/* DISCOVER MORE */}
      <section className="w-full bg-[#F5FBFF] py-16 px-4">
        <div className="max-w-[1300px] mx-auto">

          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-[28px] font-bold">Discover more</h2>
              <p className="text-gray-500 text-sm">
                An enim nullam tempor sapien gravida donec enim ipsum
              </p>
            </div>

            <div className="flex gap-3">
              
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((c, i) => (
              <div
                key={i}
                className="bg-white rounded-[18px] shadow-sm overflow-hidden"
              >
                <div className="relative h-[180px]">
                  <Image
                    src={c.img}
                    alt={c.title}
                    fill
                    className="object-cover"
                  />
                  <button className="absolute bottom-3 right-3 bg-white w-8 h-8 rounded-full flex items-center justify-center">
                    <Heart size={14} />
                  </button>
                </div>

                <div className="p-4">
                  <p className="text-xs text-gray-400 mb-1">{c.location}</p>
                  <h3 className="text-sm font-semibold leading-snug mb-2">
                    {c.title}
                  </h3>

                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{c.days}</span>
                    <span className="font-semibold text-black">
                      From ${c.price}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="w-full bg-[#EAF6FF] py-20 px-4">
        <div className="max-w-[1300px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* LEFT */}
          <div>
            <p className="text-xs text-gray-400 mb-2">TAKE A TOUR</p>
            <h2 className="text-[32px] font-bold mb-4">
              Join our <br /> newsletter
            </h2>
            <p className="text-gray-500 text-sm max-w-md mb-6">
              An enim nullam tempor gravida donec enim congue magna
              at pretium purus pretium ligula rutrum luctus.
            </p>

            <div className="flex max-w-sm bg-white rounded-full overflow-hidden shadow-sm">
              <input
                placeholder="Enter your email"
                className="flex-1 px-5 py-3 outline-none text-sm"
              />
              <button className="bg-[#4ECB4A] w-12 flex items-center justify-center text-white">
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* RIGHT IMAGES */}
          <div className="relative flex justify-center">
            <div className="grid grid-cols-2 gap-4">
              {gallery.map((img, i) => (
                <div
                  key={i}
                  className="relative w-[160px] h-[160px] rounded-[22px] overflow-hidden"
                >
                  <Image src={img} alt="gallery" fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

/* ---------- DATA ---------- */

const cards = [
  {
    img: "/demo/1.png",
    location: "Paris, France",
    title: "Centipede Tour – Guided Arizona Desert Tour by ATV",
    days: "4 days",
    price: "189.25",
  },
  {
    img: "/demo/2.png",
    location: "New York, USA",
    title: "Molokini and Turtle Town Snorkeling Adventure Aboard",
    days: "4 days",
    price: "225",
  },
  {
    img: "/demo/3.png",
    location: "London, UK",
    title: "Westminster Walking Tour & Westminster Abbey Entry",
    days: "4 days",
    price: "943",
  },
  {
    img: "/demo/4.png",
    location: "New York, USA",
    title: "All Inclusive Ultimate Circle Island Day Tour with Lunch",
    days: "4 days",
    price: "771",
  },
];

const gallery = [
  "/demo/g1.png",
  "/demo/g2.png",
  "/demo/3.png",
  "/demo/4.png",
];
