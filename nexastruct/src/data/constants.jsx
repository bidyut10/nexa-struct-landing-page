import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Building2,
  Layers,
  Zap,
  Printer,
} from "lucide-react";

/** Replace with your firm’s YouTube video ID (from the watch URL). */
export const ABOUT_YOUTUBE_VIDEO_ID = "7e90gBu4pas";

export const COMPANY_STATS = [
  { num: "300", suffix: "+", label: "Certified Engineers" },
  { num: "150", suffix: "+", label: "Happy Clients" },
  { num: "100", suffix: "+", label: "Awards Won" },
  { num: "120", suffix: "+", label: "Projects Delivered" },
];

export const FOOTER_QUICK_CONTACT = [
  { label: "Email studio", href: "mailto:info@nexastruct.org" },
  { label: "Call office", href: "tel:+15550104200" },
  { label: "Fax documents", href: "tel:+15550104201" },
  {
    label: "Directions",
    href: "https://www.google.com/maps/search/?api=1&query=895+Penn+Street+San+Diego+CA+92154",
  },
];

export const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "X", href: "https://twitter.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Pinterest", href: "https://www.pinterest.com/" },
  { label: "Vimeo", href: "https://vimeo.com/" },
];

export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Expertise", href: "#expertise" },
  { label: "Firm", href: "#firm" },
  { label: "Projects", href: "#projects" },
  { label: "Clients", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES = [
  {
    num: "01",
    icon: <Building2 size={24} strokeWidth={1.5} />,
    title: "Architectural Design",
    desc: "From massing studies to permit-ready drawings: spatial clarity, code discipline, and detailing that contractors can price with confidence.",
    tag: "Architecture",
    img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    num: "02",
    icon: <Layers size={24} strokeWidth={1.5} />,
    title: "Structural Engineering",
    desc: "Steel, concrete, and hybrid systems analyzed for performance and constructability—peer-review rigor without slowing the schedule.",
    tag: "Structure",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop",
  },
  {
    num: "03",
    icon: <Zap size={24} strokeWidth={1.5} />,
    title: "MEP Systems",
    desc: "Mechanical, electrical, and plumbing engineered as one coordinated layer—fewer clashes, cleaner ceilings, and smoother inspections.",
    tag: "MEP",
    img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1200&auto=format&fit=crop",
  },
];

export const WHY_US = [
  {
    num: "01",
    title: "Single-threaded delivery",
    desc: "One accountable team for architecture, structure, and MEP—decisions move in days, not across siloed inboxes.",
  },
  {
    num: "02",
    title: "Engineering through CA",
    desc: "Shop drawings, RFIs, and field conditions handled by the same engineers who authored the design intent.",
  },
  {
    num: "03",
    title: "BIM-native workflows",
    desc: "Federated models, clash detection, and issue tracking that keep the trade partners aligned before steel and duct hit the deck.",
  },
  {
    num: "04",
    title: "Executive-level responsiveness",
    desc: "Principals stay close to your project—no bait-and-switch to junior staff after the proposal is signed.",
  },
];

export const PROJECTS = [
  {
    num: "01",
    tag: "Commercial",
    title: "Corporate Headquarters Retrofit",
    desc: "Seismic upgrade, curtain wall replacement, and full MEP modernization—delivered while operations continued on lower floors.",
    img: "https://images.unsplash.com/photo-1582647509711-c8aa8a8bda71?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDd8fHxlbnwwfHx8fHw%3D",
    year: "2024",
  },
  {
    num: "02",
    tag: "Industrial",
    title: "Manufacturing Plant Expansion",
    desc: "New steel frame, heavy foundations, and process MEP sequenced around live production—with zero unplanned shutdowns.",
    img: "https://nexastruct.org/assets/images/projects/img-2.jpg",
    year: "2024",
  },
  {
    num: "03",
    tag: "Institutional",
    title: "Education Campus Building",
    desc: "Integrated design for a multi-story academic wing: lateral system, daylighting, and classroom environmental performance in one package.",
    img: "https://nexastruct.org/assets/images/projects/img-3.jpg",
    year: "2023",
  },
  {
    num: "04",
    tag: "Healthcare",
    title: "Healthcare Clinic Fit-out",
    desc: "Clinical adjacencies, infection-control MEP, and precision openings—documented for inspection and equipment vendor sign-off.",
    img: "https://nexastruct.org/assets/images/projects/img-4.jpg",
    year: "2023",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "NexaStruct folded architecture, structure, and MEP into one federated model. The clashes we used to find in the field showed up in design—where they belong.",
    name: "Elena Vasquez",
    role: "VP Development, Westbrook Properties",
    initials: "EV",
    stars: 5,
  },
  {
    quote:
      "We had an aggressive re-occupancy date. Their packages were legible, their RFIs were fast, and the site team never waited on engineering.",
    name: "Maria Chen",
    role: "Director of Facilities, Pacific Health",
    initials: "MC",
    stars: 5,
  },
  {
    quote:
      "One firm accountable for all three disciplines changed how we governed the budget. Fewer gaps, fewer finger-pointing, faster owner decisions.",
    name: "David Park",
    role: "Owner's Representative",
    initials: "DP",
    stars: 5,
  },
  {
    quote:
      "The BIM deliverables were unusually clean. Coordination meetings were short because the model had already done the arguing.",
    name: "Sarah Okonkwo",
    role: "Senior Construction Manager",
    initials: "SO",
    stars: 5,
  },
];

export const FAQS = [
  {
    q: "What scale and sectors does NexaStruct take on?",
    a: "We partner on ground-up towers, industrial expansions, healthcare fit-outs, and institutional campuses—typically where multiple disciplines must stay locked through CA. If coordination risk is high, we are a strong fit.",
  },
  {
    q: "Can we hire NexaStruct for a single discipline only?",
    a: "Yes. We often augment owner or GC teams with standalone architecture, structural, or MEP scopes. Integrated delivery remains our recommended path when schedule and field certainty matter most.",
  },
  {
    q: "How does integrated BIM actually save money?",
    a: "Clash detection, quantity confidence, and coordinated shop-drawing strategy happen before procurement. That reduces rework, change orders, and the hidden cost of field re-coordination.",
  },
  {
    q: "Do you stay engaged through construction administration?",
    a: "We provide shop drawing review, RFI responses, site observations, punch support, and as-built documentation—carried by the same project engineers who signed the drawings.",
  },
  {
    q: "What does a typical design program look like?",
    a: "Complexity drives duration. A precision fit-out may move from schematic design to permit in a few months; a major horizontal addition may span multiple phases. We define milestones and decision gates in the proposal.",
  },
  {
    q: "How do we start a conversation?",
    a: "Use the inquiry form or call our studio. We will clarify scope, schedule, and team fit—then return a structured proposal within five business days for most opportunities.",
  },
];

export const CONTACT_DETAILS = [
  {
    icon: <MapPin size={16} strokeWidth={1.5} />,
    label: "Address",
    text: "895 Penn Street, San Diego, CA 92154, US",
  },
  {
    icon: <Mail size={16} strokeWidth={1.5} />,
    label: "Email",
    text: "info@nexastruct.org",
  },
  {
    icon: <Phone size={16} strokeWidth={1.5} />,
    label: "Phone",
    text: "+1 (555) 010-4200",
  },
  {
    icon: <Printer size={16} strokeWidth={1.5} />,
    label: "Fax",
    text: "+1 (555) 010-4201",
  },
  {
    icon: <Clock size={16} strokeWidth={1.5} />,
    label: "Hours",
    text: "Mon–Fri, 9:00 AM – 5:00 PM",
  },
];
