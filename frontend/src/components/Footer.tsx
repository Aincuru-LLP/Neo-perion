import { useEffect, useState, type ComponentType } from "react";
import {
  MessageCircle,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Building2,
  Layers,
  BookOpen,
  Share2,
  Scale,
  MapPin,
  Clock,
  Send,
  type LucideProps,
} from "lucide-react";
import { Link } from "react-router-dom";

import { BrandLogo } from "@/components/BrandLogo";

type Icon = ComponentType<LucideProps>;

const SOCIALS = [
  { img: "/images/instagram.png", href: "https://www.instagram.com/aincuru__/", label: "Instagram" },
  { img: "/images/linkedin.png", href: "https://in.linkedin.com/company/aincuru", label: "LinkedIn" },
  { img: "/images/facebook.png", href: "https://www.facebook.com/profile.php?id=61592616857347", label: "Facebook" },
  { img: null, href: "https://wa.me/917810005472", label: "WhatsApp" },
];

interface FooterLink {
  label: string;
  to: string;
  external?: boolean;
}

interface Column {
  heading: string;
  icon: Icon;
  links: FooterLink[];
}

const COLUMNS: Column[] = [
  {
    heading: "Company",
    icon: Building2,
    links: [
      { label: "About Us", to: "/company/about" },
      { label: "Services", to: "/services" },
      { label: "Industries", to: "/industries" },
      { label: "Careers", to: "/company/careers" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    heading: "Capabilities",
    icon: Layers,
    links: [
      { label: "Fritado (AI Pipeline)", to: "/products/fritado" },
      { label: "AI & LLMs", to: "/services/ai-systems-automation" },
      { label: "Automation", to: "/services/intelligent-operations-automation" },
      { label: "Product Engineering", to: "/services/enterprise-product-engineering" },
      { label: "Web Platforms", to: "/services/cloud-native-web-platforms" },
    ],
  },
  {
    heading: "Resources",
    icon: BookOpen,
    links: [
      { label: "Case Studies", to: "/company/case-studies" },
      { label: "Blog", to: "/company/blog" },
      { label: "Technologies", to: "/technologies" },
    ],
  },
  {
    heading: "Profiles",
    icon: Share2,
    links: [
      { label: "LinkedIn", to: "https://in.linkedin.com/company/aincuru", external: true },
      { label: "Instagram", to: "https://www.instagram.com/aincuru__/", external: true },
      { label: "X (Twitter)", to: "https://x.com/aincuru", external: true },
      { label: "Facebook", to: "https://www.facebook.com/profile.php?id=61592616857347", external: true },
      { label: "Clutch", to: "https://www.clutch.co/profile/neoperion-solutions", external: true },
    ],
  },
  {
    heading: "Legal",
    icon: Scale,
    links: [
      { label: "Security", to: "/security" },
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Terms of Service", to: "/terms" },
      { label: "Refund & Cancellation", to: "/refund" },
    ],
  },
];

const WORDMARK = "AINCURU".split("");

const linkClass =
  "group/link inline-flex items-center gap-1.5 rounded transition-colors duration-200 hover:text-manuscript-rustDeep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-manuscript-copper";

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [time, setTime] = useState("");

  // Live Chennai time
  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
          timeZone: "Asia/Kolkata",
        })
      );
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="parchment-surface relative w-full overflow-x-clip border-t border-manuscriptAlpha-ink-15">
      <div className="container relative z-10 mx-auto box-border w-full max-w-[1200px] px-4 pb-28 pt-16 sm:px-6 md:pb-6 lg:px-8">
        {/* CTA panel */}
        <div className="relative overflow-hidden rounded-[32px] bg-manuscript-rustDeep px-6 py-10 shadow-[0_28px_60px_rgba(110,40,20,0.28)] sm:px-10 md:px-14 md:py-14">
          {/* decorative glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-manuscript-copper/40 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-black/20 blur-3xl"
          />

          <div className="relative grid items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-8">
              <p className="mb-4 font-manuscriptBody text-[13px] font-medium text-[#F4EBDD]/70">
                Context creates intelligence
              </p>
              <h3 className="font-manuscriptBody text-3xl font-bold leading-tight tracking-tight text-[#F4EBDD] md:text-5xl">
                Have a product in mind? Let&rsquo;s scope it together.
              </h3>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  onClick={() => window.scrollTo(0, 0)}
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#F4EBDD] px-6 font-manuscriptBody text-[14px] font-semibold text-manuscript-rustDeep transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(0,0,0,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-manuscript-rustDeep"
                >
                  <Send size={16} />
                  Start a project
                  <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <a
                  href="https://wa.me/917810005472"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-[#F4EBDD]/30 px-6 font-manuscriptBody text-[14px] font-semibold text-[#F4EBDD] transition-colors duration-200 hover:bg-[#F4EBDD]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <MessageCircle size={16} />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Rotating badge */}
            <div className="hidden md:col-span-4 md:flex md:justify-end">
              <Link
                to="/contact"
                onClick={() => window.scrollTo(0, 0)}
                aria-label="Start your project"
                className="group relative flex h-40 w-40 items-center justify-center rounded-full border border-[#F4EBDD]/25 bg-black/10 backdrop-blur-sm transition-transform duration-300 hover:scale-105"
              >
                <svg
                  viewBox="0 0 160 160"
                  className="absolute inset-0 h-full w-full animate-[spin_18s_linear_infinite] motion-reduce:animate-none"
                  aria-hidden="true"
                >
                  <defs>
                    <path id="footerCirclePath" d="M80,80 m-62,0 a62,62 0 1,1 124,0 a62,62 0 1,1 -124,0" />
                  </defs>
                  <text fill="#F4EBDD" fontSize="11" letterSpacing="3" fontWeight="600">
                    <textPath href="#footerCirclePath">START A PROJECT • LET&apos;S TALK • </textPath>
                  </text>
                </svg>
                <ArrowUpRight
                  className="relative h-9 w-9 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  style={{ color: "#F4EBDD" }}
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Giant wordmark — letters lift on hover */}
        <div
          aria-hidden
          className="mt-14 mb-16 w-full md:mt-20 md:mb-24 max-w-full select-none overflow-hidden [mask-image:linear-gradient(to_bottom,black_35%,transparent)]"
        >
          <div className="flex justify-center whitespace-nowrap font-manuscript text-[clamp(44px,13vw,170px)] font-bold leading-none tracking-tight">
            {WORDMARK.map((letter, i) => (
              <span
                key={i}
                className={`inline-block cursor-default transition-all duration-300 hover:-translate-y-3 hover:text-manuscript-copper/50 ${
                  i < 2 ? "text-manuscript-copper/15" : "text-manuscript-ink/10"
                }`}
              >
                {letter}
              </span>
            ))}
          </div>
        </div>

        {/* Directory */}
        <div className="mb-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-12 md:grid-cols-3 lg:grid-cols-7 lg:gap-8">
          <div className="col-span-2 space-y-6 md:col-span-3 lg:col-span-2">
            <Link to="/" onClick={() => window.scrollTo(0, 0)} aria-label="AINCURU Home" className="inline-block">
              <BrandLogo variant="footer" />
            </Link>

            <p className="max-w-xs font-manuscriptBody text-sm leading-relaxed text-manuscript-inkSoft">
              Stable, scalable SaaS platforms and AI systems for teams that need to ship.
            </p>

            {/* Location + time */}
            <div className="flex flex-col gap-2 font-manuscriptBody text-[13px] text-manuscript-inkSoft">
              <span className="inline-flex items-center gap-2">
                <MapPin size={15} className="text-manuscript-copper" />
                Chennai, Tamil Nadu, India
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock size={15} className="text-manuscript-copper" />
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-manuscript-copper opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-manuscript-copper" />
                </span>
                {time ? `${time} IST` : "IST"}
              </span>
            </div>

            {/* Socials */}
            <div className="flex gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="group flex h-11 w-11 items-center justify-center rounded-full border border-manuscriptAlpha-ink-15 bg-manuscript-parchmentLight text-manuscript-inkSoft transition-all duration-200 hover:-translate-y-1 hover:border-manuscript-copper hover:text-manuscript-copper hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-manuscript-copper"
                >
                  {social.img ? (
                    <img
                      src={social.img}
                      alt=""
                      className="h-5 w-5 object-contain opacity-70 transition-opacity group-hover:opacity-100"
                      style={{ filter: "brightness(0) sepia(1) hue-rotate(10deg) saturate(0.5)" }}
                    />
                  ) : (
                    <MessageCircle size={18} />
                  )}
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((column) => {
            const HeadingIcon = column.icon;
            return (
              <div key={column.heading} className="col-span-1">
                <h4 className="mb-4 flex items-center gap-2.5 font-manuscriptBody text-[14px] font-semibold text-manuscript-ink sm:mb-5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-manuscript-copper/10 text-manuscript-copper">
                    <HeadingIcon size={15} strokeWidth={1.9} />
                  </span>
                  {column.heading}
                </h4>
                <ul className="space-y-3 font-manuscriptBody text-[13px] text-manuscript-inkSoft sm:text-[14px]">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a href={link.to} target="_blank" rel="noopener noreferrer" className={linkClass}>
                          {link.label}
                          <ArrowUpRight
                            size={13}
                            className="-translate-x-1 opacity-0 transition-all duration-200 group-hover/link:translate-x-0 group-hover/link:opacity-100"
                          />
                        </a>
                      ) : (
                        <Link to={link.to} className={linkClass} onClick={() => window.scrollTo(0, 0)}>
                          {link.label}
                          <ArrowRight
                            size={13}
                            className="-translate-x-1 opacity-0 transition-all duration-200 group-hover/link:translate-x-0 group-hover/link:opacity-100"
                          />
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-manuscriptAlpha-ink-15 pt-8 font-manuscriptBody text-[13px] text-manuscript-inkMuted md:flex-row md:items-center">
          <p>
            &copy; {currentYear} AINCURU. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              onClick={(e) => {
                e.preventDefault();
                import("@/shared/CookieManager").then((m) => m.resetConsent());
              }}
              className="cursor-pointer rounded transition-colors hover:text-manuscript-rustDeep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-manuscript-copper"
            >
              Cookie settings
            </button>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="group flex h-10 w-10 items-center justify-center rounded-full border border-manuscriptAlpha-ink-15 transition-all duration-200 hover:-translate-y-0.5 hover:border-manuscript-copper hover:text-manuscript-copper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-manuscript-copper"
            >
              <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};