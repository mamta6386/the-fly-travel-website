

// "use client";

// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import { DYNAMIC_PACKAGES } from "@/data/dynamicPackages";

// export default function DyPackage() {
//   const router = useRouter();

//   /* ✅ SAME FUNCTION – TOUCH NAHI KIYA */
//   const goToPackageDetails = (item: any) => {
//     router.push(
//       `/packageDetails/${item.slug}?title=${encodeURIComponent(
//         item.title
//       )}&price=${item.price}&rating=${item.rating}&reviews=${item.reviews}`
//     );
//   };

//   return (
//     <section className="relative w-full bg-[#ECF8FF] py-12">
      
//       {/* 🔹 TOP RIGHT ICON */}
//       <button
//   onClick={() => router.push("/filter/Packages")}
//   className="
//     absolute top-2 right-6 md:-mt-2 lg:-mt-2
//     w-9 h-9              /* 📱 mobile – small */
//     md:w-11 md:h-11     /* 📱 tablet – medium */
//     lg:w-14 lg:h-14     /* 💻 laptop – large */
//     rounded-full
//     border border-blue-500
//     flex items-center justify-center
//     text-blue-500
//     hover:bg-blue-500 hover:text-white
//     transition cursor-pointer
//     z-10
//   "
//   aria-label="Open Packages"
// >
//   →
// </button>


//       <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {DYNAMIC_PACKAGES.map((pkg) => (
//           <div
//             key={pkg.slug}
//             className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col transition hover:shadow-md"
//           >
//             {/* IMAGE */}
//             <div className="relative h-[200px]">
//               <Image
//                 src={pkg.image}
//                 alt={pkg.title}
//                 fill
//                 className="object-cover"
//               />

//               {/* TOP RATED BADGE */}
//               <span className="absolute top-3 left-3 bg-white text-orange-500 text-xs font-semibold px-3 py-1 rounded-full">
//                 Top Rated
//               </span>

//               {/* RATING */}
//               <div className="absolute bottom-3 right-3 bg-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 shadow">
//                 ⭐ {pkg.rating}
//                 <span className="text-gray-500 text-xs">
//                   ({pkg.reviews})
//                 </span>
//               </div>
//             </div>

//             {/* CONTENT */}
//             <div className="p-4 flex flex-col flex-1 space-y-2">
//               <h3 className="text-base font-semibold leading-snug min-h-[42px]">
//                 {pkg.title}
//               </h3>

//               <div className="flex items-center text-xs text-gray-600 gap-4">
//                 <span>⏱ {pkg.duration}</span>
//                 <span>👥 {pkg.guests}</span>
//               </div>

//               <div>
//                 <p className="text-xs text-gray-500">Starting from</p>
//                 <p className="text-lg font-bold">₹{pkg.price}</p>
//               </div>

//               {/* BUTTON */}
              // <button
              //   onClick={() => goToPackageDetails(pkg)}
              //   className="mt-auto cursor-pointer bg-[#F97316] text-white py-2.5 rounded-xl text-sm font-medium hover:bg-[#ea6a0f]"
              // >
              //   View Package
              // </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }





















"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";

// Banners Data Imports
import { INDIA_CITY_BANNERS } from "@/data/indiaCityBanners";
import { INTERNATIONAL_CITY_BANNERS } from "@/data/internationalCityBanners"; 
import { PILGRIMAGE_CITY_BANNERS } from "@/data/pilgrimageCityBanners";
import { WILDLIFE_CITY_BANNERS } from "@/data/wildlifeCityBanners";

// Components Imports
import TrendingDestinations from "@/components/sections/TrendingDestinations";
import VerifiedReviews from "@/components/sections/VerifiedReviews";

// Helper function for slug matching
const makeSlug = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

// Interface for Type Safety
interface PackageType {
  id: string | number;
  packageName: string;
  slug: string;
  heroImage: string;
  duration: string;
  startingPrice: number;
  rating?: number;
  reviews?: number;
  guestCount:string;
}

