import Packages from "./packages";
import Tours from "./tours";
import HoneyMoon from "./honeymoon";
import IndianToursPage from "./indianTours";
import CharDham from "./charDham";
import InterNational from "./interNational";
import NepalPackage from "./nepalPackage"
import Video from "./video"
import TrendingDestinations from "./trendingDestination";
import Reviews from "./reviews"
import TopAttractions from "./attractions";
import Flexible from "./flexible"
import AllDestinations from "./AllDestinations";

export default function Page() {
  return (
    <div className="w-full relative">
      <Packages />
      <Tours />
      <HoneyMoon />
      <IndianToursPage />
      <CharDham />
      <InterNational />
      <NepalPackage/>
      <Video/>
      <TrendingDestinations/>
      <Reviews/>
      <TopAttractions/>
      <Flexible/>
      <AllDestinations/>

    </div>
  );
}
