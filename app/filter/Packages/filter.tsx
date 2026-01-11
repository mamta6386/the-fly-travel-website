

"use client";

import { useState, useEffect } from "react";

export default function FilterSidebar({ onFilterChange }: any) {
  const [openMobile, setOpenMobile] = useState(false);
  const [showFilterBtn, setShowFilterBtn] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  /* 🔥 MOBILE / TABLET SCROLL HIDE-SHOW */
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 120) {
        setShowFilterBtn(false); // scroll down → hide
      } else {
        setShowFilterBtn(true); // scroll up → show
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
      {/* 🔥 FILTER BUTTON (MOBILE + TABLET ONLY) */}
      <button
        onClick={() => setOpenMobile(true)}
        className={`
          lg:hidden
          fixed top-[100px] left-4
          z-[100000]
          bg-[#F36B2A]
          text-white
          px-6 py-3
          rounded-full
          text-sm font-semibold
          shadow-lg
          transition-all duration-300
          active:scale-95
          ${
            showFilterBtn
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-4 pointer-events-none"
          }
        `}
      >
        Filter
      </button>

      {/* 🔥 OVERLAY (MOBILE + TABLET ONLY) */}
      {openMobile && (
        <div
          onClick={() => setOpenMobile(false)}
          className="fixed inset-0 bg-black/40 z-[99998] lg:hidden"
        />
      )}

      {/* 🔥 FILTER SIDEBAR */}
      <aside
        className={`
          bg-white rounded-xl shadow-xl p-5 space-y-6
          w-[300px]
          overflow-hidden

          /* 🖥 Desktop / Laptop / XL */
          lg:static lg:translate-x-0 lg:opacity-100 lg:mt-29 lg:ml-20
          lg:max-h-none lg:overflow-visible

          /* 📱 Mobile / Tablet */
          fixed top-40 left-4 z-[99999]

          transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
          ${
            openMobile
              ? "translate-x-0 opacity-100"
              : "-translate-x-full opacity-0 pointer-events-none lg:pointer-events-auto"
          }
        `}
        style={{
          maxHeight: openMobile ? "calc(100vh - 120px)" : "auto",
          overflowY: openMobile ? "auto" : "visible",
        }}
      >
        {/* ❌ CLOSE BUTTON */}
        <div className="flex justify-end lg:hidden sticky top-0 bg-white z-10 pb-2">
          <button
            onClick={() => setOpenMobile(false)}
            className="text-xl font-bold text-gray-500"
          >
            ✕
          </button>
        </div>

        {/* Availability */}
        <div className="border rounded-lg p-4">
          <h3 className="font-semibold text-[16px] mb-4">Availability</h3>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium block mb-1">From</label>
              <input
                type="date"
                className="w-full bg-gray-100 rounded-md px-3 py-2 text-sm outline-none"
              />
            </div>

            <div>
              <label className="text-sm font-medium block mb-1">To</label>
              <input
                type="date"
                className="w-full bg-gray-100 rounded-md px-3 py-2 text-sm outline-none"
              />
            </div>

            <button className="w-full bg-[#F36B2A] text-white py-2.5 rounded-md text-sm font-medium">
              Check Availability
            </button>
          </div>
        </div>
        <FilterBlock
  title="Theme"
  options={[
    "Indian Tours",
    "International Tours",
    "Wildlife Packages",
    "Pilgrimage Package"
  ]}
  onChange={(value) => {
    onFilterChange({ theme: value });
  }}
/>



<FilterBlock
  title="Duration"
  options={[
    "3 Days / 2 Nights",
    "4 Days / 3 Nights",
    "5 Days / 4 Nights",
  ]}
  onChange={(value) => {
    onFilterChange({ duration: value });
  }}
/>


        <FilterBlock
          title="Destination"
          options={[
            "Biscayne Bay",
            "Downtown Miami",
            "Wynwood Arts District",
            "Port of Miami",
            "Everglades National Park",
            "Fisher Island",
            "Coconut Grove",
          ]}
        />
      </aside>
    </>
  );
}

/* 🔹 FILTER BLOCK */
function FilterBlock({
  title,
  options,
    onChange,

}: {
  title: string;
  options: string[];
    onChange?: (value: string) => void;
}) {
  const [open, setOpen] = useState(true);

  return (
    <div className="border rounded-lg p-4">
      <div
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between mb-3 cursor-pointer"
      >
        <h3 className="font-semibold text-[16px]">{title}</h3>
        <span
          className={`transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        >
          ⌄
        </span>
      </div>

      {open && (
        <div className="space-y-2">
          {options.map((item) => (
            <label key={item} className="flex items-center gap-2 text-sm">
{/* <input
  type="checkbox"
  className="accent-[#F36B2A]"
  onChange={(e) => {
    if (!onChange) return;

    if (e.target.checked) {
      onChange(item);      // apply filter
    } else {
      onChange("");        // clear filter
    }
  }}
/> */}
<input
  type="checkbox"
  name={title}   // 👈 SAME TITLE = SAME GROUP
  className="accent-[#F36B2A]"
  onChange={() => {
    onChange?.(item);
  }}
/>




              {item}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
