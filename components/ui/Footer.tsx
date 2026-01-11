

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function Footer() {
  const router = useRouter();

  // 🔴 SAME WhatsApp config as WhatsAppFloat.tsx
  const whatsappNumber = "919999999999"; // testing number
  const message = "Hello The Fly Trips! I need help 😊";

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;

  const companyLinks = [
    { label: "About Us", path: "/legal/about" },
    { label: "Contact Us", path: "/legal/contact" },
    { label: "Travel Guides", path: "/legal/travelGuide" },
    { label: "Data Policy", path: "/legal/dataPolicy" },
    { label: "Cookie Policy", path: "/legal/cookie" },
    { label: "Legal", path: "/legal/legalAction" },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      className="w-full bg-[#0B0A3D] text-white"
    >
      <div className="max-w-[1300px] mx-auto px-4 pt-14 pb-10">
        {/* TOP BAR */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
          <p className="opacity-90">
            Speak to our expert at{" "}
            <span className="font-medium">1-800-453-6744</span>
          </p>
          <p className="opacity-90">Follow Us</p>
        </div>

        <div className="mt-10 border-t border-white/10 pt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Contact */}
          <div>
            <h4 className="font-semibold text-[16px] mb-4">Contact</h4>
            <p className="text-sm opacity-80 leading-relaxed">
              3H-161, B-03 BSI Business Park, Sector 63 Rd,
              <br />
              H-Block Sector 63,
              <br />
              Noida, Uttar Pradesh 201301
            </p>
            <p className="mt-3 text-sm opacity-80">hi@technogigz.com</p>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-[16px] mb-4">Company</h4>
            <ul className="space-y-3 text-sm opacity-80">
              {companyLinks.map((item, i) => (
                <motion.li
                  key={i}
                  whileHover={{ x: 6 }}
                  className="cursor-pointer"
                  onClick={() => router.push(item.path)}
                >
                  {item.label}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-[16px] mb-4">Support</h4>
            <ul className="space-y-3 text-sm opacity-80">
              <motion.li
                whileHover={{ x: 6 }}
                className="cursor-pointer"
                onClick={() => router.push("/legal/contact")}
              >
                Get in Touch
              </motion.li>

              {/* ✅ HELP CENTER FIX */}
              <motion.li
                whileHover={{ x: 6 }}
                className="cursor-pointer"
                onClick={() => router.push("/legal/helpCenter")}
              >
                Help center
              </motion.li>

              {/* ✅ LIVE CHAT → DIRECT WHATSAPP */}
              <motion.li
                whileHover={{ x: 6 }}
                className="cursor-pointer"
                onClick={() => window.open(whatsappLink, "_blank")}
              >
                Live chat
              </motion.li>

              <motion.li
                whileHover={{ x: 6 }}
                className="cursor-pointer"
              >
                {/* How it works */}
              </motion.li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-[16px] mb-3">Newsletter</h4>
            <p className="text-sm opacity-80 mb-4">
              Subscribe to the free newsletter and stay up to date
            </p>

            <div className="flex bg-white rounded-[10px] overflow-hidden">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-3 text-sm text-black outline-none"
              />
              <button className="px-6 text-sm font-medium text-[#0B0A3D]">
                Send
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10 py-5">
        <div className="max-w-[1300px] mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-2 text-sm opacity-80">
          <p>© Copyright technogigz 2025</p>

          <div className="flex gap-4">
            {["visa", "master", "paypal", "amex"].map((card, i) => (
              <Image
                key={i}
                src={`/payments/${card}.png`}
                alt={card}
                width={38}
                height={24}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
  );
}


