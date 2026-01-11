

"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type PopupType = "india" | "international" | "wildlife" | "pilgrimage";

/* ================= POPUP DATA ================= */
const POPUP_CONFIG: Record<
  PopupType,
  { data: [string, string][]; image: string }
> = {
  india: {
    data: [
      ["uttarakhand", "Uttarakhand Holidays"],
      ["kerala", "Kerala Holidays"],
      ["north-east", "North East Tour"],
      ["rajasthan", "Rajasthan Tour"],
      ["gujarat", "Gujarat"],
      ["odisha", "Odisha"],
      ["himachal", "Himachal"],
    ],
    image: "/hero/indian-tour.png",
  },
  international: {
    data: [
      ["arctic-circle", "Arctic Circle"],
      ["switzerland-paris", "Switzerland & Paris"],
      ["bali", "Bali"],
      ["vietnam", "Vietnam"],
      ["singapore-malaysia", "Singapore and Malaysia"],
      ["thailand", "Thailand"],
      ["sri-lanka", "Sri Lanka"],
      ["cruise-holidays", "Cruise Holidays"],
      ["almaty", "Almaty Tour Packages"],
      ["laos-cambodia", "Laos and Cambodia"],
      ["nepal", "Nepal"],
    ],
    image: "/hero/international.jpg",
  },
  wildlife: {
    data: [
      ["ranthambore", "Ranthambore Tour Packages"],
      ["jawai-leopard-safari", "Jawai Leopard Safari"],
    ],
    image: "/hero/wildlife.jpg",
  },
  pilgrimage: {
    data: [
      ["varanasi-ayodhya", "Varanasi and Ayodhya"],
      ["divine-maharashtra", "Divine Maharashtra"],
      ["rameshwaram-madurai", "Rameshwaram and Madurai"],
      ["jyotirlinga", "Jyotirlinga Tour Packages"],
      ["jagannath-puri", "Jagannath Puri Tour"],
      ["jageshwar-kasar-devi", "Jageshwar Dham and Kasar Devi"],
      ["dwarka-somnath", "Dwarka and Somnath"],
      ["kamakhya-devi", "Kamakhya Devi Shakthipeeth"],
      ["mahakaleshwar-omkareshwar", "Mahakaleshwar and Omkareshwar"],
      ["ganga-sagar", "Ganga Sagar"],
      ["haridwar-rishikesh", "Haridwar and Rishikesh"],
      ["baba-baidyanath", "Baba Baidyanath Jyotirlinga"],
    ],
    image: "/hero/Pilgrimage.jpg",
  },
};

