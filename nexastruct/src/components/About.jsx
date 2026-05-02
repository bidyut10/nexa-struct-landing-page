import { motion } from "framer-motion";
import { LayoutGrid, ShieldCheck, Wrench, Phone } from "lucide-react";
import { WHY_US, ABOUT_YOUTUBE_VIDEO_ID } from "../data/constants";
import Reveal from "./motion/Reveal";

const ICONS = [LayoutGrid, ShieldCheck, Wrench, Phone];

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.12 + i * 0.07, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function About() {
  return (
    <section
      id="firm"
      className="bg-[#e8e5dc] border-b border-[#141311]/15"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="px-6 md:px-12 lg:px-20 pt-20 md:pt-28 pb-20 md:pb-28">
        <div className="max-w-4xl mb-16 md:mb-20">
          <Reveal>
            <div className="flex items-center gap-4 mb-8">
              <span className="w-10 h-px bg-[#b5965a]" />
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#b5965a] font-medium">
                The firm
              </p>
            </div>
            <h2
              className="text-[#1a1a18] font-normal leading-[1.02] tracking-[-0.02em] mb-8"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(40px, 5.5vw, 68px)",
              }}
            >
              Precision-built teams
              <br />
              for complex builds.
            </h2>
            <p className="text-[15px] md:text-[16px] text-[#5f5d56] leading-[1.85] font-light max-w-2xl">
              We are a studio of architects and engineers who share one
              mandate: protect the owner’s schedule and budget by eliminating
              ambiguity before it reaches the site.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-3">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative border border-[#141311]/15 bg-[#141311] overflow-hidden flex flex-col"
          >
            <div className="relative aspect-video w-full shrink-0">
              <iframe
                title="NexaStruct — firm overview"
                src={`https://www.youtube.com/embed/${ABOUT_YOUTUBE_VIDEO_ID}?rel=0&modestbranding=1`}
                className="absolute inset-0 h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <div className="px-6 py-7 md:px-8 md:py-8 border-t border-white/10 bg-gradient-to-t from-[#141311] to-[#1a1814]">
              <p className="text-[10px] tracking-[0.18em] uppercase text-[#b5965a]/90 mb-2">
                Operating model
              </p>
              <p
                className="font-normal text-[#f7f5f0] leading-[1.2] tracking-[-0.02em] max-w-md"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(22px, 2.6vw, 30px)",
                }}
              >
                Shared models, shared accountability—no handoffs that dilute
                design intent.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 lg:gap-3">
            <div className="sm:col-span-2 grid grid-cols-3 gap-px bg-[#141311]/15 border border-[#141311]/15 p-6 md:p-8">
              {[
                ["12+", "Years in practice"],
                ["340", "Delivered engagements"],
                ["3", "Core disciplines"],
              ].map(([n, l]) => (
                <div key={l} className="text-center sm:text-left px-2">
                  <div
                    className="text-[#1a1a18] font-normal leading-none tracking-[-0.02em]"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "clamp(32px, 4vw, 44px)",
                    }}
                  >
                    {n}
                  </div>
                  <div className="text-[9px] tracking-[0.16em] uppercase text-[#b5965a] mt-2 font-medium">
                    {l}
                  </div>
                </div>
              ))}
            </div>

            {WHY_US.map((c, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <motion.div
                  key={c.num}
                  custom={i}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  whileHover={{ y: -3, transition: { duration: 0.25 } }}
                  className="group bg-[#f4f2eb] border border-[#141311]/10 p-7 md:p-8 flex flex-col justify-between min-h-[200px] hover:border-[#141311]/25 transition-colors duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[10px] tracking-[0.14em] text-[#b5965a] font-medium">
                      {c.num}
                    </span>
                    <div className="w-9 h-9 rounded-full bg-[#b5965a]/12 border border-[#b5965a]/25 flex items-center justify-center shrink-0">
                      <Icon
                        size={15}
                        strokeWidth={1.5}
                        className="text-[#b5965a]"
                      />
                    </div>
                  </div>
                  <div className="mt-8">
                    <h3
                      className="text-[#1a1a18] font-normal leading-[1.12] tracking-[-0.015em] mb-2"
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "22px",
                      }}
                    >
                      {c.title}
                    </h3>
                    <p className="text-[12.5px] text-[#6b675f] leading-[1.72]">
                      {c.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
