import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Subtle vertical parallax for imagery — keeps motion minimal and editorial.
 */
export default function ParallaxMedia({
  children,
  className = "",
  strength = 12,
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${strength}px`, `${strength}px`],
  );

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        style={{ y }}
        className="relative w-full h-[calc(100%+32px)] -my-4 will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
