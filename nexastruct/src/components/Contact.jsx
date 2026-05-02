import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ArrowRight, Phone, Mail, MapPin, Printer } from "lucide-react";
import Reveal from "./motion/Reveal";

const CONTACTS = [
  {
    Icon: MapPin,
    val: "895 Penn Street, San Diego, CA 92154, US",
  },
  { Icon: Mail, val: "info@nexastruct.org" },
  { Icon: Phone, val: "+1 (555) 010-4200" },
  { Icon: Printer, val: "+1 (555) 010-4201", caption: "Fax" },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    type: "",
    message: "",
  });
  const upd = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const inp =
    "w-full rounded-none border border-[#e8e5de] bg-[#f7f5f0] focus:bg-white px-4 py-3.5 text-[13px] text-[#1a1a18] outline-none focus:border-[#b5965a] transition-all duration-250 placeholder:text-[#b5b2aa]";
  const lbl =
    "block text-[10px] tracking-[0.18em] uppercase text-[#b5965a] font-medium mb-1.5 mt-5 first:mt-0";

  return (
    <section
      id="contact"
      className="bg-[#f4f2eb] border-b border-[#141311]/15"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="px-6 md:px-12 lg:px-20 pt-20 md:pt-28 pb-20 md:pb-28">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 pb-12 mb-12 md:mb-14 border-b border-[#141311]/15">
          <div className="max-w-xl">
            <div className="flex items-center gap-4 mb-6">
              <span className="w-10 h-px bg-[#b5965a]" />
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#b5965a] font-medium">
                Contact
              </p>
            </div>
            <h2
              className="text-[#1a1a18] font-normal leading-[1.02] tracking-[-0.025em]"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(36px, 5vw, 58px)",
              }}
            >
              Start the
              <br />
              conversation.
            </h2>
            <p className="mt-6 text-[14px] text-[#6b675f] leading-[1.8] font-light">
              Share scope, jurisdiction, and target milestones—we reply with a
              structured path forward within one business day.
            </p>
          </div>

          <div className="w-full lg:max-w-md lg:ml-auto lg:pt-1">
            <ul className="flex flex-col gap-4 m-0 p-0 list-none">
              {CONTACTS.map(({ Icon, val, caption }) => (
                <li
                  key={val}
                  className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 items-start text-[13px] text-[#5f5d56] w-full"
                >
                  <div className="w-8 h-8 rounded-full bg-[#b5965a]/10 border border-[#b5965a]/20 flex items-center justify-center shrink-0">
                    <Icon
                      size={13}
                      strokeWidth={1.5}
                      className="text-[#b5965a]"
                    />
                  </div>
                  <div className="min-w-0 pt-0.5">
                    {caption ? (
                      <>
                        <span className="block text-[9px] tracking-[0.14em] uppercase text-[#b5965a] mb-0.5">
                          {caption}
                        </span>
                        <span className="block leading-relaxed">{val}</span>
                      </>
                    ) : (
                      <span className="block leading-relaxed">{val}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.75 }}
            className="relative overflow-hidden min-h-[440px] lg:min-h-[560px] border border-[#141311]/10"
          >
            <iframe
              title="NexaStruct service region"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d423286.27476352797!2d-118.69192480520013!3d34.02003922850909!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c7b44f49f6e5%3A0x52b5f0f93f8f8d74!2sLos%20Angeles%2C%20CA%2C%20USA!5e0!3m2!1sen!2sus!4v1714300000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter: "grayscale(0.88)",
                position: "absolute",
                inset: 0,
                minHeight: "100%",
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0806]/88 via-[#0a0806]/35 to-[#0a0806]/15 pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10 pointer-events-none">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-8 h-px bg-[#b5965a]/80" />
                <span className="text-[9px] tracking-[0.2em] uppercase text-white/55">
                  Service region
                </span>
              </div>
              <h3
                className="text-[#f7f5f0] font-normal leading-[1.15] tracking-[-0.018em] mb-2"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(24px, 3vw, 30px)",
                }}
              >
                West Coast–based practice with national project experience.
              </h3>
              <p className="text-[12px] md:text-[13px] text-white/55 leading-[1.75] max-w-md">
                Architecture, structure, and MEP coordinated under one roof—so
                your site team hears one voice.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="bg-white border border-[#141311]/10 p-8 md:p-10 lg:p-12"
          >
            <AnimatePresence mode="wait">
              {!sent ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <h3
                    className="text-[#1a1a18] font-normal tracking-[-0.018em] leading-[1.1] mb-8"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "clamp(26px, 3vw, 32px)",
                    }}
                  >
                    Project inquiry
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={lbl}>Full name</label>
                      <input
                        className={inp}
                        type="text"
                        placeholder="Alex Mercer"
                        value={form.name}
                        onChange={(e) => upd("name", e.target.value)}
                      />
                    </div>
                    <div>
                      <label className={lbl}>Email</label>
                      <input
                        className={inp}
                        type="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => upd("email", e.target.value)}
                      />
                    </div>
                  </div>

                  <label className={lbl}>Project type</label>
                  <input
                    className={inp}
                    type="text"
                    placeholder="Commercial · Industrial · Healthcare…"
                    value={form.type}
                    onChange={(e) => upd("type", e.target.value)}
                  />

                  <label className={lbl}>Project brief</label>
                  <textarea
                    className={`${inp} resize-none min-h-[140px]`}
                    rows={5}
                    placeholder="Site, jurisdiction, schedule targets, and technical priorities…"
                    value={form.message}
                    onChange={(e) => upd("message", e.target.value)}
                  />

                  <div className="flex flex-col min-[1050px]:flex-row items-start md:items-center justify-start md:justify-between gap-6 mt-8">
                    <button
                      type="button"
                      onClick={() => setSent(true)}
                      className="inline-flex items-center w-full min-[1050px]:w-fit gap-2.5 bg-[#141311] text-[#f7f5f0] text-[11px] tracking-[0.14em] uppercase px-8 py-4 rounded-none hover:bg-[#b5965a] hover:gap-4 transition-all duration-300 font-medium cursor-pointer border border-[#141311]"
                    >
                      Submit brief <ArrowRight size={14} strokeWidth={1.5} />
                    </button>
                    <p className="text-[11px] text-[#a8a49c] leading-[1.55] sm:text-right max-w-[200px]">
                      Principal review on every inquiry—response within one
                      business day.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center min-h-[400px] py-12 text-center"
                >
                  <CheckCircle2
                    size={48}
                    strokeWidth={1.5}
                    className="text-[#b5965a] mb-6"
                  />
                  <h3
                    className="text-[#1a1a18] font-normal mb-2"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "clamp(32px, 4vw, 40px)",
                    }}
                  >
                    Inquiry received
                  </h3>
                  <p className="text-[13px] text-[#7a7870] leading-[1.75] max-w-sm mb-8">
                    Our team will respond within one business day with next
                    steps.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="text-[11px] tracking-[0.14em] uppercase text-[#7a7870] border border-[#d0cdc6] px-6 py-3 rounded-none hover:border-[#1a1a18] hover:text-[#1a1a18] transition-all cursor-pointer bg-transparent"
                  >
                    Send another
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
