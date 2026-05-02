import React from "react";
import { motion } from "framer-motion";

export default function Loader() {
  // Array representing the max heights of our 4 architectural "pillars"
  const pillarHeights = [50, 100, 65, 85];

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
      }}
      className="fixed inset-0 z-[100] bg-[#f4f2eb] text-[#141311] flex flex-col items-center justify-center"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="flex flex-col items-center gap-8">
        {/* Architectural Pillars Animation */}
        <div className="flex items-end gap-[3px] h-16 w-20 border-b border-[#141311]/20 pb-[1px]">
          {pillarHeights.map((height, i) => (
            <motion.div
              key={i}
              initial={{ height: "0%" }}
              animate={{ height: ["0%", `${height}%`, "0%"] }}
              transition={{
                duration: 2,
                ease: "easeInOut",
                repeat: Infinity,
                delay: i * 0.15, // Stagger the animation so they rise in sequence
              }}
              // Make the second pillar the gold accent color to tie the branding together
              className={`w-full origin-bottom ${i === 1 ? "bg-[#b5965a]" : "bg-[#141311]"}`}
            />
          ))}
        </div>

        {/* Typography & Accent Line */}
        <div className="flex flex-col items-center gap-3">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#141311]"
          >
            NexaStruct
          </motion.p>

          {/* Subtle expanding/contracting baseline */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: 1.5,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "mirror",
            }}
            className="h-[1px] bg-[#b5965a] w-12 origin-center"
          />
        </div>
      </div>
    </motion.div>
  );
}
