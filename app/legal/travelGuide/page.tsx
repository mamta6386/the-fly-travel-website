import TravelGuideBanner from "./guide";
import OverviewSection from "./OverviewSection";
import ContactInfoCard from "../contact/ContactInfoCard";
export default function Page() {
  return (
    <main className="w-full min-h-screen bg-white">
      <TravelGuideBanner />
      <OverviewSection/>
      <ContactInfoCard/>
    </main>
  );
}
