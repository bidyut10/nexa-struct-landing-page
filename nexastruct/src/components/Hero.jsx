import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import logo from "../assets/nex.png";
import { scrollToSection } from "../utils/scroll";

const NAV = ["Expertise", "Projects", "Firm", "FAQ", "Contact"];

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const go = (hash) => {
    scrollToSection(hash, 0);
    setMenuOpen(false);
  };

  const handleNavClick = (e, hash) => {
    e.preventDefault();
    go(hash);
  };

  return (
    <section
      id="hero"
      className="w-full min-h-screen bg-[#f4f2eb] text-[#141311] flex flex-col overflow-hidden"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full h-20 md:h-24 px-6 md:px-12 flex items-center justify-between border-b border-[#141311]/15 bg-[#f4f2eb] relative z-50 shrink-0"
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => go("#hero")}
            className="bg-[#141311] flex items-center justify-center pl-2 pr-1 pb-2 pt-1 cursor-pointer border-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b5965a]"
            aria-label="NexaStruct — back to top"
          >
            <img src={logo} alt="" className="w-32" />
          </button>
        </div>

        <div className="hidden md:flex items-center gap-10">
          {NAV.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={(e) => handleNavClick(e, `#${link.toLowerCase()}`)}
              className="text-[11px] tracking-[0.15em] uppercase font-medium text-[#141311]/70 hover:text-[#b5965a] transition-colors"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => go("#contact")}
            className="hidden md:block text-[11px] tracking-[0.15em] uppercase font-bold border-b border-[#141311] pb-1 hover:text-[#b5965a] hover:border-[#b5965a] transition-colors cursor-pointer bg-transparent border-t-0 border-x-0"
          >
            Get a quote
          </button>
          <button
            type="button"
            className="md:hidden text-[#141311] p-1 -mr-1 cursor-pointer border-0 bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b5965a]"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? (
              <X size={24} strokeWidth={1.5} />
            ) : (
              <Menu size={24} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 md:hidden bg-[#f4f2eb] flex flex-col pt-24 px-6 border-t border-[#141311]/15"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            <nav className="flex flex-col gap-1">
              {NAV.map((link, i) => (
                <motion.a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.04, duration: 0.35 }}
                  onClick={(e) => handleNavClick(e, `#${link.toLowerCase()}`)}
                  className="text-[12px] tracking-[0.18em] uppercase font-medium text-[#141311]/80 py-4 border-b border-[#141311]/10 hover:text-[#b5965a] transition-colors"
                >
                  {link}
                </motion.a>
              ))}
            </nav>
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.35 }}
              onClick={() => go("#contact")}
              className="mt-10 w-full text-center text-[11px] tracking-[0.15em] uppercase font-bold border-[1.5px] border-[#1a1a18] text-[#1a1a18] py-4 hover:bg-[#1a1a18] hover:text-[#f7f5f0] transition-colors cursor-pointer bg-transparent"
            >
              Get a quote
            </motion.button>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.32 }}
              onClick={() => go("#contact")}
              className="mt-4 text-[11px] tracking-[0.14em] uppercase text-[#141311]/60 underline-offset-4 hover:text-[#b5965a] cursor-pointer bg-transparent border-0"
            >
              Contact us
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grow flex flex-col lg:flex-row w-full relative z-10">
        <div className="w-full lg:w-[45%] flex flex-col justify-center px-6 md:px-12 lg:px-20 py-16 lg:py-0 border-r border-[#141311]/15 relative">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="w-10 h-px bg-[#b5965a]"></span>
              <p className="text-[10px] tracking-tight text-[#b5965a] font-normal">
                Building Tomorrow, Today
              </p>
            </div>

            <h1
              className="font-normal leading-[0.95] tracking-[-0.03em] mb-8 text-[#141311]"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(56px, 5vw, 75px)",
              }}
            >
              Architecture. Engineering. Construction.
            </h1>

            <p className="text-[#6b675f] text-[16px] leading-[1.8] max-w-xl font-light mb-12">
              NexaStruct is a multidisciplinary construction and engineering
              firm specializing in architectural design, structural engineering,
              and MEP solutions. We help developers, businesses, and homeowners
              create modern, efficient, and construction-ready spaces with
              precision and reliability.
            </p>
            <div className="flex flex-col min-[1050px]:flex-row justify-start items-center gap-2">
              <button
                type="button"
                onClick={() => go("#contact")}
                className="inline-flex items-center gap-2.5 border-[1.5px] border-[#1a1a18] text-[#1a1a18] text-[11px] tracking-[0.14em] uppercase w-full min-[1050px]:w-fit px-8 py-5 cursor-pointer whitespace-nowrap hover:bg-[#1a1a18] hover:text-[#f7f5f0] hover:gap-4 transition-all duration-300 font-medium shrink-0 bg-transparent"
              >
                <span>Work with us</span>
              </button>
              <button
                type="button"
                onClick={() => go("#projects")}
                className="group flex items-center gap-6 bg-[#141311] border-[1.5px] border-[#1a1a18] text-[#f4f2eb] px-8 py-5 text-[11px] w-full min-[1050px]:w-fit tracking-[0.2em] uppercase font-bold hover:bg-[#b5965a] hover:border-[#b5965a] cursor-pointer transition-colors duration-400 rounded-none"
              >
                View Featured Work
                <ArrowRight
                  size={18}
                  strokeWidth={1.5}
                  className="group-hover:translate-x-2 transition-transform duration-400"
                />
              </button>
            </div>
          </motion.div>

          <div className="absolute bottom-0 right-0 w-16 h-16 border-t border-l border-[#141311]/15 opacity-50 hidden lg:block" />
        </div>

        <div className="w-full lg:w-[55%] h-[50vh] lg:h-auto flex flex-col sm:flex-row">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.4 }}
            className="w-full sm:w-[65%] h-full relative overflow-hidden group border-b sm:border-b-0 sm:border-r border-[#141311]/15"
          >
            <img
              src="https://images.unsplash.com/photo-1565008447742-97f6f38c985c?q=80&w=1600&auto=format&fit=crop"
              alt="Structural steel construction"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-[#f4f2eb]/10 mix-blend-overlay" />
          </motion.div>

          <div className="hidden sm:flex w-[35%] flex-col h-full bg-[#e8e5dc]">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex-1 relative overflow-hidden border-b border-[#141311]/15 group"
            >
              <img
                src="https://images.unsplash.com/photo-1582057811341-a22d524c6a4c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGFyY2hpdGVjdCUyMGlsbHVzdGFydGlvbnxlbnwwfHwwfHx8MA%3D%3D"
                alt="Modern facade"
                className="absolute inset-0 w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="flex-1 relative overflow-hidden group"
            >
              <img
                src="https://images.unsplash.com/photo-1582148432011-85c462550e5f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTcyfHxhcmNoaXRlY3QlMjBpbGx1c3RhcnRpb258ZW58MHx8MHx8fDA%3D"
                alt="High rise structure"
                className="absolute inset-0 w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
              />
            </motion.div>
          </div>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="w-full shrink-0 border-y border-[#141311]/15 bg-[#f4f2eb] relative z-20"
      >
        <div className="w-full px-6 md:px-12 lg:px-20 box-border grid grid-cols-2 md:grid-cols-4 gap-x-0">
          <div className="py-6 md:py-8 pr-4 md:pr-6 lg:pr-8 flex flex-col justify-center border-r border-b md:border-b-0 border-[#141311]/15 min-w-0">
            <p
              className="text-[#141311] text-4xl md:text-5xl leading-none mb-2"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              300+
            </p>
            <p className="text-[9px] tracking-[0.2em] uppercase text-[#6b675f] font-bold">
              Certified Engineers
            </p>
          </div>

          <div className="py-6 md:py-8 px-4 md:px-6 lg:px-8 flex flex-col justify-center border-r border-b md:border-b-0 border-[#141311]/15">
            <p
              className="text-[#141311] text-4xl md:text-5xl leading-none mb-2"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              150+
            </p>
            <p className="text-[9px] tracking-[0.2em] uppercase text-[#6b675f] font-bold">
              Happy Clients
            </p>
          </div>

          <div className="py-6 md:py-8 px-4 md:px-6 lg:px-8 flex flex-col justify-center border-r border-[#141311]/15">
            <p
              className="text-[#141311] text-4xl md:text-5xl leading-none mb-2"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              100+
            </p>
            <p className="text-[9px] tracking-[0.2em] uppercase text-[#6b675f] font-bold">
              Awards Won
            </p>
          </div>

          <div className="py-6 md:py-8 px-4 md:px-6 lg:px-8 flex flex-col justify-center min-w-0">
            <p
              className="text-[#141311] text-4xl md:text-5xl leading-none mb-2"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              120+
            </p>
            <p className="text-[9px] tracking-[0.2em] uppercase text-[#6b675f] font-bold">
              Projects Completed
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
