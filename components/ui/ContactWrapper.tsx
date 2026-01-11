
"use client";

import { useState, useEffect } from "react";
import { X, Phone } from "lucide-react";

export default function ContactWrapper() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  message: "",
});

const [loading, setLoading] = useState(false);


  /* 🔒 BODY SCROLL LOCK */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!formData.name || !formData.phone) {
    alert("Name and phone are required");
    return;
  }

  try {
    setLoading(true);

    const res = await fetch("http://localhost:5000/api/leads", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    alert("Enquiry submitted successfully ✅");

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });

    setOpen(false); // modal close
  } catch (error) {
    console.error("Lead API Error:", error);
    alert("Failed to submit enquiry ❌");
  } finally {
    setLoading(false);
  }
};


  return (
    <>
      {/* VERTICAL CONTACT TAB */}
      <button
        onClick={() => setOpen(true)}
        className="
          fixed right-0 top-1/2 -translate-y-1/2
          z-[9998]
          bg-[#ff6900] cursor-pointer text-white
          px-3 py-6
          rounded-l-2xl 
          shadow-xl
          tracking-widest text-sm
          transition-all duration-300
        "
        style={{ writingMode: "vertical-rl" }}
      >
        <span style={{ transform: "rotate(180deg)", display: "inline-block" }}>
          Enquiry Now
        </span>
      </button>

      {/* POPUP WRAPPER */}
      <div
        className={`
          fixed inset-0 z-[9999]
          flex items-center justify-center
          transition-opacity duration-300
          overflow-hidden
          ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
      >
        {/* OVERLAY */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* POPUP PANEL */}
        <div
          className={`
            relative bg-white shadow-2xl rounded-3xl

            w-[90%]
            sm:w-[600px]
            md:w-[660px]
            lg:w-[720px]
            xl:w-[740px]

            max-h-[86vh]
            sm:max-h-[78vh]
            md:max-h-[80vh]
            lg:max-h-[82vh]
            xl:max-h-[84vh]

            mt-10 sm:mt-10 md:mt-10 lg:mt-0   /* ✅ ONLY MOBILE + TABLET */

            transform transition-all duration-500 ease-out
            ${open ? "scale-100 opacity-100" : "scale-95 opacity-0"}
          `}
          style={{ colorScheme: "light" }}
        >
          {/* CLOSE */}
          <button
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 z-10 rounded-full p-2 bg-gray-100 hover:bg-gray-200 transition"
          >
            <X className="w-5 h-5 text-black" />
          </button>

          {/* CONTENT */}
          <div
            className="
              p-4 sm:p-5 pt-12
              overflow-y-auto
              [&::-webkit-scrollbar]:hidden
            "
            style={{
              maxHeight: "calc(86vh - 56px)",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            <div className="space-y-4">
              {/* TITLE */}
              <h2 className="text-2xl font-semibold text-[#ff6900] text-center">
                Enquiry Now
              </h2>

              {/* FORM */}
              <form className="space-y-3 " onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) =>
    setFormData({ ...formData, name: e.target.value })
  }
                  className="w-full border rounded-xl px-4 py-2.5 bg-white text-black placeholder-gray-400 focus:outline-none"
                  style={{ WebkitTextFillColor: "#000", color: "#000" }}
                />

                <input
                  type="email"
                  placeholder="Email Address"
                    value={formData.email}
  onChange={(e) =>
    setFormData({ ...formData, email: e.target.value })
  }
                  className="w-full border rounded-xl px-4 py-2.5 bg-white text-black placeholder-gray-400 focus:outline-none"
                  style={{ WebkitTextFillColor: "#000", color: "#000" }}
                />

                <input
                  type="tel"
                  placeholder="Contact Number"
                   value={formData.phone}
  onChange={(e) =>
    setFormData({ ...formData, phone: e.target.value })
  }
                  className="w-full border rounded-xl px-4 py-2.5 bg-white text-black placeholder-gray-400 focus:outline-none"
                  style={{ WebkitTextFillColor: "#000", color: "#000" }}
                />

                <textarea
                  rows={3}
                  placeholder="message"
                   value={formData.message}
  onChange={(e) =>
    setFormData({ ...formData, message: e.target.value })
  }
                  className="w-full border rounded-xl px-4 py-2.5 bg-white text-black placeholder-gray-400 focus:outline-none"
                  style={{ WebkitTextFillColor: "#000", color: "#000" }}
                />

                <button
                  type="submit"
                    disabled={loading}
                  className="w-full bg-[#ff6900] cursor-pointer text-white py-3 rounded-xl font-medium"
                >
                  Enquiry Now
                </button>
              </form>

              {/* WHATSAPP INFO */}
              <p className="text-sm text-gray-600 text-center pt-2 pb-3">
                You can also make an inquiry through this WhatsApp number
                <br />
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  className="inline-flex items-center gap-2 justify-center text-[#0B0A3D] font-semibold mt-1"
                >
                  <Phone className="w-4 h-4" />
                  +91 98765 43210
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
