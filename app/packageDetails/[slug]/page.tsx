// "use client";

// import Image from "next/image";
// import { useParams, useSearchParams } from "next/navigation";
// import { useEffect, useState } from "react";

// import { Star } from "lucide-react";

// import {
//   Hospital,
//   Computer,
//   Coffee,
//   Wifi,
//   MapPin,
//   Landmark,
//   ChevronDown,
// } from "lucide-react";

// import { DYNAMIC_PACKAGES } from "@/data/dynamicPackages";

// import ContactInfoCard from "@/app/legal/contact/ContactInfoCard";
// import VerifiedReviews from "@/components/sections/VerifiedReviews";
// import DiscoverAndNewsletter from "../discover";

// /* ✅ ONLY NEPAL PACKAGE SLUGS */
// const NEPAL_PACKAGE_SLUGS = [
//   "annapurna-base-camp-heli",
//   "janakpur-chandragiri-pokhara-kathmandu",
//   "muktinath-pashupatinath-by-flight",
// ];

// const WHATSAPP_NUMBER = "919876543210";

// export default function PackageDetailsPage() {

//   const [packageData, setPackageData] = useState<any>(null);
// const [loading, setLoading] = useState(true);

//   const { slug } = useParams();
//   console.log("slug",slug);
//   const searchParams = useSearchParams();
// useEffect(() => {
//   const fetchPackage = async () => {
//     try {
//       const res = await fetch("http://localhost:5000/api/package/5");
//       const data = await res.json();

//       console.log("API full response:", data); // 👈 यहाँ

//       if (data.success) {
//         console.log("Package data:", data.package); // 👈 package object
//         setPackageData(data.package);
//       }
//     } catch (error) {
//       console.error("API Error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchPackage();
// }, []);


//   // fetch(`http://localhost:5000/api/package/:{slug}`)

//   const title = searchParams.get("title");
//   const price = searchParams.get("price");
//   const rating = searchParams.get("rating");
//   const reviews = searchParams.get("reviews");

//   // const packageData = DYNAMIC_PACKAGES.find(
//   //   (pkg) => pkg.slug === slug
//   // );

//   const [showMore, setShowMore] = useState(false);
//   const [openDay, setOpenDay] = useState("");

//   if (!slug || !title || !price || !packageData) return null;

//   const isNepalPackage = NEPAL_PACKAGE_SLUGS.includes(packageData.slug);

//   return (
//     <>
//       {/* ================= GALLERY / HERO ================= */}
//       <section className="w-full bg-[#EAF6FA] mt-20 py-8">
//         <div className="max-w-[1300px] mx-auto px-4">
//           <div className="mb-6">
//             <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">
//               {title}
//             </h1>

//             {rating && (
//               <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
//                 ⭐ {rating}
//                 {reviews && (
//                   <span className="text-gray-400">({reviews} reviews)</span>
//                 )}
//               </div>
//             )}
//           </div>

//           {isNepalPackage ? (
//             <div className="relative w-full h-[260px] md:h-[300px] lg:h-[370px] rounded-3xl overflow-hidden">
//               <Image
//                 src={packageData.heroImage}
//                 alt={packageData.packageName}
//                 fill
//                 priority
//                 className="object-cover"
//               />
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//               <div className="grid gap-4">
//                 <Image src="/gallery/1.png" alt="" width={400} height={300} className="rounded-2xl object-cover w-full h-full" />
//                 <Image src="/gallery/2.png" alt="" width={400} height={300} className="rounded-2xl object-cover w-full h-full" />
//               </div>

//               <div className="md:col-span-2 relative">
//                 <Image src="/gallery/3.png" alt="" width={800} height={600} className="rounded-2xl object-cover w-full h-full" />
//                 <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white text-sm px-4 py-2 rounded-full shadow">
//                   Show all photos
//                 </button>
//               </div>

//               <div className="grid gap-4">
//                 <Image src="/gallery/4.png" alt="" width={400} height={300} className="rounded-2xl object-cover w-full h-full" />
//                 <Image src="/gallery/5.png" alt="" width={400} height={300} className="rounded-2xl object-cover w-full h-full" />
//               </div>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* ================= PACKAGE DETAILS ================= */}
//       <section className="w-full bg-[#F5FBFF] px-4 py-12">
//         <div className="max-w-[1300px] mx-auto flex flex-col lg:flex-row gap-10">

          // {/* LEFT */}
          // <div className="w-full lg:w-1/2 bg-[#EAF6FF] rounded-[18px] p-8">
          //   <h1 className="text-[28px] font-bold mb-3">{title}</h1>

          //   <h2 className="text-[22px] font-semibold mb-4">Overview</h2>

          //   {/* <ul className="list-disc pl-6 space-y-2 text-[15px] text-gray-700 leading-[28px]">
          //     {(showMore
          //       ? packageData.overview
          //       : packageData.overview.slice(0, 3)
          //     ).map((point, i) => (
          //       <li key={i}>{point}</li>
          //     ))}
          //   </ul> */}

            // {packageData.overview.length > 3 && (
            //   <button
            //     onClick={() => setShowMore(!showMore)}
            //     className="mt-6 px-4 py-2 border border-gray-300 rounded-full text-sm hover:bg-white transition"
            //   >
            //     {showMore ? "Show less" : "Show more"}
            //   </button>
            // )}
          // </div>

