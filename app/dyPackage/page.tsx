
// "use client";

// import Image from "next/image";
// import { useRouter } from "next/navigation";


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
//               <button
//                 onClick={() => goToPackageDetails(pkg)}
//                 className="mt-auto cursor-pointer bg-[#F97316] text-white py-2.5 rounded-xl text-sm font-medium hover:bg-[#ea6a0f]"
//               >
//                 View Package
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }


// "use client";

// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";

// type PackageType = {
//   id: number;
//   slug: string;
//   packageName: string;
//   duration: string;
//   guests?: string;
//   startingPrice: number;
//   rating?: number;
//   reviews?: number;
//   heroImage: string;
// };

// export default function DyPackage() {
//   const router = useRouter();
//   const [packages, setPackages] = useState<PackageType[]>([]);
//   const [loading, setLoading] = useState(true);
// const data = await res.json();

// const pkgArray = Array.isArray(data)
//   ? data
//   : Array.isArray(data.packages)
//   ? data.packages
//   : [];

// setPackages(pkgArray);

// console.log("PACKAGES FROM API 👉", pkgArray);

//   /* ✅ SAME FUNCTION – TOUCH NAHI KIYA */
//   const goToPackageDetails = (item: PackageType) => {
//     router.push(
//       `/packageDetails/${item.slug}?title=${encodeURIComponent(
//         item.packageName
//       )}&price=${item.startingPrice}&rating=${item.rating ?? 4.5}&reviews=${
//         item.reviews ?? 120
//       }`
//     );
//   };

 
//   useEffect(() => {
//   const fetchPackages = async () => {
//     try {
//       const res = await fetch(
//         "http://localhost:5000/api/package/all",
//         { cache: "no-store" }
//       );

//       const data = await res.json();

//       const pkgArray = Array.isArray(data)
//         ? data
//         : Array.isArray(data.packages)
//         ? data.packages
//         : [];

//       console.log("PACKAGES FROM API 👉", pkgArray);
//       setPackages(pkgArray);
//     } catch (err) {
//       console.error("Package fetch error:", err);
//       setPackages([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchPackages();
// }, []);


//   if (loading) {
//     return (
//       <p className="text-center py-16 text-gray-500">
//         Loading packages...
//       </p>
//     );
//   }

//   return (
//     <section className="relative w-full bg-[#ECF8FF] py-12">
//       {/* 🔹 TOP RIGHT ICON */}
//       <button
//         onClick={() => router.push("/filter/Packages")}
//         className="
//           absolute top-2 right-6 md:-mt-2 lg:-mt-2
//           w-9 h-9
//           md:w-11 md:h-11
//           lg:w-14 lg:h-14
//           rounded-full
//           border border-blue-500
//           flex items-center justify-center
//           text-blue-500
//           hover:bg-blue-500 hover:text-white
//           transition cursor-pointer
//           z-10
//         "
//         aria-label="Open Packages"
//       >
//         →
//       </button>

//       <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {packages.map(pkg => (
//           <div
//             key={pkg.id}
//             className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col transition hover:shadow-md"
//           >
//             {/* IMAGE */}
//             <div className="relative h-[200px]">
//               {pkg.heroImage && (
//                 <Image
//                   src={`http://localhost:5000${pkg.heroImage}`}
//                   alt={pkg.packageName}
//                   fill
//                   unoptimized
//                   className="object-cover"
//                 />
//               )}

//               {/* TOP RATED BADGE */}
//               <span className="absolute top-3 left-3 bg-white text-orange-500 text-xs font-semibold px-3 py-1 rounded-full">
//                 Top Rated
//               </span>

//               {/* RATING */}
//               <div className="absolute bottom-3 right-3 bg-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 shadow">
//                 ⭐ {pkg.rating ?? 4.5}
//                 <span className="text-gray-500 text-xs">
//                   ({pkg.reviews ?? 120})
//                 </span>
//               </div>
//             </div>

