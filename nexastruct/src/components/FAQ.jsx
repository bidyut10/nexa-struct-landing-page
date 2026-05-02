import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQS } from "../data/constants";
import Reveal from "./motion/Reveal";

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="faq"
      className="bg-[#f4f2eb] border-b border-[#141311]/15"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="px-6 md:px-12 lg:px-20 pt-20 md:pt-28 pb-20 md:pb-28">
        <Reveal className="mb-12 md:mb-14 max-w-3xl">
          <div className="flex items-center gap-4 mb-6">
            <span className="w-10 h-px bg-[#b5965a]" />
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#b5965a] font-medium">
              FAQ
            </p>
          </div>
          <h2
            className="text-[#1a1a18] leading-[1.05] tracking-[-0.02em] font-normal"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(34px, 4.8vw, 56px)",
            }}
          >
            Straight answers for developers, institutions, and builder-led teams.
          </h2>
        </Reveal>

        <div className="flex flex-col border-t border-[#141311]/15">
          {FAQS.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: Math.min(i * 0.04, 0.24) }}
              className={`border-b transition-colors duration-300 ${open === i ? "border-[#b5965a]/50 bg-[#f7f5f0]/50" : "border-[#e0ddd6]"}`}
            >
              <button
                type="button"
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full flex items-start justify-between gap-4 sm:gap-8 py-6 md:py-7 text-left cursor-pointer bg-transparent border-0"
              >
                <span
                  className="text-[17px] sm:text-[20px] md:text-[24px] leading-[1.28] tracking-[-0.01em] text-[#1a1a18] pr-2"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {f.q}
                </span>
                <span
                  className={`mt-0.5 shrink-0 w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 ${open === i ? "border-[#1a1a18] bg-[#1a1a18] text-[#f7f5f0]" : "border-[#d0cdc6] text-[#8a8880]"}`}
                >
                  <ChevronDown
                    size={15}
                    className={`${open === i ? "rotate-180" : ""} transition-transform duration-300`}
                  />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="text-[13px] md:text-[14px] leading-[1.82] text-[#6b675f] max-w-3xl pb-7 pr-4">
                      {f.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