export default function Header() {
  const headerRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [activePopup, setActivePopup] = useState<PopupType | null>(null);

  /* ===== DESKTOP OUTSIDE CLICK ===== */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActivePopup(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const popupData = activePopup ? POPUP_CONFIG[activePopup] : null;

  return (
    <>
      <div ref={headerRef}>
        {/* ================= HEADER ================= */}
        <header
          className="fixed top-0 z-[999999] w-full h-[88px] bg-white shadow-sm text-black"
          style={{ colorScheme: "light" }}   // ✅ DARK MODE FIX
        >
          <div className="max-w-[1440px] mx-auto h-full px-6 flex items-center">
            <Link href="/" className="cursor-pointer">
  <Image
    src="/logo.png"
    alt="TheFly Trips"
    width={180}
    height={60}
    className="w-[110px] h-auto sm:w-[150px] md:w-[160px] lg:w-[160px]"
  />
</Link>

            {/* DESKTOP MENU */}
            <nav className="flex-1 hidden lg:flex justify-center gap-10 font-medium">
              {(
                [
                  ["india", "India Holidays"],
                  ["international", "International Tours"],
                  ["wildlife", "Wildlife Tour Packages"],
                  ["pilgrimage", "Pilgrimage Packages"],
                ] as [PopupType, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() =>
                    setActivePopup(prev => (prev === key ? null : key))
                  }
                  className="flex items-center gap-1 cursor-pointer text-black"
                >
                  {label}
                  <span className="text-xs">
                    {activePopup === key ? "▲" : "▼"}
                  </span>
                </button>
              ))}

              <Link href="/legal/contact" className="cursor-pointer text-black">
                Contact Us
              </Link>
            </nav>

            {/* MOBILE TOGGLE */}
            <button
              className="lg:hidden ml-auto text-3xl cursor-pointer text-black"
              onClick={() => {
                setOpen(prev => {
                  const next = !prev;
                  if (!next) setActivePopup(null);
                  return next;
                });
              }}
            >
              {open ? "✕" : "☰"}
            </button>
          </div>
        </header>

        {/* ================= DESKTOP POPUP ================= */}
        {popupData && (
          <div
            className="
              hidden lg:grid fixed top-[92px] left-1/2 -translate-x-1/2
              w-[1100px] min-h-[300px]
              bg-[#EAF6FF] rounded-xl p-3 shadow-xl
              grid-cols-2 gap-2 z-[999999] text-black
            "
            style={{ colorScheme: "light" }}
          >
            <div className="grid grid-cols-3 gap-y-1 text-sm">
              {popupData.data.map(([slug, label]) => (
                <Link
                  key={slug}
                  href={`/destinations/${activePopup}/${slug}`}
                  onClick={() => setActivePopup(null)}
                  className="hover:text-orange-500 cursor-pointer"
                >
                  {label}
                </Link>
              ))}
            </div>

            <div className="relative rounded-lg overflow-hidden">
              <Image src={popupData.image} alt="Tours" fill className="object-cover" />
            </div>
          </div>
        )}
      </div>

      {/* ================= OVERLAY ================= */}
      {open && (
        <div
          onClick={() => {
            setOpen(false);
            setActivePopup(null);
          }}
          className="fixed inset-0 bg-black/20 z-[999998] lg:hidden"
        />
      )}

      {/* ================= MOBILE / TABLET DRAWER ================= */}
      <aside
        className={`
          fixed top-[88px] left-0 h-[calc(100vh-88px)]
          bg-white z-[999999] overflow-y-auto
          transform transition-transform duration-300
          w-[70%] sm:w-1/2 lg:hidden
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
        style={{ colorScheme: "light" }}   // ✅ MAIN FIX
      >
        <nav className="px-6 py-6 space-y-4 font-medium text-black">
          {(
            [
              ["india", "India Holidays"],
              ["international", "International Tours"],
              ["wildlife", "Wildlife Tour Packages"],
              ["pilgrimage", "Pilgrimage Packages"],
            ] as [PopupType, string][]
          ).map(([key, label]) => (
            <div key={key}>
              <button
                onClick={() =>
                  setActivePopup(prev => (prev === key ? null : key))
                }
                className="w-full flex justify-between py-2 cursor-pointer text-black"
              >
                {label}
                <span>▼</span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  activePopup === key ? "max-h-[600px]" : "max-h-0"
                }`}
              >
                <div className="grid grid-cols-2 gap-2 text-sm text-black">
                  {POPUP_CONFIG[key].data.map(([slug, title]) => (
                    <Link
                      key={slug}
                      href={`/destinations/${key}/${slug}`}
                      onClick={() => setOpen(false)}
                      className="hover:text-orange-500 cursor-pointer"
                    >
                      {title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}

          <Link
            href="/legal/contact"
            onClick={() => setOpen(false)}
            className="block pt-4 cursor-pointer text-black"
          >
            Contact Us
          </Link>
        </nav>
      </aside>
    </>
  );
}



// "use client";

// import Link from "next/link";
// import Image from "next/image";
// import { useEffect, useRef, useState } from "react";

// /* ================= TYPES ================= */
// type SubCategory = {
//   id: number;
//   name: string;
// };

// type Category = {
//   id: number;
//   name: string;
//   slug: string;
//   subCategories: SubCategory[];
// };

// /* ================= CATEGORY IMAGES ================= */
// const CATEGORY_IMAGES: Record<string, string> = {
//   "india-holiday": "/hero/indian-tour.png",
//   "international-holiday": "/hero/international.jpg",
//   "wildlife-tour-package": "/hero/wildlife.jpg",
//   "pilgrimage-package": "/hero/Pilgrimage.jpg",
// };

// export default function Header() {
//   const headerRef = useRef<HTMLDivElement | null>(null);

//   const [open, setOpen] = useState(false);
//   const [activePopup, setActivePopup] = useState<string | null>(null);
//   const [categories, setCategories] = useState<Category[]>([]);

//   /* ================= FETCH CATEGORIES ================= */
//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const res = await fetch(
//           "http://localhost:5000/api/category/all"
//         );
//         const data = await res.json();

//         if (data.success) {
//           const formatted = data.categories.map((cat: any) => ({
//             ...cat,
//             slug: cat.name.toLowerCase().replace(/\s+/g, "-"),
//           }));
//           setCategories(formatted);
//         }
//       } catch (err) {
//         console.error("Category API error:", err);
//       }
//     };

//     fetchCategories();
//   }, []);

//   /* ================= ACTIVE CATEGORY ================= */
//   const activeCategory = categories.find(
//     cat => cat.slug === activePopup
//   );

//   const activeImage =
//     activeCategory &&
//     CATEGORY_IMAGES[activeCategory.slug]
//       ? CATEGORY_IMAGES[activeCategory.slug]
//       : null;

//   /* ================= OUTSIDE CLICK ================= */
//   useEffect(() => {
//     const handler = (e: MouseEvent) => {
//       if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
//         setActivePopup(null);
//       }
//     };
//     document.addEventListener("mousedown", handler);
//     return () => document.removeEventListener("mousedown", handler);
//   }, []);

//   return (
//     <>
//       <div ref={headerRef}>
//         {/* ================= HEADER ================= */}
//         <header className="fixed top-0 z-[999999] w-full h-[88px] bg-white shadow-sm">
//           <div className="max-w-[1440px] mx-auto h-full px-6 flex items-center">
//             <Link href="/">
//               <Image
//                 src="/logo.png"
//                 alt="TheFly Trips"
//                 width={160}
//                 height={60}
//               />
//             </Link>

//             {/* ================= DESKTOP MENU ================= */}
//             <nav className="flex-1 hidden lg:flex justify-center gap-10 font-medium">
//               {categories.map(cat => (
//                 <button
//                   key={cat.id}
//                   onClick={() =>
//                     setActivePopup(prev =>
//                       prev === cat.slug ? null : cat.slug
//                     )
//                   }
//                   className="flex items-center gap-1"
//                 >
//                   {cat.name}
//                   <span className="text-xs">
//                     {activePopup === cat.slug ? "▲" : "▼"}
//                   </span>
//                 </button>
//               ))}

//               <Link href="/legal/contact">Contact Us</Link>
//             </nav>

//             {/* ================= MOBILE TOGGLE ================= */}
//             <button
//               className="lg:hidden ml-auto text-3xl"
//               onClick={() => {
//                 setOpen(prev => {
//                   const next = !prev;
//                   if (!next) setActivePopup(null);
//                   return next;
//                 });
//               }}
//             >
//               {open ? "✕" : "☰"}
//             </button>
//           </div>
//         </header>

//         {/* ================= DESKTOP POPUP ================= */}
//         {activeCategory && (
//           <div
//             className="
//               hidden lg:grid fixed top-[92px] left-1/2 -translate-x-1/2
//               w-[1100px] min-h-[300px]
//               bg-[#EAF6FF] rounded-xl p-3 shadow-xl
//               grid-cols-2 gap-2 z-[999999]
//             "
//           >
//             {/* SUB CATEGORIES */}
//             <div className="grid grid-cols-3 gap-y-1 text-sm">
//               {activeCategory.subCategories.map(sub => (
//                 <Link
//                   key={sub.id}
//                   href={`/destinations/${activeCategory.slug}/${sub.name
//                     .toLowerCase()
//                     .replace(/\s+/g, "-")}`}
//                   onClick={() => setActivePopup(null)}
//                   className="hover:text-orange-500"
//                 >
//                   {sub.name}
//                 </Link>
//               ))}
//             </div>

//             {/* CATEGORY IMAGE */}
//             <div className="relative rounded-lg overflow-hidden">
//               {activeImage && (
//                 <Image
//                   src={activeImage}
//                   alt={activeCategory.name}
//                   fill
//                   className="object-cover"
//                   priority
//                 />
//               )}
//             </div>
//           </div>
//         )}
//       </div>

//       {/* ================= OVERLAY ================= */}
//       {open && (
//         <div
//           onClick={() => {
//             setOpen(false);
//             setActivePopup(null);
//           }}
//           className="fixed inset-0 bg-black/20 z-[999998] lg:hidden"
//         />
//       )}

//       {/* ================= MOBILE DRAWER ================= */}
//       <aside
//         className={`fixed top-[88px] left-0 h-[calc(100vh-88px)]
//           bg-white z-[999999] overflow-y-auto
//           transform transition-transform duration-300
//           w-[70%] sm:w-1/2 lg:hidden
//           ${open ? "translate-x-0" : "-translate-x-full"}`}
//       >
//         <nav className="px-6 py-6 space-y-4">
//           {categories.map(cat => (
//             <div key={cat.id}>
//               <button
//                 onClick={() =>
//                   setActivePopup(prev =>
//                     prev === cat.slug ? null : cat.slug
//                   )
//                 }
//                 className="w-full flex justify-between py-2"
//               >
//                 {cat.name}
//                 <span>▼</span>
//               </button>

//               <div
//                 className={`overflow-hidden transition-all duration-300 ${
//                   activePopup === cat.slug ? "max-h-[600px]" : "max-h-0"
//                 }`}
//               >
//                 <div className="grid grid-cols-2 gap-2 text-sm">
//                   {cat.subCategories.map(sub => (
//                     <Link
//                       key={sub.id}
//                       href={`/destinations/${cat.slug}/${sub.name
//                         .toLowerCase()
//                         .replace(/\s+/g, "-")}`}
//                       onClick={() => setOpen(false)}
//                       className="hover:text-orange-500"
//                     >
//                       {sub.name}
//                     </Link>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           ))}

//           <Link href="/legal/contact" onClick={() => setOpen(false)}>
//             Contact Us
//           </Link>
//         </nav>
//       </aside>
//     </>
//   );
// }


// "use client";

// import Link from "next/link";
// import Image from "next/image";
// import { useEffect, useRef, useState } from "react";

// /* ================= TYPES ================= */
// type SubCategory = {
//   id: number;
//   name: string;
// };

// type Category = {
//   id: number;
//   name: string;
//   subCategories: SubCategory[];
// };

// /* ================= CATEGORY IMAGES ================= */
// const CATEGORY_IMAGES: Record<string, string> = {
//   "india-holiday": "/hero/indian-tour.png",
//   "international-holiday": "/hero/international.jpg",
//   "wildlife-tour-package": "/hero/wildlife.jpg",
//   "pilgrimage-package": "/hero/Pilgrimage.jpg",
// };

// /* ================= SLUG HELPER ================= */
// const makeSlug = (text: string) =>
//   text
//     .toLowerCase()
//     .trim()
//     .replace(/&/g, "and")
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/(^-|-$)+/g, "");

// /* ================= COMPONENT ================= */
// export default function Header() {
//   const headerRef = useRef<HTMLDivElement | null>(null);

//   const [open, setOpen] = useState(false);
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [activeCategoryId, setActiveCategoryId] = useState<number | null>(null);

//   /* ================= FETCH CATEGORIES ================= */
//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const res = await fetch(
//           "http://localhost:5000/api/category/all"
//         );
//         const data = await res.json();

//         if (data.success) {
//           setCategories(data.categories);
//         }
//       } catch (err) {
//         console.error("Category API error:", err);
//       }
//     };

//     fetchCategories();
//   }, []);

//   /* ================= OUTSIDE CLICK ================= */
//   useEffect(() => {
//     const handler = (e: MouseEvent) => {
//       if (
//         headerRef.current &&
//         !headerRef.current.contains(e.target as Node)
//       ) {
//         setActiveCategoryId(null);
//       }
//     };

//     document.addEventListener("mousedown", handler);
//     return () => document.removeEventListener("mousedown", handler);
//   }, []);

//   /* ================= ACTIVE CATEGORY ================= */
//   const activeCategory = categories.find(
//     cat => cat.id === activeCategoryId
//   );

//   const categorySlug = activeCategory
//     ? makeSlug(activeCategory.name)
//     : null;

//   const activeImage =
//     categorySlug && CATEGORY_IMAGES[categorySlug]
//       ? CATEGORY_IMAGES[categorySlug]
//       : null;

//   /* ================= JSX ================= */
//   return (
//     <>
//       <div ref={headerRef}>
//         {/* ================= HEADER ================= */}
//         <header className="fixed top-0 z-[999999] w-full h-[88px] bg-white shadow-sm">
//           <div className="max-w-[1440px] mx-auto h-full px-6 flex items-center">
//             <Link href="/">
//               <Image
//                 src="/logo.png"
//                 alt="TheFly Trips"
//                 width={180}
//                 height={60}
//               />
//             </Link>

//             {/* ================= DESKTOP MENU ================= */}
//             <nav className="flex-1 hidden lg:flex justify-center gap-10 font-medium">
//               {categories.map(cat => (
//                 <button
//                   key={cat.id}
//                   onClick={() =>
//                     setActiveCategoryId(prev =>
//                       prev === cat.id ? null : cat.id
//                     )
//                   }
//                   className="flex items-center gap-1 cursor-pointer"
//                 >
//                   {cat.name}
//                   <span className="text-xs">
//                     {activeCategoryId === cat.id ? "▲" : "▼"}
//                   </span>
//                 </button>
//               ))}

//               <Link href="/legal/contact">Contact Us</Link>
//             </nav>

//             {/* ================= MOBILE TOGGLE ================= */}
//             <button
//               className="lg:hidden ml-auto text-3xl"
//               onClick={() => setOpen(prev => !prev)}
//             >
//               {open ? "✕" : "☰"}
//             </button>
//           </div>
//         </header>

//         {/* ================= DESKTOP POPUP ================= */}
//         {activeCategory && (
//           <div
//             className="
//               hidden lg:grid fixed top-[92px] left-1/2 -translate-x-1/2
//               w-[1100px] min-h-[300px]
//               bg-[#EAF6FF] rounded-xl p-3 shadow-xl
//               grid-cols-2 gap-2 z-[999999]
//             "
//           >
//             {/* ================= SUB CATEGORIES ================= */}
//             <div className="grid grid-cols-3 gap-y-1 text-sm">
//               {activeCategory.subCategories.map(sub => (
//                 <Link
//                   key={sub.id}
//                   href={`/destinations/${categorySlug}/${makeSlug(
//                     sub.name
//                   )}`}
//                   onClick={() => setActiveCategoryId(null)}
//                   className="hover:text-orange-500"
//                 >
//                   {sub.name}
//                 </Link>
//               ))}
//             </div>

//             {/* ================= CATEGORY IMAGE ================= */}
//             <div className="relative rounded-lg overflow-hidden">
//               {activeImage && (
//                 <Image
//                   src={activeImage}
//                   alt={activeCategory.name}
//                   fill
//                   className="object-cover"
//                   priority
//                 />
//               )}
//             </div>
//           </div>
//         )}
//       </div>

//       {/* ================= OVERLAY ================= */}
//       {open && (
//         <div
//           onClick={() => {
//             setOpen(false);
//             setActiveCategoryId(null);
//           }}
//           className="fixed inset-0 bg-black/20 z-[999998] lg:hidden"
//         />
//       )}

//       {/* ================= MOBILE DRAWER ================= */}
//       <aside
//         className={`
//           fixed top-[88px] left-0 h-[calc(100vh-88px)]
//           bg-white z-[999999] overflow-y-auto
//           transform transition-transform duration-300
//           w-[70%] sm:w-1/2 lg:hidden
//           ${open ? "translate-x-0" : "-translate-x-full"}
//         `}
//       >
//         <nav className="px-6 py-6 space-y-4 font-medium">
//           {categories.map(cat => (
//             <div key={cat.id}>
//               <button
//                 onClick={() =>
//                   setActiveCategoryId(prev =>
//                     prev === cat.id ? null : cat.id
//                   )
//                 }
//                 className="w-full flex justify-between py-2"
//               >
//                 {cat.name}
//                 <span>▼</span>
//               </button>

//               <div
//                 className={`overflow-hidden transition-all duration-300 ${
//                   activeCategoryId === cat.id
//                     ? "max-h-[600px]"
//                     : "max-h-0"
//                 }`}
//               >
//                 <div className="grid grid-cols-2 gap-2 text-sm">
//                   {cat.subCategories.map(sub => (
//                     <Link
//                       key={sub.id}
//                       href={`/destinations/${makeSlug(
//                         cat.name
//                       )}/${makeSlug(sub.name)}`}
//                       onClick={() => setOpen(false)}
//                       className="hover:text-orange-500"
//                     >
//                       {sub.name}
//                     </Link>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           ))}

//           <Link href="/legal/contact" onClick={() => setOpen(false)}>
//             Contact Us
//           </Link>
//         </nav>
//       </aside>
//     </>
//   );
// }