//           {/* RIGHT */}
//           <div className="w-full lg:w-1/2">
//             <div className="bg-white rounded-[22px] shadow-md p-6">
//               <p className="text-gray-500 text-[14px]">Starting from:</p>
//               <h2 className="text-[32px] font-bold mb-2">₹{startingPrice}</h2>

//               {rating && (
//                 <div className="flex items-center gap-2 text-[14px] text-gray-600 mb-5">
//                   <Star size={16} className="text-yellow-400 fill-yellow-400" />
//                   <span className="font-semibold text-black">{rating}</span>
//                   {reviews && <span>({reviews} reviews)</span>}
//                 </div>
//               )}

//               <div className="flex items-center justify-between mt-6">
//                 <div>
//                   <p className="text-gray-500 text-[14px]">Starting from:</p>
//                   <p className="text-[26px] font-bold">₹{price}</p>
//                 </div>

//                 {/* ✅ BOOK NOW → OPEN ContactWrapper */}
                // <button
                //   onClick={() => {
                //     const enquiryBtn = document.querySelector(
                //       "button[style*='vertical-rl']"
                //     ) as HTMLButtonElement | null;

                //     enquiryBtn?.click();
                //   }}
                //   className="bg-[#ff6900] cursor-pointer text-white px-6 py-3 rounded-full font-semibold hover:opacity-90 transition"
                // >
                //   Book now
                // </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ================= AMENITIES + TOUR PLAN ================= */}
//       <section className="w-full bg-[#F5FBFF] px-4 pb-16">
//         <div className="max-w-[1300px] mx-auto space-y-10">

//           <section className="w-full bg-[#EAF6FF] rounded-[18px] p-6 md:p-8">
//             <h3 className="text-[18px] font-semibold mb-4">Amenities</h3>

//             <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-[14px] text-gray-600 mb-8">
//               <Amenity icon={<Hospital size={18} />} label="Near the hospital" />
//               <Amenity icon={<Computer size={18} />} label="Free computer" />
//               <Amenity icon={<Coffee size={18} />} label="Breakfast included" />
//               <Amenity icon={<Wifi size={18} />} label="Free wifi 24/7" />
//               <Amenity icon={<MapPin size={18} />} label="Nearby city" />
//               <Amenity icon={<Landmark size={18} />} label="ATM" />
//               {packageData.hotel && (
//   <Amenity icon={<Hospital size={18} />} label="Hotel Included" />
// )}
// {packageData.food && (
//   <Amenity icon={<Coffee size={18} />} label="Food Included" />
// )}
// {packageData.transport && (
//   <Amenity icon={<MapPin size={18} />} label="Transport Included" />
// )}
// {packageData.sightseeing && (
//   <Amenity icon={<Landmark size={18} />} label="Sightseeing" />
// )}
//             </div>

//             <hr className="border-gray-200 mb-6" />

//             <h3 className="text-[18px] font-semibold mb-4">Tour Plan</h3>
//             {packageData.tourPlans.map((day: any) => (
//   <Accordion
//     key={day.id}
//     day={day.day}
//     title={day.title}
//     open={openDay === day.day}
//     onClick={() =>
//       setOpenDay(openDay === day.day ? "" : day.day)
//     }
//   >
//     <p className="text-[14px] text-gray-600 leading-[26px]">
//       {day.description}
//     </p>
//   </Accordion>
// ))}

//             {/* {packageData.tourPlans.map((day, i) => (
//               <Accordion
//                 key={i}
//                 day={day.time}
//                 title={day.title}
//                 open={openDay === day.time}
//                 onClick={() =>
//                   setOpenDay(openDay === day.time ? "" : day.time)

//                 }
//               >
//                 <p className="text-[14px] text-gray-600 leading-[26px]">
//                   {day.description}
//                 </p>
//               </Accordion>
//             ))} */}
//           </section>

//           <ContactInfoCard />
//           <VerifiedReviews />
//           <DiscoverAndNewsletter />
//         </div>
//       </section>
//     </>
//   );
// }

// /* ================= SMALL COMPONENTS ================= */

