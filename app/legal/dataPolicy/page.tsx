import Data from "./data";
import OverviewSection from "../travelGuide/OverviewSection";
import ContactInfoCard from "../contact/ContactInfoCard";

export default function Page() {
  return (
    <main className="w-full min-h-screen bg-white">
      <Data />
      <OverviewSection/>
      <ContactInfoCard/>
    </main>
  );
}
