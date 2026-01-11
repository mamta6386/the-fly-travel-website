"use client";

import Image from "next/image";

export default function WhatsAppFloat() {
  const whatsappNumber = "919999999999"; // 🔴 testing number (baad me change kar dena)
  const message = "Hello The Fly Trips! I want to plan a trip 😊";

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-[9999] w-[55px] h-[55px]
                 rounded-full shadow-lg hover:scale-110 transition-transform"
    >
      <Image
        src="/Whatsapp.svg.webp"   // 👈 logo image
        alt="The Fly Trips WhatsApp"
        fill
        className="object-contain"
        priority
      />
    </a>
  );
}
