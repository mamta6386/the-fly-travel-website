// import Image from "next/image";
// import Filter from "./filter";

// export default function Packages() {
//   return (
//     <section className="relative w-full">
//       {/* BANNER */}
//       <div className="relative w-full h-[260px] sm:h-[320px] md:h-[380px] lg:h-[450px]">
//         <Image
//           src="/details/Vector.png"
//           alt="Packages Banner"
//           fill
//           priority
//           className="object-cover"
//         />

//         {/* BANNER TITLE */}
//         <div className="absolute inset-0 flex items-center justify-center">
//           <h1
//             className="
//               text-white font-bold tracking-wide
//               text-[24px] 
//               sm:text-[32px]
//               md:text-[44px]
//               lg:text-[50px]
//               xl:text-[60px]
//             "
//           >
//             Packages
//           </h1>
//         </div>
//       </div>

//       {/* FILTER – LEFT SIDE */}
//       <div className="absolute left-4 sm:left-6 top-32 sm:top-36 md:top-40 z-[99999]">
//         <Filter />
//       </div>
//     </section>
//   );
// }


"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation"; 
// import Filter from "./filter";
import FilterSidebar from "./filter";
const API = "http://localhost:5000/api/package/all";


export default function Packages() {
  const [filters, setFilters] = useState<any>({});

  const [packages, setPackages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter(); 

const THEME_MAP: Record<string, any> = {
  "Indian Tours": { categoryId: "1" },
  "International Tours": { categoryId: "2" },
    "Wildlife Packages": {categoryId: "3" },
    "Pilgrimage Package":{categoryId: "4" }
};

// const fetchPackages = async (filters: any = {}) => {
//   try {
//     setLoading(true); // 👈 START LOADING

//     console.log("FILTERS:", filters);

//     const themeFilter = THEME_MAP[filters.theme] || {};

//     const params = new URLSearchParams({
//       categoryId: themeFilter.categoryId || "1",
//       ...(themeFilter.subCategoryId && {
//         subCategoryId: themeFilter.subCategoryId,
//       }),
//     });

//     console.log("FINAL API:", params.toString());

//     const res = await fetch(
//       `http://localhost:5000/api/package/all/?${params}`
//     );

//     const data = await res.json();

//     console.log("API RESPONSE:", data);

//     setPackages(data.packages || []);
//   } catch (err) {
//     console.error(err);
//   } finally {
//     setLoading(false); // ✅ MOST IMPORTANT LINE
//   }
// };


useEffect(() => {
  fetchPackages(); // 👈 first load
}, []);


const fetchPackages = async (filters: any = {}) => {
  try {
    setLoading(true);

    const themeFilter = THEME_MAP[filters.theme] || {};

    const params = new URLSearchParams({
      categoryId: themeFilter.categoryId || "1",
      ...(themeFilter.subCategoryId && {
        subCategoryId: themeFilter.subCategoryId,
      }),
    });

    // 🔥 DURATION CONNECTED
    if (filters.duration) {
      params.append("duration", filters.duration);
    }

    const res = await fetch(
      `http://localhost:5000/api/package/all/?${params}`
    );

    const data = await res.json();
    setPackages(data.packages || []);
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
};



  return (
    <section className="relative w-full">
      {/* BANNER */}
      <div className="relative w-full h-[260px] sm:h-[320px] md:h-[380px] lg:h-[450px] ">
        <Image
          src="/details/Vector.png"
          alt="Packages Banner"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-white font-bold text-[24px] sm:text-[32px] md:text-[44px] lg:text-[50px] xl:text-[60px]">
            Packages
          </h1>
        </div>
      </div>
      <FilterSidebar
  onFilterChange={(newFilter: any) => {
    setFilters((prev: any) => {
      const updated = { ...prev, ...newFilter };
      fetchPackages(updated);
      return updated;
    });
  }}
/>


{/* 
<FilterSidebar onFilterChange={fetchPackages} /> */}


  <div className="max-w-[1300px] mx-auto px-4 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  
  {loading && (
    <p className="col-span-full text-center">Loading packages...</p>
  )}

  {!loading && packages.length === 0 && (
    <p className="col-span-full text-center text-gray-500">
      No packages found
    </p>
  )}

  {!loading &&
    packages.map((pkg) => (
      <div key={pkg.id} className="bg-white rounded-xl shadow p-4">
        <img
          src={`http://localhost:5000${pkg.heroImage}`}
          className="rounded-lg h-[180px] w-full object-cover"
        />
        <h3 className="mt-3 font-semibold">{pkg.packageName}</h3>
        <p className="text-sm text-gray-500">{pkg.duration}</p>
        <p className="font-bold text-[#F36B2A]">
          ₹ {pkg.startingPrice}
        </p>
                           <button
  onClick={() => router.push(`/packageDetails/${pkg.id}`)}
  className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
>
  View Package
</button>

      </div>

    ))}
</div>

    </section>
  );
}