// function Amenity({ icon, label }: { icon: React.ReactNode; label: string }) {
//   return (
//     <div className="flex items-center gap-2">
//       <span className="text-gray-500">{icon}</span>
//       <span>{label}</span>
//     </div>
//   );
// }

// function Accordion({
//   day,
//   title,
//   open,
//   onClick,
//   children,
// }: {
//   day: string;
//   title: string;
//   open: boolean;
//   onClick: () => void;
//   children?: React.ReactNode;
// }) {
//   return (
//     <div className="border-b border-gray-200 pb-4 mb-4">
//       <button
//         onClick={onClick}
//         className="w-full flex items-center justify-between text-left"
//       >
//         <div className="flex items-center gap-4">
//           <span
//             className={`px-4 py-1 rounded-full text-[12px] font-medium ${
//               open ? "bg-black text-white" : "bg-gray-100 text-gray-700"
//             }`}
//           >
//             {day}
//           </span>
//           <span className="font-medium">{title}</span>
//         </div>
//         <ChevronDown
//           size={18}
//           className={`transition ${open ? "rotate-180" : ""}`}
//         />
//       </button>

//       {open && <div className="mt-4 pl-[72px]">{children}</div>}
//     </div>
//   );
// }



"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import { Star, Hospital, Coffee, MapPin, Landmark, ChevronDown } from "lucide-react";

import ContactInfoCard from "@/app/legal/contact/ContactInfoCard";
import VerifiedReviews from "@/components/sections/VerifiedReviews";
import DiscoverAndNewsletter from "../discover";

const AMENITY_MAP = [
  { key: "hotel", label: "Hotel Included", icon: <Hospital size={18} /> },
  { key: "food", label: "Food Included", icon: <Coffee size={18} /> },
  { key: "transport", label: "Transport Included", icon: <MapPin size={18} /> },
  { key: "sightseeing", label: "Sightseeing", icon: <Landmark size={18} /> },
];