//             {/* CONTENT */}
//             <div className="p-4 flex flex-col flex-1 space-y-2">
//               <h3 className="text-base font-semibold leading-snug min-h-[42px]">
//                 {pkg.packageName}
//               </h3>

//               <div className="flex items-center text-xs text-gray-600 gap-4">
//                 <span>⏱ {pkg.duration}</span>
//                 {pkg.guests && <span>👥 {pkg.guests}</span>}
//               </div>

//               <div>
//                 <p className="text-xs text-gray-500">
//                   Starting from
//                 </p>
//                 <p className="text-lg font-bold">
//                   ₹{pkg.startingPrice}
//                 </p>
//               </div>

//               {/* BUTTON */}
//               <button
//                 onClick={() => goToPackageDetails(pkg)}
//                 className="mt-auto cursor-pointer bg-[#F97316] text-white py-2.5 rounded-xl text-sm font-medium hover:bg-[#ea6a0f]"
//               >
//                 View Package
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }


// "use client";

// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";

// type PackageType = {
//   id: number;
//   slug: string;
//   packageName: string;
//   duration: string;
//   guestCount?: string;
//   startingPrice: number;
//   rating?: number;
//   reviews?: number;
//   heroImage: string;
// };

// export default function DyPackage() {
//   const router = useRouter();
//   const [packages, setPackages] = useState<PackageType[]>([]);
//   const [loading, setLoading] = useState(true);

//   /* 🔹 PACKAGE DETAILS PAGE */
//   const goToPackageDetails = (item: PackageType) => {
//     router.push(`/packageDetails/${item.slug}`);
//   };

//   /* 🔹 FETCH API (ASYNC FUNCTION KE ANDAR) */
//   useEffect(() => {
//     const fetchPackages = async () => {
//       try {
//         const res = await fetch(
//           "http://localhost:5000/api/package/all",
//           { cache: "no-store" }
//         );

//         const data = await res.json();

//         // ✅ SAFETY CHECK
//         const pkgArray = Array.isArray(data)
//           ? data
//           : Array.isArray(data?.packages)
//           ? data.packages
//           : [];

//         console.log("PACKAGES FROM API 👉", pkgArray);
//         setPackages(pkgArray);
//       } catch (err) {
//         console.error("Package fetch error:", err);
//         setPackages([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPackages();
//   }, []);

//   if (loading) {
//     return (
//       <p className="text-center py-16 text-gray-500">
//         Loading packages...
//       </p>
//     );
//   }

//   if (packages.length === 0) {
//     return (
//       <p className="text-center py-16 text-red-500">
//         No packages found
//       </p>
//     );
//   }

//   return (
//     <section className="w-full bg-[#ECF8FF] py-12">

            
//      {/* 🔹 TOP RIGHT ICON */}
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
//    hover:bg-blue-500 hover:text-white
//     transition cursor-pointer
//     z-10
//    "
//   aria-label="Open Packages"
//  >
//   →
//  </button>













//       <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {packages.map((pkg) => (
//           <div
//             key={pkg.id}
//             className="bg-white rounded-2xl shadow overflow-hidden"
//           >
//             {/* IMAGE */}
//             <div className="relative h-[200px]">
//               <Image
//                 src={`http://localhost:5000${pkg.heroImage}`}
//                 alt={pkg.packageName}
//                 fill
//                 unoptimized
//                 className="object-cover"
//               />
//             </div>
//             //               {/* TOP RATED BADGE */}
//              <span className="absolute top-3 left-3 bg-white text-orange-500 text-xs font-semibold px-3 py-1 rounded-full">
//                Top Rated
//               </span>

//               {/* RATING */}
//               <div className="absolute bottom-3 right-3 bg-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 shadow">
//                 ⭐ {pkg.rating ?? 4.5}
//                <span className="text-gray-500 text-xs">
//                  ({pkg.reviews ?? 120})
//                 </span>
//               </div>
//              </div>



















            

