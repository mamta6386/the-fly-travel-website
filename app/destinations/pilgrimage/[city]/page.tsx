

"use client";

import Image from "next/image";
import { useParams, notFound } from "next/navigation";
import { PILGRIMAGE_CITY_BANNERS } from "@/data/pilgrimageCityBanners";

import TrendingDestinations from "@/components/sections/TrendingDestinations";
import VerifiedReviews from "@/components/sections/VerifiedReviews";

export default function PilgrimageCityPage() {
  const { city } = useParams();
  const slug = typeof city === "string" ? city.toLowerCase() : null;

  if (!slug || !PILGRIMAGE_CITY_BANNERS[slug]) {
    notFound();
  }

  const data = PILGRIMAGE_CITY_BANNERS[slug];

  return (
    <section className="w-full mt-[88px]">
      {/* BANNER */}
      <div className="relative h-[240px] md:h-[320px] lg:h-[380px]">
        <Image
          src={data.image}
          alt={data.title}
          fill
          priority
          className="object-cover"
        />

        {/* Overlay + Centered Title */}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-semibold text-center px-4">
            {data.title}
          </h1>
        </div>
      </div>

      {/* ALWAYS SHOW */}
      <div className="py-16 text-center text-xl font-semibold">
        Package Not Found
      </div>

    <TrendingDestinations/>
    <VerifiedReviews/>

    </section>
  );
}
