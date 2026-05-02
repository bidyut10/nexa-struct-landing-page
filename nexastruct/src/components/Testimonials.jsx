import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { TESTIMONIALS } from "../data/constants";
import Reveal from "./motion/Reveal";

const Badge = ({ light = false }) => (
  <div
    className={`inline-flex items-center gap-1.5 text-[9px] tracking-[0.18em] uppercase font-medium ${light ? "text-white/60" : "text-[#b5965a]"}`}
  >
    <span
      className={`w-[5px] h-[5px] rounded-full shrink-0 ${light ? "bg-white/60" : "bg-[#b5965a]"}`}
    />
    Verified client
  </div>
);

const Avatar = ({ initials, dark = false, gold = false }) => (
  <div
    className={`w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-medium shrink-0 ${
      dark
        ? "bg-[#b5965a]/15 border border-[#b5965a]/25 text-[#b5965a]"
        : gold
          ? "bg-white/15 border border-white/25 text-[#f7f5f0]"
          : "bg-[#1a1a18] text-[#f7f5f0]"
    }`}
  >
    {initials}
  </div>
);

export default function Testimonials() {
  const [t0, t1, t2, t3] = TESTIMONIALS;

  return (
    <section
      id="testimonials"
      className="bg-[#e8e5dc] border-b border-[#141311]/15"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="px-6 md:px-12 lg:px-20 pt-20 md:pt-28 pb-20 md:pb-28">
        <Reveal className="mb-12 md:mb-14 max-w-3xl">
          <div className="flex items-center gap-4 mb-6">
            <span className="w-10 h-px bg-[#b5965a]" />
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#b5965a] font-medium">
              Client voices
            </p>
          </div>
          <h2
            className="text-[#1a1a18] font-normal leading-[1.05] tracking-[-0.02em]"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(34px, 5vw, 56px)",
            }}
          >
            Proof from owners who measure delivery in weeks saved—not slides
            decked.
          </h2>
        </Reveal>

        {/* Mobile / tablet: vertical stack · lg+: asymmetric bento */}
        <div className="flex flex-col gap-2 lg:grid lg:grid-cols-12 lg:grid-rows-[minmax(280px,auto)_minmax(260px,auto)] lg:gap-2">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6 }}
            className="bg-[#1a1a18] p-8 md:p-10 flex flex-col justify-between min-h-[320px] lg:min-h-0 lg:col-span-4 lg:row-span-2 lg:rounded-none border border-[#141311]/10"
          >
            <div>
              <Badge light />
              <p
                className="text-[#f7f5f0] font-normal leading-[1.35] tracking-[-0.015em] mt-6"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(22px, 2.6vw, 28px)",
                }}
              >
                “{t0.quote}”
              </p>
            </div>
            <div className="flex items-center gap-3 border-t border-white/10 pt-6 mt-8">
              <Avatar initials={t0.initials} dark />
              <div>
                <p className="text-[13px] font-medium text-[#f7f5f0] tracking-[-0.01em]">
                  {t0.name}
                </p>
                <p className="text-[9px] tracking-[0.16em] uppercase text-white/35 mt-0.5">
                  {t0.role}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.06 }}
            className="bg-[#f4f2eb] border border-[#141311]/10 p-8 md:p-10 flex flex-col justify-between min-h-[260px] lg:min-h-0 lg:col-span-8 lg:row-start-1"
          >
            <div>
              <Badge />
              <p
                className="text-[#1a1a18] font-normal leading-[1.36] tracking-[-0.015em] mt-5"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(20px, 2.4vw, 26px)",
                }}
              >
                “{t1.quote}”
              </p>
            </div>
            <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[#d7d3ca] pt-5 mt-6">
              <div className="flex items-center gap-2.5">
                <Avatar initials={t1.initials} />
                <div>
                  <p className="text-[13px] font-medium text-[#1a1a18]">
                    {t1.name}
                  </p>
                  <p className="text-[9px] tracking-[0.16em] uppercase text-[#8a8880] mt-0.5">
                    {t1.role}
                  </p>
                </div>
              </div>
              <span
                className="text-[#d7d3ca] font-normal leading-none tracking-[-0.02em] hidden sm:block"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(36px, 5vw, 48px)",
                }}
              >
                02
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-[#b5965a] p-7 md:p-8 flex flex-col justify-between min-h-[220px] lg:min-h-0 lg:col-span-3 lg:col-start-5 lg:row-start-2 border border-[#b5965a]/30"
          >
            <div>
              <Badge light />
              <p
                className="text-[#f7f5f0] font-normal leading-[1.32] tracking-[-0.012em] mt-4"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(18px, 2vw, 22px)",
                }}
              >
                “{t2.quote}”
              </p>
            </div>
            <div className="flex items-center gap-2.5 mt-6">
              <Avatar initials={t2.initials} gold />
              <div>
                <p className="text-[12px] font-medium text-[#f7f5f0]">
                  {t2.name}
                </p>
                <p className="text-[9px] tracking-[0.14em] uppercase text-white/55 mt-0.5">
                  {t2.role}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="bg-[#f4f2eb] border border-[#141311]/10 p-7 md:p-8 flex flex-col justify-between min-h-[240px] lg:min-h-0 lg:col-span-5 lg:col-start-8 lg:row-start-2"
          >
            <div className="flex items-start justify-between gap-4">
              <p
                className="text-[#1a1a18] font-normal leading-[1.32] tracking-[-0.012em] flex-1 min-w-0"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(18px, 2vw, 22px)",
                }}
              >
                “{t3.quote}”
              </p>
              <div className="w-9 h-9 rounded-full bg-[#b5965a]/10 border border-[#b5965a]/20 flex items-center justify-center shrink-0">
                <CheckCircle
                  size={14}
                  strokeWidth={1.5}
                  className="text-[#b5965a]"
                />
              </div>
            </div>
            <div className="flex items-center gap-2.5 border-t border-[#d7d3ca] pt-5 mt-6">
              <Avatar initials={t3.initials} />
              <div>
                <p className="text-[12px] font-medium text-[#1a1a18]">
                  {t3.name}
                </p>
                <p className="text-[9px] tracking-[0.14em] uppercase text-[#8a8880] mt-0.5">
                  {t3.role}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
