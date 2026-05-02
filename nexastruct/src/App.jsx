import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Hero from "./components/Hero";
import Customers from "./components/Customers";
import Services from "./components/Services";
import About from "./components/About";
import Projects from "./components/Projects";
import Director from "./components/Director";
import NewsletterStats from "./components/NewsletterStats";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Loader from "./components/Loader";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative bg-[#f4f2eb] min-h-screen w-full flex flex-col items-stretch selection:bg-[#b5965a]/35 selection:text-[#141311] overflow-x-hidden">
      <div className="w-full max-w-[1920px] mx-auto">
        <AnimatePresence>{loading && <Loader />}</AnimatePresence>
        <Hero />
        <Customers />
        <Services />
        <About />
        <Projects />
        <Director />
        <Testimonials />
        <FAQ />
        <Contact />
        <NewsletterStats />
        <Footer />
      </div>
    </div>
  );
}
