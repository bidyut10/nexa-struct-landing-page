import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
export default function NewsletterStats() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const v = email.trim();
    if (!v || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return;
    setSent(true);
  };

  return (
    <section
      id="newsletter"
      className="bg-[#f4f2eb] border-b border-[#141311]/15"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="px-6 md:px-12 lg:px-20 py-16 md:py-20">
        <div className="grid grid-cols-1  gap-12 lg:gap-10 items-stretch">
          

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 border border-[#141311]/15 bg-[#edeae3] p-8 md:p-10 flex flex-col justify-center"
          >
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#b5965a] font-medium mb-3">
              Newsletter
            </p>
            <h3
              className="text-[#1a1a18] font-normal leading-[1.1] tracking-[-0.02em] mb-4"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(26px, 3vw, 34px)",
              }}
            >
              Field notes & project updates.
            </h3>
            <p className="text-[13px] text-[#6b675f] leading-[1.75] mb-6 font-light">
              Occasional insights on delivery, codes, and coordinated delivery—no
              spam.
            </p>
            {!sent ? (
              <form onSubmit={submit} className="flex flex-col md:flex-row gap-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  autoComplete="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-none border border-[#141311]/20 bg-[#f4f2eb] px-4 py-3.5 text-[13px] text-[#1a1a18] outline-none focus:border-[#b5965a] placeholder:text-[#a8a49c]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 self-start bg-[#141311] text-[#f7f5f0] text-[11px] tracking-[0.14em] w-full md:w-fit uppercase px-8 py-4 hover:bg-[#b5965a] transition-colors duration-300 font-medium border border-[#141311]"
                >
                  Subscribe <ArrowRight size={14} strokeWidth={1.5} />
                </button>
              </form>
            ) : (
              <p className="text-[13px] text-[#5f5d56] leading-relaxed border-l-2 border-[#b5965a] pl-4">
                Thanks—you’re on the list. Watch your inbox for a confirmation.
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
