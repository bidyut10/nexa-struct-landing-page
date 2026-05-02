import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { PROJECTS } from "../data/constants";
import { scrollToSection } from "../utils/scroll";
import Reveal from "./motion/Reveal";
import ParallaxMedia from "./motion/ParallaxMedia";

const TAGS = ["All", "Commercial", "Industrial", "Institutional", "Healthcare"];

const CardTag = ({ children }) => (
  <div className="flex items-center gap-2 mb-2">
    <span className="w-4 h-px bg-[#b5965a]/70 shrink-0" />
    <span className="text-[9px] tracking-[0.22em] uppercase text-white/60 font-medium">
      {children}
    </span>
  </div>
);

function FocusedCard({ project, onBack }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.45 }}
      className="relative"
    >
      <button
        type="button"
        onClick={onBack}
        className="mb-4 inline-flex items-center gap-2 text-[10px] tracking-[0.16em] uppercase text-[#6b675f] hover:text-[#1a1a18] transition-colors cursor-pointer bg-transparent border-0 px-0"
      >
        <ArrowLeft size={14} strokeWidth={1.5} />
        All projects
      </button>
      <div className="group relative overflow-hidden min-h-[420px] md:min-h-[520px] lg:min-h-[600px] border border-[#141311]/10">
        <ParallaxMedia className="absolute inset-0 h-full" strength={10}>
          <img
            src={project.img}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2.2s] group-hover:scale-[1.03]"
          />
        </ParallaxMedia>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0806]/92 via-[#0a0806]/55 to-[#0a0806]/25 md:to-transparent pointer-events-none" />

        <div className="absolute top-0 left-0 bottom-0 flex flex-col justify-end w-full md:w-3/5 p-8 md:p-12 lg:p-14 z-10">
          <CardTag>{project.tag}</CardTag>
          <h3
            className="text-[#f7f5f0] font-normal leading-[1.06] tracking-tight mb-4"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(34px, 4vw, 52px)",
            }}
          >
            {project.title}
          </h3>
          <p className="text-[14px] text-white/58 leading-[1.75] max-w-md mb-8">
            {project.desc}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-[10px] tracking-[0.14em] uppercase text-white/38">
              {project.year}
            </span>
            <button
              type="button"
              onClick={() => scrollToSection("#contact")}
              className="inline-flex items-center gap-2.5 bg-white/10 border border-white/20 backdrop-blur-sm text-[#f7f5f0] text-[10px] tracking-[0.14em] uppercase px-5 py-2.5 hover:bg-white/18 hover:gap-4 transition-all duration-300 font-medium cursor-pointer rounded-none"
            >
              Contact us
              <ArrowRight size={12} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectTile({ project, onSelect, tall }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className={`group relative overflow-hidden text-left bg-[#141311] w-full ${tall ? "min-h-[420px] lg:min-h-0 lg:h-full" : "min-h-[280px] md:min-h-[320px]"}`}
    >
      <img
        src={project.img}
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2.2s] group-hover:scale-[1.06] opacity-95 group-hover:opacity-100"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0806]/92 via-[#0a0806]/28 to-transparent pointer-events-none" />
      <div className="absolute top-4 right-4 text-[9px] tracking-[0.14em] text-white/50 bg-black/35 backdrop-blur-sm px-2.5 py-1 border border-white/10">
        {project.year}
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7 z-10">
        <CardTag>{project.tag}</CardTag>
        <h3
          className="text-[#f7f5f0] font-normal leading-[1.1] tracking-[-0.018em] mb-2"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: tall ? "clamp(24px, 2.5vw, 30px)" : "clamp(20px, 2vw, 24px)",
          }}
        >
          {project.title}
        </h3>
        <p className="text-[12px] text-white/55 leading-[1.68] line-clamp-3 md:line-clamp-none">
          {project.desc}
        </p>
      </div>
    </button>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [focused, setFocused] = useState(null);

  const handleFilter = (tag) => {
    setFilter(tag);
    if (tag === "All") {
      setFocused(null);
      return;
    }
    const match = PROJECTS.find((p) => p.tag === tag);
    setFocused(match || null);
  };

  const handleCardClick = (p) => {
    setFocused(p);
    setFilter(p.tag);
  };

  const handleBack = () => {
    setFocused(null);
    setFilter("All");
  };

  return (
    <section
      id="projects"
      className="bg-[#f4f2eb] border-b border-[#141311]/15"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="px-6 md:px-12 lg:px-20 pt-20 md:pt-28 pb-20 md:pb-28">
        <Reveal className="mb-12 md:mb-14">
          <div className="flex items-center gap-4 mb-6">
            <span className="w-10 h-px bg-[#b5965a]" />
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#b5965a] font-medium">
              Selected works
            </p>
          </div>
          <h2
            className="text-[#1a1a18] font-normal leading-[1.02] tracking-[-0.02em] mb-6 md:mb-8 max-w-3xl"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(36px, 5vw, 58px)",
            }}
          >
            Structures engineered for decades—
            <span className="text-[#6b675f]"> not just the photo day.</span>
          </h2>
          <p className="text-[14px] md:text-[15px] text-[#6b675f] leading-[1.8] max-w-xl font-light mb-8">
            A cross-section of recent commissions spanning commercial,
            industrial, institutional, and clinical environments.
          </p>
          <div className="flex flex-wrap gap-2">
            {TAGS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => handleFilter(t)}
                className={`px-4 py-2.5 text-[10px] font-medium tracking-[0.14em] uppercase transition-all border rounded-none ${
                  filter === t
                    ? "bg-[#1a1a18] text-[#f7f5f0] border-[#1a1a18]"
                    : "bg-transparent text-[#7a7870] border-[#d6d2c9] hover:border-[#1a1a18] hover:text-[#1a1a18]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          {focused ? (
            <FocusedCard
              key="focused"
              project={focused}
              onBack={handleBack}
            />
          ) : (
            <motion.div
              key="bento"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-2 lg:grid-rows-[minmax(340px,auto)_minmax(260px,auto)]"
            >
              <div className="md:col-span-2 lg:col-span-4 lg:row-span-2 lg:min-h-[520px]">
                <ProjectTile
                  project={PROJECTS[0]}
                  onSelect={handleCardClick}
                  tall
                />
              </div>
              <div className="md:col-span-2 lg:col-span-8 lg:row-start-1 lg:row-end-2 min-h-[300px]">
                <ProjectTile
                  project={PROJECTS[1]}
                  onSelect={handleCardClick}
                  tall={false}
                />
              </div>
              <div className="md:col-span-1 lg:col-span-4 lg:row-start-2 lg:row-end-3">
                <ProjectTile
                  project={PROJECTS[2]}
                  onSelect={handleCardClick}
                  tall={false}
                />
              </div>
              <div className="md:col-span-1 lg:col-span-4 lg:row-start-2 lg:row-end-3">
                <ProjectTile
                  project={PROJECTS[3]}
                  onSelect={handleCardClick}
                  tall={false}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