export default function SubCategoryPackagesPage() {
  const { subcategory } = useParams();
  const router = useRouter(); 
  const [packages, setPackages] = useState<PackageType[]>([]);
  const [loading, setLoading] = useState(true);

  // --- Logic: Combine all banner data objects into one ---
  const subSlug = typeof subcategory === "string" ? subcategory.toLowerCase() : "";
  const allBanners: Record<string, any> = { 
    ...INDIA_CITY_BANNERS, 
    ...INTERNATIONAL_CITY_BANNERS, 
    ...PILGRIMAGE_CITY_BANNERS, 
    ...WILDLIFE_CITY_BANNERS 
  };
  
  // Find banner from merged object using the URL slug
  const bannerData = allBanners[subSlug];

  const goToPackageDetails = (pkg: any) => {
    // router.push(`/packageDetails/${item.slug}`);
    // router.push(`/package/${pkg.id}`);
    router.push(`/packageDetails/${pkg.id}`);
  };

  useEffect(() => {
    if (!subcategory) return;

    const fetchPackages = async () => {
      try {
        setLoading(true);
        // 1. Fetch all categories to find the matching ID
        const res = await fetch("http://localhost:5000/api/category/all");
        const data = await res.json();

        if (!data.success) {
          setPackages([]);
          return;
        }

        // 2. Find the subcategory ID based on URL slug
        let subCategoryId: number | null = null;
        for (const cat of data.categories) {
          const found = cat.subCategories.find(
            (sub: any) => makeSlug(sub.name) === subcategory
          );
          if (found) {
            subCategoryId = found.id;
            break;
          }
        }

        // 3. Fetch packages for that specific subcategory ID
        if (subCategoryId) {
          const pkgRes = await fetch(
            `http://localhost:5000/api/package/by-subcategory/${subCategoryId}`
          );
          const pkgData = await pkgRes.json();
          setPackages(pkgData);
        } else {
          setPackages([]);
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setPackages([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, [subcategory]);

  if (loading) {
    return <p className="text-center py-10 font-medium">Loading destination packages...</p>;
  }

  return (
    <main className="w-full">
      {/* 🔹 BANNER SECTION */}
      {bannerData ? (
        <section className="w-full mt-[88px] relative h-[240px] md:h-[320px] lg:h-[380px]">
          <Image 
            src={bannerData.image} 
            alt={bannerData.title} 
            fill 
            priority 
            className="object-cover" 
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-[1440px] mx-auto px-6 w-full">
              <h1 className="text-white text-3xl md:text-5xl font-semibold drop-shadow-md">
                {bannerData.title}
              </h1>
            </div>
          </div>
              <button
        onClick={() => router.push("/filter/Packages")}
        className="absolute top-2 right-6 w-10 h-10 md:w-12 md:h-12 rounded-full border border-blue-500 flex items-center justify-center text-blue-500 hover:bg-blue-500 hover:text-white transition z-10"
      >
        →
      </button>







        </section>
      ) : (
        <div className="mt-[120px] text-center">
          <h1 className="text-3xl font-bold capitalize">{subSlug.replace(/-/g, " ")}</h1>
        </div>
      )}

      {/* 🔹 PACKAGES GRID */}
      <section className="relative max-w-[1200px] mx-auto py-10 px-4">
        {/* Navigation/Filter Button */}
              <button
  onClick={() => router.push("/filter/Packages")}
  className="
    absolute top-2 right-6 md:-mt-2 lg:-mt-2
    w-9 h-9              /* 📱 mobile – small */
    md:w-11 md:h-11     /* 📱 tablet – medium */
    lg:w-14 lg:h-14     /* 💻 laptop – large */
    rounded-full
    border border-blue-500
    flex items-center justify-center
    text-blue-500
    hover:bg-blue-500 hover:text-white
    transition cursor-pointer
    z-10
  "
  aria-label="Open Packages"
>
  →
</button>
        {/* <button
          onClick={() => router.push("/filter/Packages")}
          className="absolute top-2 right-6 w-10 h-10 md:w-12 md:h-12 rounded-full border border-blue-500 flex items-center justify-center text-blue-500 hover:bg-blue-500 hover:text-white transition z-10 bg-white shadow-sm"
        >
          →
        </button> */}

        {packages.length === 0 ? (
           <div className="text-center py-16 bg-gray-50 rounded-xl border-2 border-dashed">
              <p className="text-lg text-gray-600 font-medium">No packages found for "{subcategory}"</p>
              <button onClick={() => router.back()} className="text-blue-500 hover:text-blue-700 underline mt-2 transition">
                Go Back
              </button>
           </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div key={pkg.id} className="bg-white rounded-xl shadow-md overflow-hidden border hover:shadow-lg transition-shadow duration-300">
                <div className="relative h-[220px]">
                  <Image
                    src={`http://localhost:5000${pkg.heroImage}`}
                    alt={pkg.packageName}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-white/95 text-orange-500 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                    Top Rated
                  </span>
                  <div className="absolute bottom-3 right-3 bg-white/95 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 shadow-sm">
                    ⭐ {pkg.rating ?? 4.5}
                    <span className="text-gray-500 text-xs">({pkg.reviews ?? 120})</span>
                  </div>
                </div>
















                <div className="p-5">
                  <h3 className="font-bold text-lg text-gray-800 line-clamp-1"> {pkg.packageName}</h3>
                  <p className="text-sm text-gray-500 mt-1">⏱ {pkg.duration}</p>
                  <p className="text-sm text-gray-500 mt-1">👥 {pkg.guestCount}</p>

                  <div className="flex items-center justify-between mt-4">
                    <div>
                      <p className="text-xs text-gray-400">Starting from</p>
                      <p className="font-bold text-black-600 text-xl">
                        ₹{pkg.startingPrice.toLocaleString()}
                      </p>
                    </div>
                     
                    {/* <button
  onClick={() => router.push(`/packageDetails/${pkg.id}`)}
  className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
>
  View Package
</button> */}
                    {/* <button
  onClick={() => goToPackageDetails(pkg)}
  className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
>
  View Details
</button> */}
                    {/* <button
                      onClick={() => goToPackageDetails(pkg)}
                      className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                    >
                      View Details
                    </button> */}
                  </div>
                           <button
                onClick={() => goToPackageDetails(pkg)}
                className="mt-auto cursor-pointer bg-[#F97316] text-white py-2.5    px-30 rounded-xl text-sm font-medium hover:bg-[#ea6a0f]"
              >
                View Package
              </button>
                
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 🔹 BOTTOM SECTIONS */}
      <TrendingDestinations />
      <VerifiedReviews />
    </main>
  );
}