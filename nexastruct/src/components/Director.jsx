import { motion } from "framer-motion";
import { Award, Globe } from "lucide-react";
import Reveal from "./motion/Reveal";

export default function Director() {
  return (
    <section
      id="director"
      className="bg-[#f4f2eb] border-b border-[#141311]/15"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="px-6 md:px-12 lg:px-20 pt-20 md:pt-28 pb-20 md:pb-28">
        <Reveal className="mb-8 md:mb-10">
          <div className="flex items-center gap-4 mb-5">
            <span className="w-10 h-px bg-[#b5965a]" />
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#b5965a] font-medium">
              Leadership
            </p>
          </div>
          <p className="text-[14px] md:text-[15px] text-[#6b675f] leading-[1.85] max-w-2xl font-light">
            Principle-led delivery—decisions stay with the people who sign the
            drawings.
          </p>
        </Reveal>

        <div className="flex flex-col gap-3 md:gap-4">
          {/* Single band: small portrait + quote — aligned tops, no wide empty gutter */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="bg-[#edeae3] border border-[#141311]/10 p-6 sm:p-8 md:p-10 flex flex-col sm:flex-row gap-6 sm:gap-8 md:gap-10 items-start"
          >
            <div className="shrink-0 flex justify-center sm:justify-start w-full sm:w-auto pt-0.5">
              <div className="relative h-[100px] w-[88px] overflow-hidden border border-[#141311]/12 bg-[#1a1814] shadow-sm sm:h-[100px] sm:w-[96px] md:h-[130px] md:w-[104px]">
                <img
                  src="https://nexastruct.org/assets/images/testimonials/img-1.jpg"
                  alt="Jordan Ellis"
                  width={10}
                  height={10}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0806]/85 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 px-2.5 pb-2.5 pt-6">
                  <p
                    className="text-[#f7f5f0] font-normal leading-tight tracking-[-0.02em]"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "13px",
                    }}
                  >
                    Jordan Ellis
                  </p>
                  <p className="text-[6px] tracking-[0.12em] uppercase text-white/50 font-medium mt-0.5">
                    Director
                  </p>
                </div>
              </div>
            </div>

            <div className="flex min-h-0 min-w-0 flex-1 flex-col justify-between gap-8">
              <p
                className="text-[#1a1a18] font-normal leading-[1.18] tracking-[-0.02em]"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(22px, 2.8vw, 34px)",
                }}
              >
                “NexaStruct brought our architectural, structural, and MEP
                scopes into one coordinated model. Issues were caught in
                design—not on site. The team was professional and easy to work
                with.”
              </p>
              <div className="flex flex-col gap-4 border-t border-[#d7d3ca] pt-5 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
                <div>
                  <p className="text-[14px] font-medium text-[#1a1a18] tracking-[-0.01em]">
                    Jordan Ellis
                  </p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-[#8a8880]">
                    Managing Director · NexaStruct
                  </p>
                </div>
                <div className="flex gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#b5965a]/25 bg-[#b5965a]/10">
                    <Award
                      size={15}
                      strokeWidth={1.5}
                      className="text-[#b5965a]"
                    />
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#b5965a]/25 bg-[#b5965a]/10">
                    <Globe
                      size={15}
                      strokeWidth={1.5}
                      className="text-[#b5965a]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.article>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="border border-[#141311]/10 bg-[#141311] p-6 text-[#f4f2eb] sm:p-8 flex min-h-[180px] sm:min-h-[200px] flex-col justify-center"
            >
              <p className="mb-3 text-[9px] font-medium uppercase tracking-[0.22em] text-[#b5965a]">
                Stewardship
              </p>
              <p className="text-[13px] font-light leading-[1.75] text-white/80 md:text-[14px]">
                Licensed PE-led reviews on structural packages; architectural QA
                on enclosure and life-safety narratives; MEP principals engaged
                through commissioning milestones.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative min-h-[180px] overflow-hidden border border-[#141311]/10 sm:min-h-[200px]"
            >
              <img
                src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjU1fHxidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D"
                alt="Engineering site coordination"
                className="absolute inset-0 w-full object-cover grayscale-[25%] transition-all duration-700 hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0806]/78 to-transparent" />
              <p className="absolute bottom-5 left-5 right-5 text-[10px] uppercase tracking-[0.16em] text-white/75">
                Field-to-studio feedback loop
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
