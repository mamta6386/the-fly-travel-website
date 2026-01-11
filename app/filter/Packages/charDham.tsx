

"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Heart, ChevronRight, Clock, User } from "lucide-react";

const packages = [
  {
    slug: "california-sunset-boat-cruise",
    image: "/packages/2.png",
    title: "California Sunset Boat Cruise",
    rating: "4.6",
    reviews: "672",
    duration: "2 days 3 nights",
    guests: "4–6 guests",
    price: "59,400",
  },
  {
    slug: "dubai-desert-safari",
    image: "/packages/2.png",
    title: "Dubai Desert Safari Tour",
    rating: "5.00",
    reviews: "421",
    duration: "3 days 4 nights",
    guests: "2–4 guests",
    price: "18,900",
  },
  {
    slug: "manali-snow-adventure",
    image: "/packages/2.png",
    title: "Manali Snow Adventure",
    rating: "3.91",
    reviews: "530",
    duration: "3 days 4 nights",
    guests: "2–6 guests",
    price: "32,500",
  },
  {
    slug: "goa-beach-holiday",
    image: "/packages/2.png",
    title: "Goa Beach Holiday",
    rating: "4.78",
    reviews: "389",
    duration: "4 days 3 nights",
    guests: "2–5 guests",
    price: "29,999",
  },
];

export default function Packages() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const slideNext = () => {
    sliderRef.current?.scrollBy({
      left: sliderRef.current.offsetWidth,
      behavior: "smooth",
    });
  };

  // SAME dynamic functionality
  const goToDetails = (item: any) => {
    router.push(
      `/packageDetails/${item.slug}?title=${encodeURIComponent(
        item.title
      )}&price=${item.price}&rating=${item.rating}&reviews=${item.reviews}`
    );
  };

  return (
    <section className="w-full bg-transparent py-12">
      <div className="max-w-[1000px] lg:ml-115 mx-auto px-4 overflow-hidden">

        {/* Header — SAME */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[30px] font-bold text-black">
            Chardham Yatra Packages
          </h2>

          <button
            onClick={slideNext}
            className="w-9 h-9 rounded-full border border-blue-500 text-blue-500 flex items-center justify-center hover:bg-blue-500 hover:text-white transition"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Slider — SAME */}
        <div
          ref={sliderRef}
          className="flex overflow-x-auto scroll-smooth scrollbar-hide gap-5 justify-start"
        >
          {packages.map((item) => (
            <div
              key={item.slug}
              className="flex-shrink-0 w-full md:w-[48%] lg:w-[calc(25%-15px)]"
            >
              {/* CARD */}
              <div className="bg-white rounded-[20px] overflow-hidden shadow-sm h-full flex flex-col">

                {/* Image */}
                <div className="relative h-[180px] shrink-0 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />

                  <span className="absolute top-2 left-2 bg-white text-orange-500 text-[12px] font-semibold px-3 py-1 rounded-full">
                    Top Rated
                  </span>

                  <button className="absolute top-2 right-2 bg-white w-7 h-7 rounded-full flex items-center justify-center">
                    <Heart size={14} />
                  </button>

                  <div className="absolute bottom-2 right-2 bg-white px-3 py-1 rounded-full text-[12px] flex items-center gap-1 shadow">
                    ⭐ <b>{item.rating}</b>
                    <span className="text-gray-500">({item.reviews})</span>
                  </div>
                </div>

                {/* Content — ALIGN FIX */}
                <div className="p-3 flex flex-col flex-1">

                  {/* Title fixed height */}
                  <h3 className="font-semibold text-[15px] mb-1 min-h-[40px]">
                    {item.title}
                  </h3>

                  {/* Meta fixed height */}
                  <div className="text-[12px] text-gray-500 flex gap-3 mb-2 min-h-[28px]">
                    <span className="flex items-center gap-1">
                      <Clock size={13} /> {item.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <User size={13} /> {item.guests}
                    </span>
                  </div>

                  {/* Bottom locked */}
                  <div className="mt-auto">
                    <p className="text-[18px] font-bold mb-2">
                      ₹{item.price}
                    </p>

                    <button
                      onClick={() => goToDetails(item)}
                      className="w-full cursor-pointer bg-[#F36B2A] text-white py-2 rounded-xl text-[13px] font-medium hover:bg-[#e55f20] transition"
                    >
                      View Package
                    </button>
                  </div>

                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
