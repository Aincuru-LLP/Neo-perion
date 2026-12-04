import { useState, useRef, useEffect, type ComponentType } from "react";
import {
  ChevronDown,
  ArrowUpRight,
  ArrowRight,
  Layers,
  Sparkles,
  Building2,
  BrainCircuit,
  Boxes,
  Globe,
  Cloud,
  Compass,
  Workflow,
  BookOpen,
  Factory,
  Trophy,
  Quote,
  Briefcase,
  Plane,
  Newspaper,
  ShieldCheck,
  MessageCircle,
  type LucideProps,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

import { BrandLogo } from "@/components/BrandLogo";
import { MobileNavigation } from "@/components/mobile/Navigation/MobileNavigation";

type Icon = ComponentType<LucideProps>;

interface Row {
  label: string;
  href: string;
  icon: Icon;
  badge?: string;
  description?: string;
}

interface DropdownMenu {
  kind: "dropdown";
  label: string;
  icon: Icon;
  panelTitle: string;
  description: string;
  viewAll: { label: string; href: string };
  rows: Row[];
}

interface DirectLink {
  kind: "link";
  label: string;
  href: string;
  icon: Icon;
}

type NavItem = DropdownMenu | DirectLink;

const NAV: NavItem[] = [
  {
    kind: "dropdown",
    label: "What we do",
    icon: Layers,
    panelTitle: "What we do",
    description:
      "We design, build, and ship production-grade software — from AI solutions to full product development.",
    viewAll: { label: "View all services", href: "/services" },
    rows: [
      {
        label: "AI Solutions",
        href: "/services/ai-systems-automation",
        icon: BrainCircuit,
        description: "LLMs, agents and automation that fit your workflow",
      },
      {
        label: "Product Development",
        href: "/services/enterprise-product-engineering",
        icon: Boxes,
        description: "From first sketch to a product people rely on",
      },
      {
        label: "Web Development",
        href: "/services/cloud-native-web-platforms",
        icon: Globe,
        description: "Fast, scalable web platforms built cloud-native",
      },
      {
        label: "Cloud & DevOps",
        href: "/services/intelligent-operations-automation",
        icon: Cloud,
        description: "Pipelines, infrastructure and reliable operations",
      },
      {
        label: "Technical Consulting",
        href: "/services/startup-to-scale-engineering",
        icon: Compass,
        description: "Senior guidance from startup to scale",
      },
    ],
  },
  {
    kind: "dropdown",
    label: "Products",
    icon: Sparkles,
    panelTitle: "Products by AINCURU",
    description:
      "Proprietary software and AI workflow engines designed, engineered, and operated by AINCURU.",
    viewAll: { label: "View all products", href: "/products/fritado" },
    rows: [
      {
        label: "Fritado",
        href: "/products/fritado",
        icon: Workflow,
        badge: "AI Growth Engine",
        description: "AI-powered B2B pipeline workflow & growth platform",
      },
    ],
  },
  {
    kind: "dropdown",
    label: "About",
    icon: Building2,
    panelTitle: "About AINCURU",
    description:
      "Who we are, the work we've shipped, and how we keep partnering with teams long after launch.",
    viewAll: { label: "About us", href: "/company/about" },
    rows: [
      { label: "Our Story", href: "/company/about", icon: BookOpen, description: "How and why we started" },
      { label: "Industries", href: "/industries", icon: Factory, description: "Sectors we build for" },
      { label: "Case Studies", href: "/company/case-studies", icon: Trophy, description: "Real projects, real results" },
      { label: "Testimonials", href: "/company/testimonials", icon: Quote, description: "What clients say about us" },
      { label: "Careers", href: "/company/careers", icon: Briefcase, description: "Join the engineering team" },
      { label: "International Engagements", href: "/for-us-clients", icon: Plane, description: "Working with clients abroad" },
      { label: "Blog & Insights", href: "/company/blog", icon: Newspaper, description: "Notes from the team" },
    ],
  },
];

export interface HeaderProps {
  theme?: "manuscript" | "dark" | "cinematic";
  heroLogo?: string;
  heroElementId?: string;
}

export const Header = ({
  theme = "manuscript",
  heroLogo,
  heroElementId = "fritado-hero",
}: HeaderProps) => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const navigate = useNavigate();
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);



      if (heroLogo) {
        const heroEl = document.getElementById(heroElementId);
        if (heroEl) {
          const heroBottom = heroEl.offsetTop + heroEl.offsetHeight;
          setIsPastHero(scrollY + 70 >= heroBottom);
        } else {
          setIsPastHero(scrollY > 600);
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [heroLogo, heroElementId]);

  // Esc closes the menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveDropdown(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setActiveDropdown(null);
  }, [location.pathname]);

  const handleNavigation = (href: string) => {
    setActiveDropdown(null);
    if (href.startsWith("#")) {
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }), 150);
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(href);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const openDropdown = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (openTimer.current) clearTimeout(openTimer.current);
    openTimer.current = setTimeout(() => setActiveDropdown(label), 90);
  };

  const scheduleClose = () => {
    if (openTimer.current) clearTimeout(openTimer.current);
    closeTimer.current = setTimeout(() => setActiveDropdown(null), 160);
  };

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      if (openTimer.current) clearTimeout(openTimer.current);
    },
    []
  );

  const active = NAV.find((n) => n.kind === "dropdown" && n.label === activeDropdown) as
    | DropdownMenu
    | undefined;

  const isDarkTheme = theme === "dark" || (theme === "cinematic" && scrolled);
  const isTransparent = theme === "cinematic" && !scrolled && !active;

  // No bar background: logo, menu pill and button float over the page
  const glassSurface = "bg-transparent border-b border-transparent";
  const glassShadow = "";
  const capsuleSize = "h-[80px] md:h-[96px]";

  // The centre menu keeps its own pill
  const pillSurface = isTransparent
    ? "bg-white/10 border-white/15"
    : isDarkTheme
      ? "bg-[rgba(255,255,255,0.06)] border-[rgba(255,255,255,0.12)]"
      : "bg-[rgba(248,243,232,0.88)] border-[rgba(80,55,30,0.10)] shadow-[0_6px_18px_rgba(60,40,20,0.06)]";

  const highlightLabel = hoverLabel ?? activeDropdown;

  const isPathActive = (href: string) =>
    location.pathname === href || (href !== "/" && location.pathname.startsWith(href));

  return (
    <>
      <header
        className="absolute inset-x-0 top-0 z-50 pointer-events-none"
        onMouseLeave={scheduleClose}
      >
        <nav
          aria-label="Primary"
          className={`pointer-events-auto relative flex w-full items-center justify-between px-4 md:px-8 lg:px-12 transition-all duration-300 ease-out ${capsuleSize} ${glassSurface} ${glassShadow}`}
        >
          {/* Logo */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavigation("/");
            }}
            aria-label="AINCURU Home"
            className="flex shrink-0 cursor-pointer items-center rounded-full pl-1 md:pl-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-manuscript-copper"
          >
            {heroLogo && !isPastHero ? (
              <img
                src={heroLogo}
                alt="AINCURU — Context Creates Intelligence"
                className="h-[44px] md:h-[52px] w-auto max-w-none object-contain transition-opacity duration-300"
              />
            ) : (
              <BrandLogo variant="header" />
            )}
          </a>

          {/* Centered nav with sliding highlight */}
          <div
            className={`absolute left-1/2 hidden -translate-x-1/2 items-center gap-[2px] rounded-full border p-1.5 backdrop-blur-md md:flex ${pillSurface}`}
            onMouseLeave={() => setHoverLabel(null)}
          >
            {NAV.map((item) => {
              const Icon = item.icon;
              const isRouteActive =
                item.kind === "link"
                  ? isPathActive(item.href)
                  : isPathActive(item.viewAll.href) || item.rows.some((r) => isPathActive(r.href));
              const isOpen = activeDropdown === item.label;
              const isActive = isOpen || isRouteActive;

              const textClass = isTransparent
                ? "text-white/80 hover:text-white"
                : isDarkTheme
                  ? "text-[#F4EBDD]/90 hover:text-manuscript-copper"
                  : "text-manuscript-ink hover:text-manuscript-copper";

              const highlight =
                highlightLabel === item.label ? (
                  <motion.span
                    layoutId="nav-highlight"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className={`absolute inset-0 rounded-full ${
                      isTransparent
                        ? "bg-white/10"
                        : isDarkTheme
                          ? "bg-[rgba(255,255,255,0.08)]"
                          : "bg-[rgba(80,55,30,0.07)]"
                    }`}
                  />
                ) : null;

              // Small dot under the active item
              const marker = (
                <span
                  className={`absolute -bottom-[3px] left-1/2 h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-manuscript-copper transition-all duration-200 ${
                    isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"
                  }`}
                />
              );

              const common = `relative flex items-center gap-2 rounded-full px-[14px] py-[10px] font-manuscriptBody text-[14px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-manuscript-copper ${
                isActive ? "text-manuscript-copper" : textClass
              }`;

              if (item.kind === "dropdown") {
                return (
                  <button
                    key={item.label}
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    onMouseEnter={() => {
                      setHoverLabel(item.label);
                      openDropdown(item.label);
                    }}
                    onFocus={() => openDropdown(item.label)}
                    onClick={() => (isOpen ? setActiveDropdown(null) : openDropdown(item.label))}
                    className={common}
                  >
                    {highlight}
                    <span className="relative z-10 flex items-center gap-2">
                      <Icon size={16} strokeWidth={1.8} className="opacity-80" />
                      {item.label}
                      <ChevronDown
                        size={14}
                        className={`opacity-60 transition-transform duration-200 ${
                          isOpen ? "rotate-180 opacity-100" : ""
                        }`}
                      />
                    </span>
                    {marker}
                  </button>
                );
              }

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => {
                    setHoverLabel(item.label);
                    scheduleClose();
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigation(item.href);
                  }}
                  className={common}
                >
                  {highlight}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon size={16} strokeWidth={1.8} className="opacity-80" />
                    {item.label}
                  </span>
                  {marker}
                </a>
              );
            })}

          </div>

          {/* CTA */}
          <div className="ml-auto flex shrink-0 items-center">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavigation("/contact");
              }}
              className="group relative inline-flex h-[36px] items-center justify-center gap-2 overflow-hidden rounded-full bg-manuscript-copper px-[16px] text-[12px] font-semibold tracking-wide text-white shadow-[0_8px_20px_rgba(160,70,30,0.30)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-manuscript-copperDeep hover:shadow-[0_12px_26px_rgba(160,70,30,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-manuscript-copper focus-visible:ring-offset-2 md:h-[44px] md:px-[22px] md:text-[13px]"
            >
              <MessageCircle size={16} strokeWidth={2} className="hidden md:block" />
              <span>Let&rsquo;s talk</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 transition-transform duration-200 group-hover:rotate-45">
                <ArrowUpRight size={13} strokeWidth={2.4} />
              </span>
            </a>
          </div>

        </nav>

        {/* Mega menu */}
        <AnimatePresence>
          {active && (
            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : -10, x: "-50%", scale: reduceMotion ? 1 : 0.98 }}
              animate={{ opacity: 1, y: 0, x: "-50%", scale: 1 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -4, x: "-50%", scale: reduceMotion ? 1 : 0.98 }}
              transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.4, 0, 0.2, 1] }}
              style={{ width: "clamp(720px, 68vw, 1020px)", maxWidth: "calc(100vw - 32px)" }}
              className={`pointer-events-auto absolute left-1/2 top-[calc(100%+6px)] hidden overflow-hidden rounded-3xl border shadow-[0_28px_60px_rgba(0,0,0,0.16)] md:block ${
                isDarkTheme
                  ? "border-[rgba(255,255,255,0.08)] bg-[rgba(16,16,16,0.96)] backdrop-blur-2xl"
                  : "border-[rgba(80,55,30,0.15)] bg-[rgba(248,243,232,0.98)] backdrop-blur-2xl"
              }`}
              onMouseEnter={() => {
                if (closeTimer.current) clearTimeout(closeTimer.current);
              }}
              onMouseLeave={scheduleClose}
            >
              <div className="grid grid-cols-12">
                {/* Left — featured panel */}
                <div
                  className={`relative col-span-5 flex flex-col justify-between overflow-hidden p-7 lg:col-span-4 lg:p-8 ${
                    isDarkTheme ? "bg-[rgba(255,255,255,0.03)]" : "bg-[rgba(80,55,30,0.05)]"
                  }`}
                >
                  {/* soft glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-manuscript-copper/15 blur-3xl"
                  />
                  <div className="relative">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-manuscript-copper text-white shadow-[0_10px_24px_rgba(160,70,30,0.35)]">
                      <active.icon size={22} strokeWidth={1.8} />
                    </span>
                    <h3
                      className={`mt-5 font-manuscript text-[22px] font-semibold leading-tight tracking-tight lg:text-[26px] ${
                        isDarkTheme ? "text-[#F4EBDD]" : "text-manuscript-ink"
                      }`}
                    >
                      {active.panelTitle}
                    </h3>
                    <p
                      className={`mt-3 max-w-xs font-manuscriptBody text-[13px] leading-relaxed lg:text-[14px] ${
                        isDarkTheme ? "text-[#F4EBDD]/70" : "text-manuscript-inkMuted"
                      }`}
                    >
                      {active.description}
                    </p>
                  </div>

                  <div className="relative mt-8">
                    <a
                      href={active.viewAll.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigation(active.viewAll.href);
                      }}
                      className={`group inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 font-manuscriptBody text-[13px] font-semibold transition-colors duration-200 lg:px-5 lg:py-2.5 ${
                        isDarkTheme
                          ? "border-[rgba(255,255,255,0.2)] text-[#F4EBDD] hover:bg-white hover:text-black"
                          : "border-manuscript-gold text-manuscript-goldDeep hover:bg-manuscript-gold hover:text-manuscript-parchmentLight"
                      }`}
                    >
                      {active.viewAll.label}
                      <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
                    </a>
                    <p
                      className={`mt-5 flex items-center gap-2 font-manuscriptBody text-[12px] ${
                        isDarkTheme ? "text-[#F4EBDD]/55" : "text-manuscript-inkMuted"
                      }`}
                    >
                      <ShieldCheck size={14} className="text-manuscript-copper" />
                      Senior engineers only, no offshoring
                    </p>
                  </div>
                </div>

                {/* Right — icon rows */}
                <div className="col-span-7 grid grid-cols-1 content-center gap-1.5 p-4 lg:col-span-8 lg:grid-cols-2 lg:p-6">
                  {active.rows.map((row, idx) => {
                    const RowIcon = row.icon;
                    return (
                      <motion.a
                        key={row.href + idx}
                        href={row.href}
                        initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, delay: reduceMotion ? 0 : 0.04 * idx }}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigation(row.href);
                        }}
                        className={`group flex w-full items-center gap-3.5 rounded-2xl border border-transparent p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-manuscript-copper ${
                          isDarkTheme ? "hover:bg-[rgba(255,255,255,0.05)]" : "hover:bg-white/60"
                        }`}
                      >
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 group-hover:border-manuscript-copper group-hover:bg-manuscript-copper group-hover:text-white ${
                            isDarkTheme
                              ? "border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.04)] text-manuscript-copper"
                              : "border-[rgba(80,55,30,0.12)] bg-manuscript-parchmentLight text-manuscript-copper"
                          }`}
                        >
                          <RowIcon size={18} strokeWidth={1.8} />
                        </span>

                        <span className="flex min-w-0 flex-1 flex-col">
                          <span className="flex items-center gap-2">
                            <span
                              className={`font-manuscriptBody text-[14px] font-semibold leading-snug transition-colors lg:text-[15px] ${
                                isDarkTheme
                                  ? "text-[#F4EBDD]/90 group-hover:text-manuscript-copper"
                                  : "text-manuscript-ink group-hover:text-manuscript-rustDeep"
                              }`}
                            >
                              {row.label}
                            </span>
                            {row.badge && (
                              <span className="whitespace-nowrap rounded-full border border-manuscript-copper/20 bg-manuscript-copper/10 px-2 py-0.5 font-manuscriptBody text-[10px] font-semibold text-manuscript-copper">
                                {row.badge}
                              </span>
                            )}
                          </span>
                          {row.description && (
                            <span
                              className={`mt-0.5 text-[12px] leading-snug ${
                                isDarkTheme ? "text-[#F4EBDD]/60" : "text-manuscript-inkMuted"
                              }`}
                            >
                              {row.description}
                            </span>
                          )}
                        </span>

                        <ArrowUpRight
                          size={16}
                          className={`shrink-0 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 ${
                            isDarkTheme ? "text-[#F4EBDD]/70" : "text-manuscript-copper"
                          }`}
                        />
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MobileNavigation theme={theme} />
    </>
  );
};