//             {/* CONTENT */}
//             <div className="p-4 space-y-2">
//               <h3 className="font-semibold">
//                 {pkg.packageName}
//               </h3>

//               {/* <p className="text-sm text-gray-500">
//                 {pkg.duration}
//               </p> */}
//                <div className="flex items-center text-xs text-gray-600 gap-4">
//               <span>⏱ {pkg.duration}</span>
//                {pkg.guestCount && <span>👥 {pkg.guestCount}</span>}
//              </div>

//               <p className="font-bold text-orange-600">
//                 ₹{pkg.startingPrice}
//               </p>

//               <button
//                 onClick={() => goToPackageDetails(pkg)}
//                 className="w-full mt-3 bg-orange-500 text-white py-2 rounded-lg"
//               >
//                 View Package
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }


"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type PackageType = {
  id: number;
  slug: string;
  packageName: string;
  duration: string;
  guestCount?: string;
  startingPrice: number;
  rating?: number;
  reviews?: number;
  heroImage: string;
};

export default function DyPackage() {
  const router = useRouter();
  const [packages, setPackages] = useState<PackageType[]>([]);
  const [loading, setLoading] = useState(true);

  /* 🔹 PACKAGE DETAILS PAGE */
  const goToPackageDetails = (item: PackageType) => {
    router.push(`/packageDetails/${item.id}`);
    // console.log(item);
  };

  /* 🔹 FETCH API */
  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/package/all",
          { cache: "no-store" }
        );

        const data = await res.json();

        const pkgArray = Array.isArray(data)
          ? data
          : Array.isArray(data?.packages)
          ? data.packages
          : [];

        console.log("PACKAGES FROM API 👉", pkgArray);
        setPackages(pkgArray);
      } catch (err) {
        console.error("Package fetch error:", err);
        setPackages([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  if (loading) {
    return (
      <p className="text-center py-16 text-gray-500">
        Loading packages...
      </p>
    );
  }

  if (packages.length === 0) {
    return (
      <p className="text-center py-16 text-red-500">
        No packages found
      </p>
    );
  }

  return (
    <section className="relative w-full bg-[#ECF8FF] py-12">
      {/* 🔹 TOP RIGHT ICON */}
      <button
        onClick={() => router.push("/filter/Packages")}
        className="
          absolute top-2 right-6
          w-9 h-9 md:w-11 md:h-11 lg:w-14 lg:h-14
          rounded-full border border-blue-500
          flex items-center justify-center
          text-blue-500 hover:bg-blue-500 hover:text-white
          transition z-10
        "
        aria-label="Open Packages"
      >
        →
      </button>

      <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className="bg-white rounded-2xl shadow overflow-hidden"
          >
            {/* IMAGE */}
            <div className="relative h-[200px]">
              <Image
                src={`http://localhost:5000${pkg.heroImage}`}
                alt={pkg.packageName}
                fill
                unoptimized
                className="object-cover"
              />

              {/* TOP RATED */}
              <span className="absolute top-3 left-3 bg-white text-orange-500 text-xs font-semibold px-3 py-1 rounded-full">
                Top Rated
              </span>

              {/* RATING */}
              <div className="absolute bottom-3 right-3 bg-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 shadow">
                ⭐ {pkg.rating ?? 4.5}
                <span className="text-gray-500 text-xs">
                  ({pkg.reviews ?? 120})
                </span>
              </div>
            </div>

            {/* CONTENT */}
            <div className="p-4 space-y-2">
              <h3 className="font-semibold">
                {pkg.packageName}
              </h3>

              <div className="flex items-center text-xs text-gray-600 gap-4">
                <span>⏱ {pkg.duration}</span>
                {pkg.guestCount && <span>👥 {pkg.guestCount}</span>}
              </div>

              <p className="font-bold text-orange-600">
                ₹{pkg.startingPrice}
              </p>

              <button
                onClick={() => goToPackageDetails(pkg)}
                className="w-full mt-3 bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600"
              >
                View Package
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
