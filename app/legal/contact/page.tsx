import ContactBanner from "./contact";
import Form from "./form"
import ContactInfoCard from "./ContactInfoCard";
export default function ContactPage() {
  return (
    <main className="w-full min-h-screen bg-white">
      <ContactBanner />
      <Form/>
      <ContactInfoCard/>
    </main>
  );
}
