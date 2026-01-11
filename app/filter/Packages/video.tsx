// "use client";

// import { useRef, useState } from "react";
// import { Volume2, VolumeX, Play } from "lucide-react";
// import { motion } from "framer-motion";

// export default function VideoHero() {
//   const videoRef = useRef<HTMLVideoElement>(null);
//   const [playing, setPlaying] = useState(false);
//   const [muted, setMuted] = useState(true);

//   // ▶️ Play / Pause
//   const togglePlay = () => {
//     if (!videoRef.current) return;

//     if (playing) {
//       videoRef.current.pause();
//     } else {
//       videoRef.current.play();
//     }
//     setPlaying(!playing);
//   };

//   // 🔊 Mute / Unmute
//   const toggleMute = (e: React.MouseEvent) => {
//     e.stopPropagation();
//     if (!videoRef.current) return;

//     videoRef.current.muted = !muted;
//     setMuted(!muted);
//   };

//   return (
//     <section className="w-full bg-transparent py-12">
//      <div className="max-w-[1000px] lg:ml-115 mx-auto px-4 overflow-hidden">
        
//         {/* VIDEO WRAPPER */}
//         <motion.div
//           initial={{ opacity: 0, scale: 1.04 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.9, ease: "easeOut" }}
//           viewport={{ once: true }}
//           onClick={togglePlay}
//           className="
//             relative
//             w-full
//             h-[220px]
//             sm:h-[320px]
//             lg:h-[620px]
//             rounded-[20px]
//             overflow-hidden
//             cursor-pointer
//           "
//         >
//           {/* Video */}
//           <video
//             ref={videoRef}
//             src="/video/video.mp4"
//             muted={muted}
//             loop
//             playsInline
//             className="w-full h-full object-cover"
//           />

//           {/* ▶️ Play Icon */}
//           {!playing && (
//             <motion.div
//               initial={{ opacity: 0, scale: 0.8 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ duration: 0.3, ease: "easeOut" }}
//               className="absolute inset-0 flex items-center justify-center"
//             >
//               <div className="w-14 h-14 rounded-full bg-white/80 flex items-center justify-center">
//                 <Play className="text-black ml-1" size={28} />
//               </div>
//             </motion.div>
//           )}

//           {/* 🔊 Mute Button */}
//           <motion.button
//             onClick={toggleMute}
//             whileHover={{ scale: 1.1 }}
//             whileTap={{ scale: 0.95 }}
//             transition={{ duration: 0.2 }}
//             className="
//               absolute
//               bottom-4
//               right-4
//               w-10
//               h-10
//               rounded-full
//               bg-black/60
//               flex
//               items-center
//               justify-center
//               text-white
//               hover:bg-black/80
//             "
//           >
//             {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
//           </motion.button>

//         </motion.div>

//       </div>
//     </section>
//   );
// }




"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function VideoHero() {
  return (
    <section className="w-full bg-transparent py-12">
      <div className="max-w-[1000px] lg:ml-115 mx-auto px-4 overflow-hidden">
        
        {/* IMAGE WRAPPER (SAME AS VIDEO WRAPPER) */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="
            relative
            w-full
            h-[220px]
            sm:h-[320px]
            lg:h-[620px]
            rounded-[20px]
            overflow-hidden
          "
        >
          {/* IMAGE */}
          <Image
            src="/video/video-img.png"  // 👈 yahan apni image ka path do
            alt="Hero Image"
            fill
            priority
            className="object-cover"
          />
        </motion.div>

      </div>
    </section>
  );
}
