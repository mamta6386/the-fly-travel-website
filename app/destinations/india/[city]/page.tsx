


"use client";

import Image from "next/image";
import { useParams, notFound } from "next/navigation";
import { INDIA_CITY_BANNERS } from "@/data/indiaCityBanners";


import TrendingDestinations from "@/components/sections/TrendingDestinations";
import VerifiedReviews from "@/components/sections/VerifiedReviews";


export default function IndiaCityPage() {
  const params = useParams();

  const citySlug =
    typeof params?.city === "string"
      ? params.city.toLowerCase()
      : null;

  if (!citySlug) {
    notFound();
  }

  const cityData = INDIA_CITY_BANNERS[citySlug];

  if (!cityData) {
    notFound();
  }

  return (
    <section className="w-full mt-[88px]">
      {/* BANNER */}
      <div className="relative w-full h-[240px] md:h-[320px] lg:h-[380px]">
        <Image
          src={cityData.image}
          alt={cityData.title}
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/40" />

        <div className="absolute inset-0 flex items-center">
          <div className="max-w-[1440px] mx-auto px-6">
            <h1 className="text-white text-4xl font-semibold">
              {cityData.title}
            </h1>
          </div>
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
