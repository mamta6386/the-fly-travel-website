
import Legal from "./cookiePolicy";
import OverviewSection from "../travelGuide/OverviewSection";
import ContactInfoCard from "../contact/ContactInfoCard";

export default function Page() {
  return (
    <main className="w-full min-h-screen bg-white">
      <Legal />
      <OverviewSection/>
      <ContactInfoCard/>
    </main>
  );
}
