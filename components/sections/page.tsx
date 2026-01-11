"use client";
import Hero from "@/components/sections/hero"

// import Packages from "@/components/sections/Packages";

import AdventureTravel from "./AdventureTravel";

import VideoHero from "./VideoHero";

import TrendingDestinations from "./TrendingDestinations";

import VerfiedReview from "./VerifiedReviews"

import WineTours from "./WineTours";

import TopAttractions from "./TopAttractions";

import FlexibleHero from "./FlexibleHero";

import WhyChooseTourz from "./WhyChooseTourz";


import DyPackage from "@/app/dyPackage/page";

export default function SectionsPage() {
  return (
    <>
    <Hero/>
    <DyPackage/>
      {/* <Packages /> */}
      <AdventureTravel/>
      <VideoHero/>
      <TrendingDestinations/>
      <VerfiedReview/>
      <WineTours/>
      <TopAttractions/>
      <FlexibleHero/>
      <WhyChooseTourz/>
    </>
  );
}
