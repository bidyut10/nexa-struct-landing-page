import {
  NAV_LINKS,
  FOOTER_QUICK_CONTACT,
  SOCIAL_LINKS,
} from "../data/constants";
import { Mail, Phone, MapPin, Printer } from "lucide-react";
import nexa from "../assets/nex.png";
import { scrollToSection } from "../utils/scroll";
import SocialLinks from "./SocialLinks";

const ADDRESS_LINES = [
  "895 Penn Street",
  "San Diego, CA 92154",
  "United States",
];

export default function Footer() {
  return (
    <footer
      className="bg-[#141311] text-[#e8e5dc] border-t border-white/10"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="px-6 md:px-12 lg:px-20 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-12 gap-12 xl:gap-8 pb-12 border-b border-white/10">
          <div className="xl:col-span-4">
            <button
              type="button"
              onClick={() => scrollToSection("#hero")}
              className="mb-6 block border-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b5965a]"
              aria-label="NexaStruct — back to top"
            >
              <img src={nexa} alt="" className="w-28 md:w-32" />
            </button>
            <p className="text-[13px] leading-[1.75] text-white/55 max-w-sm mb-8">
              Integrated architecture, structural engineering, and MEP for
              owners who expect the drawing set to survive bidding—and the field.
            </p>
            <p className="text-[10px] tracking-[0.18em] uppercase text-[#b5965a]/90 mb-3">
              Follow
            </p>
            <SocialLinks links={SOCIAL_LINKS} />
          </div>

          <div className="xl:col-span-2">
            <p className="text-[10px] tracking-[0.18em] uppercase text-[#b5965a]/90 mb-5">
              Navigate
            </p>
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((l) => (
                <button
                  key={l.href}
                  type="button"
                  onClick={() => scrollToSection(l.href)}
                  className="text-left text-[12px] tracking-wide text-white/60 hover:text-[#b5965a] transition-colors cursor-pointer bg-transparent border-0 p-0"
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div className="xl:col-span-3">
            <p className="text-[10px] tracking-[0.18em] uppercase text-[#b5965a]/90 mb-5">
              Quick contact
            </p>
            <div className="flex flex-col gap-2.5">
              {FOOTER_QUICK_CONTACT.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="text-[12px] text-white/65 hover:text-[#b5965a] transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div className="xl:col-span-3">
            <p className="text-[10px] tracking-[0.18em] uppercase text-[#b5965a]/90 mb-5">
              Studio
            </p>
            <div className="space-y-4 text-[13px] text-white/70">
              <div className="flex items-start gap-2.5">
                <MapPin
                  size={14}
                  strokeWidth={1.5}
                  className="text-[#b5965a] shrink-0 mt-0.5"
                />
                <span className="leading-relaxed">
                  {ADDRESS_LINES.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail
                  size={14}
                  strokeWidth={1.5}
                  className="text-[#b5965a] shrink-0"
                />
                <a
                  href="mailto:info@nexastruct.org"
                  className="hover:text-[#b5965a] transition-colors"
                >
                  info@nexastruct.org
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone
                  size={14}
                  strokeWidth={1.5}
                  className="text-[#b5965a] shrink-0"
                />
                <a href="tel:+15550104200" className="hover:text-[#b5965a] transition-colors">
                  +1 (555) 010-4200
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Printer
                  size={14}
                  strokeWidth={1.5}
                  className="text-[#b5965a] shrink-0"
                />
                <span>
                  <span className="block text-[9px] tracking-[0.14em] uppercase text-white/40 mb-0.5">
                    Fax
                  </span>
                  <a href="tel:+15550104201" className="hover:text-[#b5965a] transition-colors">
                    +1 (555) 010-4201
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>
        <p className="pt-8 text-[10px] tracking-[0.14em] uppercase text-white/35">
          © {new Date().getFullYear()} NexaStruct. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
