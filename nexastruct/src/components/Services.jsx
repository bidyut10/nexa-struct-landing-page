import { useState } from "react";
import { motion } from "framer-motion";
import { SERVICES } from "../data/constants";
import { scrollToSection } from "../utils/scroll";
import Reveal from "./motion/Reveal";

export default function Services() {
  const [mobileOpen, setMobileOpen] = useState(null);

  const toggleRow = (i) => {
    if (typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches) {
      return;
    }
    setMobileOpen((v) => (v === i ? null : i));
  };

  return (
    <section
      id="expertise"
      className="bg-[#f4f2eb] border-b border-[#141311]/15 scroll-mt-0"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="px-6 md:px-12 lg:px-20 pt-20 md:pt-28 pb-16 md:pb-24">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 xl:gap-16 items-end mb-16 md:mb-20">
          <Reveal className="xl:col-span-6">
            <div className="flex items-center gap-4 mb-8">
              <span className="w-10 h-px bg-[#b5965a]" />
              <span className="text-[10px] tracking-[0.22em] uppercase text-[#b5965a] font-medium">
                Disciplines
              </span>
            </div>
            <h2
              className="text-[#1a1a18] font-normal leading-[1.02] tracking-[-0.02em]"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(40px, 5vw, 64px)",
              }}
            >
              Three practices.
              <br />
              One coordinated standard.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="xl:col-span-5 xl:col-start-8">
            <p className="text-[15px] text-[#6b675f] leading-[1.85] font-light border-l border-[#b5965a]/40 pl-6 md:pl-8">
              NexaStruct delivers architecture, structural engineering, and MEP
              as a single technical thread—so intent survives peer review,
              procurement, and the first day in the field.
            </p>
          </Reveal>
        </div>

        <div className="border-t border-[#141311]/15">
          {SERVICES.map((s, i) => {
            const open = mobileOpen === i;
            return (
              <motion.article
                key={s.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className={`group relative border-b border-[#e0ddd6] transition-colors duration-300 ${open ? "bg-[#f0ece3]" : "hover:bg-[#f0ece3]/80"}`}
              >
                <button
                  type="button"
                  className="w-full text-left md:cursor-default bg-transparent border-0 p-0"
                  onClick={() => toggleRow(i)}
                  aria-expanded={open}
                >
                  <div className="grid grid-cols-[auto_1fr_auto] md:grid-cols-[56px_1fr_auto] gap-3 md:gap-6 items-start md:items-center py-8 md:py-10 px-1">
                    <span className="text-[10px] tracking-[0.14em] text-[#b5965a]/80 pt-1 md:pt-0 font-medium">
                      {s.num}
                    </span>
                    <div className="min-w-0">
                      <span
                        className="font-normal text-[#1a1a18] leading-[1.08] tracking-[-0.02em] block"
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontSize: "clamp(26px, 3.2vw, 44px)",
                        }}
                      >
                        {s.title}
                      </span>
                      <span className="text-[10px] tracking-[0.18em] uppercase text-[#b5965a] font-medium mt-2 block">
                        {s.tag}
                      </span>
                      <p
                        className={`text-[13px] md:text-[14px] text-[#6b675f] leading-[1.75] max-w-2xl overflow-hidden transition-all duration-400 md:max-h-0 md:opacity-0 md:mt-0 md:group-hover:max-h-44 md:group-hover:opacity-100 md:group-hover:mt-4 ${
                          open
                            ? "max-h-52 opacity-100 mt-4 md:max-h-0 md:opacity-0 md:mt-0 md:group-hover:max-h-44 md:group-hover:opacity-100 md:group-hover:mt-4"
                            : "max-h-0 opacity-0 mt-0"
                        }`}
                      >
                        {s.desc}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 md:gap-5 shrink-0 pt-1 md:pt-0">
                      <div className="w-14 h-14 md:w-0 md:h-[72px] md:opacity-0 md:overflow-hidden rounded-[4px] border border-[#141311]/10 shrink-0 md:group-hover:w-[108px] md:group-hover:opacity-100 transition-[width,opacity] duration-500 ease-out">
                        <img
                          src={s.img}
                          alt=""
                          className="w-[108px] h-full max-h-[72px] object-cover"
                        />
                      </div>
                      <div className="w-10 h-10 md:w-11 md:h-11 rounded-full border-[1.5px] border-[#d0cdc6] flex items-center justify-center text-[#1a1a18] group-hover:border-[#1a1a18] group-hover:bg-[#1a1a18] group-hover:text-[#f7f5f0] group-hover:-rotate-45 transition-all duration-300">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                        >
                          <path
                            d="M2 7h10M8 3l4 4-4 4"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pt-10 md:pt-12">
          <p className="text-[10px] tracking-[0.18em] uppercase text-[#8a8880]">
            Capability statements available under NDA
          </p>
          <button
            type="button"
            onClick={() => scrollToSection("#contact")}
            className="inline-flex items-center justify-center gap-2.5 border-[1.5px] border-[#1a1a18] text-[#1a1a18] text-[11px] tracking-[0.14em] uppercase px-8 py-4 whitespace-nowrap hover:bg-[#1a1a18] hover:text-[#f7f5f0] hover:gap-4 transition-all duration-300 font-medium w-full md:w-fit  bg-transparent cursor-pointer"
          >
            <span>Commission a study</span>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path
                d="M2 6.5h9M7.5 3l3.5 3.5L7.5 10"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
