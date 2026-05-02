import { motion } from "framer-motion";
import comp1 from "../assets/comp1.png";
import comp2 from "../assets/comp2.png";
import comp3 from "../assets/comp3.png";
import comp4 from "../assets/comp4.png";
import Reveal from "./motion/Reveal";

const BRANDS = [
  { src: comp1, alt: "Development partner" },
  { src: comp2, alt: "Industrial client" },
  { src: comp3, alt: "Institutional partner" },
  { src: comp4, alt: "Commercial client" },
];

export default function Customers() {
  return (
    <section
      id="partners"
      className="bg-[#f4f2eb] border-b border-[#141311]/15 overflow-hidden"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="px-6 md:px-12 lg:px-20 py-16 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 lg:items-end mb-12 md:mb-14">
          <Reveal className="lg:col-span-5">
            <div className="flex items-center gap-4 mb-6">
              <span className="w-10 h-px bg-[#b5965a]" />
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#b5965a] font-medium">
                Collaborators
              </p>
            </div>
            <h2
              className="text-[#1a1a18] font-normal leading-[1.06] tracking-[-0.02em]"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(30px, 3.8vw, 44px)",
              }}
            >
              Trusted by teams who build at national scale.
            </h2>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-6 lg:col-start-7">
            <p className="text-[14px] md:text-[15px] text-[#6b675f] leading-[1.85] font-light pl-6 border-l border-[#b5965a]/35 lg:pl-0 lg:border-l-0 lg:pt-8 lg:border-t lg:border-[#141311]/15 lg:text-right lg:max-w-md lg:ml-auto">
              Repeat engagement across commercial, industrial, and institutional
              programs—where one coordinated model drives every bid package.
            </p>
          </Reveal>
        </div>

        {/* Logo strip — aligned grid; tiles echo hero stat-bar discipline */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
          {BRANDS.map((brand, i) => (
            <motion.div
              key={brand.alt}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.55,
                delay: i * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex items-center justify-center min-h-[100px] md:min-h-[112px] px-6 py-8 bg-[#e8e5dc]/80 border border-[#141311]/12 hover:border-[#141311]/25 hover:bg-[#e8e5dc] transition-colors duration-300"
            >
              <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#b5965a]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <img
                src={brand.src}
                alt={brand.alt}
                className="max-h-9 md:max-h-11 w-auto max-w-[140px] object-contain opacity-[0.72] group-hover:opacity-100 transition-opacity duration-300 contrast-[1.02]"
              />
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-[9px] tracking-[0.18em] uppercase text-[#8a8880] mt-10 md:mt-12"
        >
          Representative relationships · categories shown for context
        </motion.p>
      </div>
    </section>
  );
}