export default function PackageDetailsPage() {
  const [packageData, setPackageData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showMore, setShowMore] = useState(false);
  const [openDay, setOpenDay] = useState("");

  const { slug } = useParams();

  useEffect(() => {
    if (!slug) return;

    const fetchPackage = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/package/${slug}`);
        const data = await res.json();
        if (data.success) setPackageData(data.package);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchPackage();
  }, [slug]);

  if (loading) return <p className="mt-20 text-center">Loading...</p>;
  if (!packageData) return <p className="mt-20 text-center">Package not found</p>;

  const imageUrl = packageData.heroImage?.startsWith("http")
    ? packageData.heroImage
    : `http://localhost:5000${packageData.heroImage}`;

  // const galleryImages: string[] = Array.isArray(packageData.galleryImages)
  //   ? packageData.galleryImages
  //   : [];

  const BASE_URL = "http://localhost:5000";



const galleryImages = Array.isArray(packageData.galleryImages)
  ? packageData.galleryImages.map((img: string) =>
      img.startsWith("http") ? img : `${BASE_URL}${img}`
    )
  : [];


  return (
    <>
      {/* ================= HERO ================= */}
 <section className="w-full bg-[#EAF6FA] mt-20 py-8">
  <div className="max-w-[1300px] mx-auto px-4">
    <h1 className="text-2xl md:text-3xl font-semibold mb-6">
      {packageData.packageName}
    </h1>

       {galleryImages.length >= 5 && (
  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

    {/* LEFT */}
    <div className="grid gap-4">
      {galleryImages.slice(0, 2).map((img, i) => (
        <Image
          key={i}
          src={img}
          alt="Gallery"
          width={400}
          height={300}
           unoptimized
          className="rounded-2xl object-cover w-full h-[180px]"
        />
      ))}
    </div>

    {/* CENTER */}
    <div className="md:col-span-2 relative">
      <Image
        src={galleryImages[2]}
        alt=""
        width={900}
        height={600}
         unoptimized
        priority
        className="rounded-2xl object-cover w-full h-[380px]"
      />

      <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white px-4 py-2 text-sm rounded-full shadow">
        Show all photos
      </button>
    </div>

    {/* RIGHT */}
    <div className="grid gap-4">
      {galleryImages.slice(3, 5).map((img, i) => (
        <Image
          key={i}
          src={img}
          alt=""
          width={400}
          height={300}
           unoptimized
          className="rounded-2xl object-cover w-full h-[180px]"
        />
      ))}
    </div>

  </div>
)}

  </div>
</section>



      {/* ================= GALLERY ================= */}



      {/* ================= DETAILS ================= */}
      <section className="w-full bg-[#F5FBFF] px-4 py-12">
          <div className="max-w-[1300px] mx-auto flex flex-col lg:flex-row gap-10">

    {/* LEFT */}
    <div className="w-full lg:w-1/2 bg-[#EAF6FF] rounded-[18px] p-8">
      <h1 className="text-[28px] font-bold mb-3">{packageData.packageName}</h1>

      <h2 className="text-[22px] font-semibold mb-4">Overview</h2>

     {packageData.fullDetails && (
  <>
    {/* PROSE CONTAINER */}
    <div
      className="
        overview-content prose max-w-none
        prose-ul:list-disc
        prose-ul:list-outside
        prose-ul:pl-6
        prose-li:marker:text-gray-700
        text-[15px] text-gray-700 leading-[28px]
      "
    >
      {/* CLAMP ONLY CONTENT */}

         <div
          className={!showMore ? "max-h-[280px] overflow-hidden" : ""}
          dangerouslySetInnerHTML={{
            __html: packageData.fullDetails,
          }}
        />
      </div>
      {/* <div
        className={`
    prose
    ${!showMore ? "max-h-[280px] overflow-hidden" : ""}
  `}
  dangerouslySetInnerHTML={{
    __html: packageData.fullDetails,
  }}
      />
    </div> */}

    
            {packageData.fullDetails && packageData.fullDetails.length > 300 && (
              <button
                onClick={() => setShowMore(!showMore)}
                className="mt-6 px-4 py-2 border border-gray-300 rounded-full text-sm hover:bg-white transition"
              >
                {showMore ? "Show less" : "Show more"}
              </button>
            )}

    {/* <button
      onClick={() => setShowMore(!showMore)}
      className="mt-6 px-4 py-2 border border-gray-300 rounded-full text-sm hover:bg-white transition"
    >
      {showMore ? "Show less" : "Show more"}
    </button> */}
  </>
)}

    </div>

  
    
    
          <div className="bg-white rounded-[22px] shadow-md  h-[260px] w-[600px] p-6">
            <p className="text-gray-500 text-sm">Starting from:</p>
            <h2 className="text-[32px] font-bold">
              ₹{packageData.startingPrice}
            </h2>

              <button
                  onClick={() => {
                    const enquiryBtn = document.querySelector(
                      "button[style*='vertical-rl']"
                    ) as HTMLButtonElement | null;

                    enquiryBtn?.click();
                  }}
                  className="bg-[#ff6900] cursor-pointer text-white px-6 py-3 rounded-full font-semibold hover:opacity-90 transition   mb-1 ml-100 mt-[90px]"
                >
                  Book now
                </button>


             
            
            

            {packageData.rating && (
              <div className="flex items-center gap-2 text-sm mt-2">
                <Star size={16} className="text-yellow-400 fill-yellow-400" />
                {packageData.rating} ({packageData.reviews})
              </div>
              
            )}

             
          </div>
        </div>
      </section>

      {/* ================= AMENITIES + TOUR PLAN ================= */}
      <section className="w-full bg-[#F5FBFF] px-4 pb-16">
        <div className="max-w-[1300px] mx-auto bg-[#EAF6FF] rounded-[18px] p-8">

          <h3 className="text-[18px] font-semibold mb-4">Amenities</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            {AMENITY_MAP.map(
              (item) =>
                packageData[item.key] && (
                  <Amenity key={item.key} icon={item.icon} label={item.label} />
                )
            )}
          </div>

          <hr className="mb-6" />

          <h3 className="text-[18px] font-semibold mb-4">Tour Plan</h3>

          {packageData.tourPlans?.length ? (
            packageData.tourPlans.map((plan: any, i: number) => (
              <Accordion
                key={plan.id}
                day={plan.time?.trim() || `Day ${i + 1}`}
                title={plan.title}
                open={openDay === String(plan.id)}
                onClick={() =>
                  setOpenDay(openDay === String(plan.id) ? "" : String(plan.id))
                }
              >
                <p className="text-gray-600">{plan.description}</p>
              </Accordion>
            ))
          ) : (
            <p className="text-gray-500">Tour plan not available</p>
          )}
        </div>
      </section>

      <ContactInfoCard />
      <VerifiedReviews />
      <DiscoverAndNewsletter />
    </>
  );
}

/* ================= SMALL COMPONENTS ================= */

function Amenity({ icon, label }: any) {
  return (
    <div className="flex items-center gap-2">
      {icon}
      <span>{label}</span>
    </div>
  );
}

function Accordion({ day, title, open, onClick, children }: any) {
  return (
    <div className="border-b pb-4 mb-4">
      <button onClick={onClick} className="w-full flex items-center gap-4">
        <span className="bg-black text-white text-xs px-3 py-1 rounded-full">
          {day}
        </span>
        <span className="flex-1 text-left font-medium">{title}</span>
        <ChevronDown className={open ? "rotate-180" : ""} />
      </button>
      {open && <div className="mt-4">{children}</div>}
    </div>
  );
}
