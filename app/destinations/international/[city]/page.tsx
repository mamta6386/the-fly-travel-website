
"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { INTERNATIONAL_CITY_BANNERS } from "@/data/internationalCityBanners";
import DyPackage from "@/app/dyPackage/page";


import TrendingDestinations from "@/components/sections/TrendingDestinations";
import VerifiedReviews from "@/components/sections/VerifiedReviews";

export default function InternationalCityPage() {
  const { city } = useParams();

  const slug = typeof city === "string" ? city.toLowerCase() : "";
  const data = INTERNATIONAL_CITY_BANNERS[slug];

  if (!data) {
    return (
      <section className="w-full mt-[120px] text-center text-xl font-semibold">
        Package Not Found
      </section>
    );
  }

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

        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-semibold text-center px-4">
            {data.title}
          </h1>
        </div>
      </div>

      {/* ONLY NEPAL SHOWS PACKAGES */}
      {slug === "nepal" ? (
        <DyPackage />
      ) : (
        <div className="py-16 text-center text-xl font-semibold">
          Package Not Found
        </div>
      )}


     <TrendingDestinations/>
     <VerifiedReviews/>



    </section>
  );
}


