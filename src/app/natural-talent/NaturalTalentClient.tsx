"use client";

import React, { useState, useEffect } from "react";
import {
  AlertCircle,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Compass,
  ExternalLink,
  Headphones,
  Layers,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  Play,
  Quote,
  Users,
  X,
} from "lucide-react";
import "./tokens.css";
import {
  AUDIT_COMPARISON,
  EXTENDED_CLIENT_NAMES,
  IMPACT_METRICS,
  JILL_CREDENTIALS,
  NATURAL_TALENT_CONTACT,
  PARTNER_LOGOS,
  SERVICE_PILLARS,
  TESTIMONIALS,
  type PartnerLogo,
  type ServiceCategory,
} from "./data";

type SectorFilter = "All" | PartnerLogo["sector"];
type TestimonialFilter = "All" | "Executive" | "Leadership Training" | "Transformation";
type JillTab = "story" | "credentials" | "speaking";
type FormStatus = "idle" | "submitting" | "success" | "error";

export default function NaturalTalentClient() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  const [activePillarId, setActivePillarId] = useState<string>(SERVICE_PILLARS[0].id);
  const [sectorFilter, setSectorFilter] = useState<SectorFilter>("All");
  const [showFullRoster, setShowFullRoster] = useState(false);
  const [testimonialFilter, setTestimonialFilter] = useState<TestimonialFilter>("All");
  const [jillTab, setJillTab] = useState<JillTab>("story");

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    position: "",
    email: "",
    service: "Executive Coaching & Mentoring" as ServiceCategory,
    notes: "",
    acceptedPrivacy: false,
  });
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [formErrors, setFormErrors] = useState<string[]>([]);

  const activePillar =
    SERVICE_PILLARS.find((item) => item.id === activePillarId) ?? SERVICE_PILLARS[0];

  const filteredLogos =
    sectorFilter === "All"
      ? PARTNER_LOGOS
      : PARTNER_LOGOS.filter((logo) => logo.sector === sectorFilter);

  const filteredTestimonials =
    testimonialFilter === "All"
      ? TESTIMONIALS
      : TESTIMONIALS.filter((item) => item.category === testimonialFilter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setAuditModalOpen(false);
        setVideoOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const selectServiceAndScroll = (service: ServiceCategory) => {
    setFormData((prev) => ({ ...prev, service }));
    setFormStatus("idle");
    setFormErrors([]);
    document.getElementById("partner-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const watchWelcomeFilm = () => {
    setVideoOpen(true);
    document.getElementById("meet-jill")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: string[] = [];

    if (!formData.name.trim()) errors.push("Please enter your full name.");
    if (!formData.company.trim()) errors.push("Please enter your company.");
    if (!formData.position.trim()) errors.push("Please enter your role or position.");
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.push("Please enter a valid work email address.");
    }
    if (!formData.acceptedPrivacy) {
      errors.push("Please accept the Natural Talent privacy notice.");
    }

    if (errors.length > 0) {
      setFormErrors(errors);
      setFormStatus("error");
      return;
    }

    setFormErrors([]);
    setFormStatus("submitting");
    window.setTimeout(() => setFormStatus("success"), 450);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      company: "",
      position: "",
      email: "",
      service: "Executive Coaching & Mentoring",
      notes: "",
      acceptedPrivacy: false,
    });
    setFormErrors([]);
    setFormStatus("idle");
  };

  return (
    <div
      className="nt-theme min-h-screen bg-white text-[#0B132B] font-sans antialiased"
      style={{ fontFamily: "var(--font-nt-body)" }}
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&display=swap"
      />

      {/* ── NATURAL TALENT BLUE HEADER + STANDARD MENU BAR ──────────────── */}
      <header className="sticky top-0 z-40 bg-[#000E46] border-b border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
          <a
            href="#top"
            className="shrink-0 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8AD4F9] rounded-lg"
            aria-label="Natural Talent Home"
          >
            <img
              src="/assets/natural-talent/logo-natural-talent.svg"
              alt="Natural Talent — Realizing your true potential"
              width={196}
              height={48}
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </a>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-[#E2F1FE]">
            <a href="#top" className="whitespace-nowrap text-[#8AD4F9] hover:text-white transition-colors py-2">Home</a>
            <a href="#impact" className="whitespace-nowrap hover:text-[#8AD4F9] transition-colors py-2">About</a>
            <a href="#meet-jill" className="whitespace-nowrap hover:text-[#8AD4F9] transition-colors py-2">Meet Jill</a>
            <a
              href="#services"
              onClick={() => setActivePillarId("coaching")}
              className="whitespace-nowrap hover:text-[#8AD4F9] transition-colors py-2"
            >
              Coaching
            </a>
            <a
              href="#services"
              onClick={() => setActivePillarId("training")}
              className="whitespace-nowrap hover:text-[#8AD4F9] transition-colors py-2"
            >
              Training
            </a>
            <a
              href="#services"
              onClick={() => setActivePillarId("consultancy")}
              className="whitespace-nowrap hover:text-[#8AD4F9] transition-colors py-2"
            >
              Consultancy
            </a>
            <a href="#knowledge" className="whitespace-nowrap hover:text-[#8AD4F9] transition-colors py-2">Insights</a>
            <a
              href="#partner-form"
              className="whitespace-nowrap px-5 py-2 rounded-full bg-[#8AD4F9] hover:bg-white text-[#00092E] font-bold transition-colors"
            >
              Contact
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="cursor-pointer lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/20 text-white hover:bg-white/10 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8AD4F9]"
          >
            <span>{mobileMenuOpen ? "Close" : "Menu"}</span>
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#00092E] border-t border-white/10 px-5 py-5">
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1 text-base font-medium text-white">
              {[
                { href: "#top", label: "Home", highlight: true },
                { href: "#impact", label: "About" },
                { href: "#meet-jill", label: "Meet Jill" },
                { href: "#services", label: "Coaching", pillar: "coaching" },
                { href: "#services", label: "Training", pillar: "training" },
                { href: "#services", label: "Consultancy", pillar: "consultancy" },
                { href: "#knowledge", label: "Insights" },
                { href: "#partner-form", label: "Contact", cta: true },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    if (item.pillar) setActivePillarId(item.pillar);
                    setMobileMenuOpen(false);
                  }}
                  className={
                    item.cta
                      ? "mt-2 px-4 py-3 rounded-xl bg-[#8AD4F9] hover:bg-white text-[#00092E] text-center font-bold transition-colors"
                      : `px-3 py-2.5 rounded-xl hover:bg-white/10 ${item.highlight ? "text-[#8AD4F9]" : "text-white"}`
                  }
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main id="top">
        {/* ── SECTION 1: CLEAN, BREATHABLE HERO ─────────────────────────────── */}
        <section className="bg-white pt-10 pb-14 lg:pt-14 lg:pb-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              <div className="lg:col-span-6 space-y-7">
                <h1
                  className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-[#000E46] tracking-tight leading-[1.08]"
                  style={{ fontFamily: "var(--font-nt-display)" }}
                >
                  Create Exceptional Leaders &amp; Aligned Teams.
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Executive coaching, leadership development, and talent consultancy led by
                  multi-award-winning coach{" "}
                  <strong className="font-semibold text-[#000E46]">Jill Maidment</strong>—helping
                  global organisations turn leadership potential into measurable commercial performance.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href="#partner-form"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#057A55] hover:bg-[#046C4E] text-white font-semibold text-sm sm:text-base shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#057A55] focus-visible:ring-offset-2"
                  >
                    <span>Book a Discovery Call</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#services"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#000E46] font-semibold text-sm sm:text-base border border-slate-200 transition-colors"
                  >
                    <span>Explore Services</span>
                  </a>
                </div>

                <div className="pt-6 border-t border-slate-100 grid grid-cols-3 gap-6 max-w-lg">
                  <div>
                    <p
                      className="text-2xl sm:text-3xl font-extrabold text-[#000E46]"
                      style={{ fontFamily: "var(--font-nt-display)" }}
                    >
                      23+
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Years expertise</p>
                  </div>
                  <div>
                    <p
                      className="text-2xl sm:text-3xl font-extrabold text-[#000E46]"
                      style={{ fontFamily: "var(--font-nt-display)" }}
                    >
                      12,000+
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Coaching hours</p>
                  </div>
                  <div>
                    <p
                      className="text-2xl sm:text-3xl font-extrabold text-[#057A55]"
                      style={{ fontFamily: "var(--font-nt-display)" }}
                    >
                      100%
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Client satisfaction</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative max-w-xl mx-auto lg:ml-auto">
                  <div className="relative rounded-3xl overflow-hidden bg-[#000E46] aspect-[4/4.2] sm:aspect-[5/4.7] shadow-[0_24px_60px_-24px_rgba(0,14,70,0.25)]">
                    <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full border border-white/10" aria-hidden="true" />
                    <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full border border-[#8AD4F9]/15" aria-hidden="true" />

                    <img
                      src="/assets/natural-talent/jill-cutout.png"
                      alt="Jill Maidment — Founder and CEO of Natural Talent"
                      className="relative z-10 w-full h-full object-contain object-bottom pt-6 px-4"
                    />

                    <div
                      className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#00092E] via-[#00092E]/70 to-transparent z-20"
                      aria-hidden="true"
                    />

                    <div className="absolute bottom-5 left-6 z-30 text-white">
                      <p
                        className="text-lg font-bold leading-tight"
                        style={{ fontFamily: "var(--font-nt-display)" }}
                      >
                        Jill Maidment
                      </p>
                      <p className="text-xs text-[#CBE4FB] mt-0.5">Founder &amp; CEO • Bristol, UK &amp; Global</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={watchWelcomeFilm}
                    className="cursor-pointer sm:absolute sm:-bottom-5 sm:right-5 mt-4 sm:mt-0 z-30 bg-white rounded-2xl border border-slate-200 px-4 py-3 shadow-[0_14px_34px_-12px_rgba(0,14,70,0.18)] flex items-center gap-3 hover:border-[#000E46]/30 transition-colors w-full sm:w-auto"
                  >
                    <span className="w-10 h-10 rounded-full bg-[#000E46] text-white flex items-center justify-center shrink-0">
                      <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                    <span className="text-left">
                      <span className="block text-sm font-bold text-[#000E46]">Watch Jill&apos;s Welcome</span>
                      <span className="block text-xs text-slate-500">Executive overview film</span>
                    </span>
                  </button>

                  <div className="hidden sm:flex absolute top-5 -left-6 z-30 bg-white rounded-2xl border border-slate-200 px-4 py-3 shadow-[0_14px_34px_-12px_rgba(0,14,70,0.16)] items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-[#E6F6F0] text-[#057A55] flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-[#000E46]">IAOTP Top Executive Coach</p>
                      <p className="text-[11px] text-slate-500">2025 &amp; LiveWire 2025/26 Winner</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 2: CLEAN TRUSTED LOGOS STRIP ───────────────────────────── */}
        <section aria-label="Trusted enterprise and public sector partners" className="bg-[#FAFBFD] border-y border-slate-100 py-10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <p className="text-sm font-semibold text-slate-600">
                Trusted by 100+ global brands, universities, and public sector teams
              </p>
              <button
                type="button"
                onClick={() => setShowFullRoster((v) => !v)}
                aria-expanded={showFullRoster}
                className="cursor-pointer self-start sm:self-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#000E46] hover:text-[#4C34BE] transition-colors"
              >
                <span>
                  {showFullRoster ? "Back to compact strip" : "Browse all 27+ partners by sector"}
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${showFullRoster ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {!showFullRoster ? (
              <div className="relative overflow-hidden py-1">
                <div className="nt-marquee-track gap-4" data-paused="false">
                  {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, idx) => (
                    <div
                      key={`${logo.name}-${idx}`}
                      className="shrink-0 w-36 h-16 rounded-xl bg-white border border-slate-200/80 px-3 py-2 flex items-center justify-center"
                      title={logo.name}
                    >
                      <img
                        src={logo.src}
                        alt={logo.name}
                        className={`max-h-9 max-w-[110px] w-auto object-contain mix-blend-multiply ${
                          logo.name === "Just Eat" ? "brightness-125 contrast-150" : ""
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-5 pt-2">
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      "All",
                      "Tech & Digital",
                      "Finance & Professional",
                      "Energy & Transport",
                      "Public & Higher Ed",
                      "Consumer & Industry",
                    ] as SectorFilter[]
                  ).map((sector) => (
                    <button
                      key={sector}
                      type="button"
                      onClick={() => setSectorFilter(sector)}
                      className={`cursor-pointer px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                        sectorFilter === sector
                          ? "bg-[#000E46] text-white border-[#000E46]"
                          : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {sector}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-3">
                  {filteredLogos.map((logo) => (
                    <div
                      key={logo.name}
                      className="rounded-xl bg-white border border-slate-200 p-3 h-16 flex items-center justify-center"
                      title={logo.name}
                    >
                      <img
                        src={logo.src}
                        alt={logo.name}
                        className={`max-h-9 max-w-full w-auto object-contain mix-blend-multiply ${
                          logo.name === "Just Eat" ? "brightness-125 contrast-150" : ""
                        }`}
                      />
                    </div>
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                  <strong className="text-[#000E46]">Additional clients since 2003:</strong>{" "}
                  {EXTENDED_CLIENT_NAMES.join(" • ")}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* ── SECTION 3: CLEAN 3-PILLAR SERVICES ────────────────────────────── */}
        <section id="services" className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-[#000E46] tracking-tight"
                style={{ fontFamily: "var(--font-nt-display)" }}
              >
                Three ways we help leaders and teams thrive
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
                Tailored programs built around your business objectives—select a practice below to
                view modules or request a program brief.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SERVICE_PILLARS.map((pillar) => {
                const isSelected = pillar.id === activePillar.id;
                const Icon =
                  pillar.id === "coaching"
                    ? Compass
                    : pillar.id === "training"
                    ? Users
                    : Layers;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`cursor-pointer text-left rounded-3xl p-7 transition-all border flex flex-col justify-between ${
                      isSelected
                        ? "bg-[#000E46] text-white border-[#000E46] shadow-[0_18px_40px_-16px_rgba(0,14,70,0.3)]"
                        : "bg-[#FAFBFD] text-[#000E46] border-slate-200/80 hover:border-slate-300 hover:bg-white"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span
                          className={`w-11 h-11 rounded-2xl inline-flex items-center justify-center ${
                            isSelected
                              ? "bg-[#8AD4F9] text-[#000E46]"
                              : "bg-white border border-slate-200 text-[#000E46]"
                          }`}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <span
                          className={`text-xs font-bold ${
                            isSelected ? "text-[#8AD4F9]" : "text-slate-400"
                          }`}
                        >
                          {pillar.number}
                        </span>
                      </div>
                      <h3
                        className="text-xl font-bold"
                        style={{ fontFamily: "var(--font-nt-display)" }}
                      >
                        {pillar.shortTitle}
                      </h3>
                      <p
                        className={`mt-2.5 text-sm leading-relaxed ${
                          isSelected ? "text-[#CBE4FB]" : "text-slate-600"
                        }`}
                      >
                        {pillar.tagline}
                      </p>
                    </div>
                    <div
                      className={`mt-6 pt-4 border-t flex items-center justify-between text-xs font-semibold ${
                        isSelected
                          ? "border-white/15 text-white"
                          : "border-slate-200/80 text-[#000E46]"
                      }`}
                    >
                      <span>{isSelected ? "Selected practice" : "View modules"}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 rounded-3xl bg-[#FAFBFD] border border-slate-200/80 p-6 sm:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <h3
                    className="text-2xl font-bold text-[#000E46]"
                    style={{ fontFamily: "var(--font-nt-display)" }}
                  >
                    {activePillar.title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                    {activePillar.subServices.slice(0, 3).map((sub) => (
                      <div
                        key={sub.name}
                        className="rounded-2xl bg-white border border-slate-200/80 p-4 text-sm font-medium text-[#000E46] leading-snug"
                      >
                        {sub.name}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-slate-200 lg:pl-8">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Key Outcomes
                  </p>
                  <ul className="space-y-2.5">
                    {activePillar.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#057A55] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => selectServiceAndScroll(activePillar.formOption)}
                    className="cursor-pointer mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#057A55] hover:bg-[#046C4E] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Request {activePillar.shortTitle} Brief</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 4: MEASURABLE OUTCOMES ────────────────────────────────── */}
        <section id="impact" className="bg-[#000E46] text-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
                style={{ fontFamily: "var(--font-nt-display)" }}
              >
                Results backed by 23 years of measurable impact
              </h2>
              <p className="mt-3 text-base text-[#CBE4FB] leading-relaxed">
                Every engagement combines commercial boardroom fluency with validated psychometrics
                and practical execution—without academic fluff.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {IMPACT_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl bg-white/5 border border-white/10 p-6"
                >
                  <p
                    className="text-3xl sm:text-4xl font-extrabold text-[#8AD4F9]"
                    style={{ fontFamily: "var(--font-nt-display)" }}
                  >
                    {metric.value}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white mt-2">{metric.label}</p>
                  <p className="text-xs sm:text-sm text-[#CBE4FB] mt-1.5 leading-relaxed">
                    {metric.context}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION 5: MEET JILL MAIDMENT & VIDEO ─────────────────────────── */}
        <section id="meet-jill" className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <h2
                    className="text-3xl sm:text-4xl font-extrabold text-[#000E46] tracking-tight"
                    style={{ fontFamily: "var(--font-nt-display)" }}
                  >
                    Meet Jill Maidment
                  </h2>
                  <p className="mt-2 text-base font-medium text-slate-600">
                    Founder &amp; CEO • 15+ years commercial leadership before founding Natural Talent in 2003
                  </p>
                </div>

                <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-full bg-slate-100" role="tablist" aria-label="Jill Maidment profile tabs">
                  {(
                    [
                      { id: "story", label: "Story" },
                      { id: "credentials", label: "Awards & Pedigree" },
                      { id: "speaking", label: "Speaking" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={jillTab === tab.id}
                      onClick={() => setJillTab(tab.id)}
                      className={`cursor-pointer px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                        jillTab === tab.id
                          ? "bg-[#000E46] text-white"
                          : "text-slate-600 hover:text-[#000E46]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {jillTab === "story" && (
                  <p className="text-base text-slate-600 leading-relaxed">
                    “I started Natural Talent in 2003 to enable leaders, managers, and their teams
                    to realize their true potential. Today, supported by experienced Associate
                    Consultants, we partner with global brands and public institutions to deliver
                    lasting performance improvement.”
                  </p>
                )}

                {jillTab === "credentials" && (
                  <div className="space-y-3 text-sm text-slate-700">
                    <p>
                      <strong className="text-[#000E46]">Awards:</strong>{" "}
                      {JILL_CREDENTIALS.awards.join(" • ")}
                    </p>
                    <p>
                      <strong className="text-[#000E46]">Prior Senior Roles:</strong>{" "}
                      {JILL_CREDENTIALS.priorBrands.join(", ")}
                    </p>
                  </div>
                )}

                {jillTab === "speaking" && (
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Keynote speaker across {JILL_CREDENTIALS.speakingLocations.join(", ")} on{" "}
                    {JILL_CREDENTIALS.speakingTopics.slice(0, 4).join(", ")}.
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => selectServiceAndScroll("Executive Coaching & Mentoring")}
                    className="cursor-pointer inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#000E46] hover:bg-[#0B1F66] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Speak with Jill</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={NATURAL_TALENT_CONTACT.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-[#000E46] transition-colors"
                  >
                    <svg className="w-4 h-4 text-[#0A66C2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-3xl border border-slate-200 bg-[#000E46] overflow-hidden shadow-[0_20px_50px_-24px_rgba(0,14,70,0.22)]">
                  {!videoOpen ? (
                    <div className="relative aspect-video group bg-[#000E46]">
                      <img
                        src="/assets/natural-talent/video-thumb-jill.jpg"
                        alt="Jill Maidment presenting Natural Talent Executive and Career Coaching overview video"
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#00092E]/90 via-[#000E46]/45 to-transparent" aria-hidden="true" />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full bg-[#000E46]/85 backdrop-blur-sm text-xs font-semibold text-white border border-white/15">
                          1:21 Overview
                        </span>
                      </div>
                      <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-end text-white">
                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => setVideoOpen(true)}
                            aria-label="Play welcome video from Jill Maidment"
                            className="cursor-pointer w-14 h-14 rounded-full bg-[#8AD4F9] hover:bg-white text-[#00092E] flex items-center justify-center shadow-lg transition-all hover:scale-105 shrink-0"
                          >
                            <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                          </button>
                          <div>
                            <p
                              className="text-base sm:text-lg font-bold leading-snug"
                              style={{ fontFamily: "var(--font-nt-display)" }}
                            >
                              CEO Welcome Film
                            </p>
                            <p className="text-xs sm:text-sm text-[#E2F1FE]">
                              Watch Jill Maidment introduce Natural Talent
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="relative aspect-video bg-black">
                        <iframe
                          src={NATURAL_TALENT_CONTACT.youtubeEmbedUrl}
                          title="Natural Talent Executive and Career Coaching Introduction by Jill Maidment"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full border-0"
                        />
                      </div>
                      <div className="px-6 py-3 bg-[#00092E] flex items-center justify-between text-xs text-[#CBE4FB]">
                        <span>Natural Talent — Jill Maidment</span>
                        <button
                          type="button"
                          onClick={() => setVideoOpen(false)}
                          className="cursor-pointer text-[#8AD4F9] hover:text-white font-semibold"
                        >
                          Close Video
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 6: CLIENT VOICES ──────────────────────────────────────── */}
        <section id="testimonials" className="py-16 lg:py-24 bg-[#EEF7FE] border-y border-[#D5ECFC]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <h2
                  className="text-3xl sm:text-4xl font-extrabold text-[#000E46] tracking-tight"
                  style={{ fontFamily: "var(--font-nt-display)" }}
                >
                  Client Voices
                </h2>
                <p className="mt-2 text-base text-slate-700">
                  Verified feedback from CEOs, HR Directors, and senior leaders.
                </p>
              </div>
              <div className="flex flex-wrap md:flex-nowrap md:shrink-0 gap-2" role="group" aria-label="Filter testimonials by category">
                {(["All", "Executive", "Leadership Training", "Transformation"] as TestimonialFilter[]).map(
                  (category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setTestimonialFilter(category)}
                      className={`cursor-pointer px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                        testimonialFilter === category
                          ? "bg-[#000E46] text-white border-[#000E46]"
                          : "bg-white text-[#000E46] border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {category === "Leadership Training" ? "Leadership" : category}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredTestimonials.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-3xl border border-[#D5ECFC] p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <Quote className="w-5 h-5 text-[#4C34BE]" aria-hidden="true" />
                      {item.highlightMetric && (
                        <span className="px-3 py-1 rounded-full bg-[#E6F6F0] text-[#057A55] text-xs font-bold">
                          {item.highlightMetric}
                        </span>
                      )}
                    </div>
                    <blockquote className="text-base text-[#0B132B] font-medium leading-relaxed">
                      “{item.quote}”
                    </blockquote>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <p className="text-sm font-bold text-[#000E46]">{item.author}</p>
                    <p className="text-xs text-slate-500">{item.context}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION 7: KNOWLEDGE ON DEMAND ────────────────────────────────── */}
        <section id="knowledge" className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="rounded-3xl bg-[#000E46] text-white overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 p-8 sm:p-12 space-y-6">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#8AD4F9]">
                    <Headphones className="w-4 h-4" aria-hidden="true" />
                    <span>Published Author on Bookboon</span>
                  </span>
                  <h2
                    className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight"
                    style={{ fontFamily: "var(--font-nt-display)" }}
                  >
                    Knowledge on Demand — Audio Talks &amp; E-Books
                  </h2>
                  <p className="text-base text-[#CBE4FB] leading-relaxed max-w-xl">
                    Practical audio talks and e-books covering Leading through Change, Hybrid
                    Leadership, Stakeholder Management, Strategy Alignment, and Remote Team Management.
                  </p>
                  <div className="pt-1">
                    <a
                      href={NATURAL_TALENT_CONTACT.bookboonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#8AD4F9] hover:bg-white text-[#00092E] font-bold text-sm transition-colors"
                    >
                      <span>Explore Bookboon Library</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <div className="lg:col-span-5 flex justify-center lg:justify-end px-6 pt-4 lg:pt-8 self-end">
                  <img
                    src="/assets/natural-talent/jill-cutout.png"
                    alt="Jill Maidment, Bookboon Author"
                    className="w-64 sm:w-72 lg:w-80 h-auto object-contain object-bottom"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 8: CLEAN PARTNERSHIP FORM ─────────────────────────────── */}
        <section id="partner-form" className="py-16 lg:py-24 bg-[#FAFBFD] border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h2
                    className="text-3xl sm:text-4xl font-extrabold text-[#000E46] tracking-tight"
                    style={{ fontFamily: "var(--font-nt-display)" }}
                  >
                    Let&apos;s Partner
                  </h2>
                  <p className="mt-3 text-base text-slate-600 leading-relaxed">
                    Start a confidential conversation with Jill Maidment about Executive Coaching,
                    Leadership Development, 360° Assessments, or Organisational Transformation.
                  </p>
                </div>

                <div className="space-y-4 text-sm text-slate-700 pt-2">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#000E46] shrink-0 mt-1" aria-hidden="true" />
                    <span>{NATURAL_TALENT_CONTACT.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#000E46] shrink-0" aria-hidden="true" />
                    <a href={NATURAL_TALENT_CONTACT.emailHref} className="font-medium hover:text-[#4C34BE]">
                      {NATURAL_TALENT_CONTACT.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#000E46] shrink-0" aria-hidden="true" />
                    <a href={NATURAL_TALENT_CONTACT.phoneHref} className="font-medium hover:text-[#4C34BE]">
                      {NATURAL_TALENT_CONTACT.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-[0_20px_50px_-24px_rgba(0,14,70,0.1)]">
                  {formStatus === "success" ? (
                    <div className="py-8 text-center space-y-4">
                      <div className="w-14 h-14 rounded-full bg-[#E6F6F0] text-[#057A55] flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                      </div>
                      <h3
                        className="text-2xl font-bold text-[#000E46]"
                        style={{ fontFamily: "var(--font-nt-display)" }}
                      >
                        Discovery Request Prepared
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
                        Thank you, <strong className="text-[#000E46]">{formData.name}</strong>. Your
                        enquiry for <strong>{formData.service}</strong> is ready to send.
                      </p>
                      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                        <a
                          href={`mailto:${NATURAL_TALENT_CONTACT.email}?subject=${encodeURIComponent(
                            `Natural Talent Enquiry: ${formData.service} — ${formData.company}`
                          )}&body=${encodeURIComponent(
                            `Name: ${formData.name}\nRole: ${formData.position}\nCompany: ${formData.company}\n\nNotes:\n${formData.notes}`
                          )}`}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#000E46] hover:bg-[#0B1F66] text-white font-semibold text-sm transition-colors"
                        >
                          <Mail className="w-4 h-4" aria-hidden="true" />
                          <span>Send to {NATURAL_TALENT_CONTACT.email}</span>
                        </a>
                        <button
                          type="button"
                          onClick={resetForm}
                          className="cursor-pointer px-5 py-3 rounded-full border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-[#000E46]"
                        >
                          Send Another
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} noValidate className="space-y-5">
                      {formStatus === "error" && formErrors.length > 0 && (
                        <div
                          role="alert"
                          className="rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-900 space-y-1"
                        >
                          <div className="flex items-center gap-2 font-bold">
                            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>Please complete the required fields:</span>
                          </div>
                          <ul className="list-disc pl-5 text-xs space-y-0.5">
                            {formErrors.map((err) => (
                              <li key={err}>{err}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="nt-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Full Name *
                          </label>
                          <input
                            id="nt-name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                            placeholder="Sarah Jenkins"
                            className="w-full rounded-xl bg-[#FAFBFD] text-[#0B132B] px-4 py-3 text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#000E46] focus:bg-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="nt-company" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Company *
                          </label>
                          <input
                            id="nt-company"
                            type="text"
                            required
                            value={formData.company}
                            onChange={(e) => setFormData((p) => ({ ...p, company: e.target.value }))}
                            placeholder="Acme UK Ltd"
                            className="w-full rounded-xl bg-[#FAFBFD] text-[#0B132B] px-4 py-3 text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#000E46] focus:bg-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="nt-position" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Role / Position *
                          </label>
                          <input
                            id="nt-position"
                            type="text"
                            required
                            value={formData.position}
                            onChange={(e) => setFormData((p) => ({ ...p, position: e.target.value }))}
                            placeholder="HR Director / CEO"
                            className="w-full rounded-xl bg-[#FAFBFD] text-[#0B132B] px-4 py-3 text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#000E46] focus:bg-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="nt-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Work Email *
                          </label>
                          <input
                            id="nt-email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                            placeholder="name@company.com"
                            className="w-full rounded-xl bg-[#FAFBFD] text-[#0B132B] px-4 py-3 text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#000E46] focus:bg-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="nt-service" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Area of Interest
                        </label>
                        <select
                          id="nt-service"
                          value={formData.service}
                          onChange={(e) =>
                            setFormData((p) => ({ ...p, service: e.target.value as ServiceCategory }))
                          }
                          className="w-full rounded-xl bg-[#FAFBFD] text-[#0B132B] px-4 py-3 text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#000E46] focus:bg-white"
                        >
                          <option value="Executive Coaching & Mentoring">Executive Coaching &amp; Mentoring</option>
                          <option value="Leadership & Management Training">Leadership &amp; Management Training</option>
                          <option value="Talent Assessments & 360° Feedback">Talent Assessments &amp; 360° Feedback</option>
                          <option value="Career Transition & Outplacement">Career Transition &amp; Outplacement</option>
                          <option value="Organisational Transformation & M&A">Organisational Transformation &amp; M&amp;A</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="nt-notes" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Notes (Optional)
                        </label>
                        <textarea
                          id="nt-notes"
                          rows={3}
                          value={formData.notes}
                          onChange={(e) => setFormData((p) => ({ ...p, notes: e.target.value }))}
                          placeholder="Briefly share your goals or timeline..."
                          className="w-full rounded-xl bg-[#FAFBFD] text-[#0B132B] px-4 py-3 text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#000E46] focus:bg-white"
                        />
                      </div>

                      <div className="flex items-start gap-3">
                        <input
                          id="nt-privacy"
                          type="checkbox"
                          checked={formData.acceptedPrivacy}
                          onChange={(e) =>
                            setFormData((p) => ({ ...p, acceptedPrivacy: e.target.checked }))
                          }
                          className="mt-1 w-4 h-4 rounded border-slate-300 text-[#057A55] focus:ring-[#057A55]"
                        />
                        <label htmlFor="nt-privacy" className="text-xs text-slate-600 leading-relaxed cursor-pointer">
                          I accept the Natural Talent{" "}
                          <a
                            href="https://www.natural-talent.com/privacy-and-cookie-notice"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline text-[#000E46]"
                          >
                            Privacy and Cookie Notice
                          </a>
                          . *
                        </label>
                      </div>

                      <button
                        type="submit"
                        disabled={formStatus === "submitting"}
                        className="cursor-pointer inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#057A55] hover:bg-[#046C4E] disabled:opacity-60 text-white font-semibold text-sm sm:text-base transition-colors shadow-sm"
                      >
                        {formStatus === "submitting" ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                            <span>Preparing...</span>
                          </>
                        ) : (
                          <>
                            <span>Request Discovery Call</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── CLEAN FOOTER ──────────────────────────────────────────────────── */}
      <footer className="bg-[#00092E] text-[#CBE4FB] py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <img
              src="/assets/natural-talent/logo-natural-talent.svg"
              alt="Natural Talent"
              width={180}
              height={44}
              className="h-10 w-auto object-contain"
            />
            <p className="text-xs text-slate-400 mt-2">{NATURAL_TALENT_CONTACT.address}</p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
            <a href={NATURAL_TALENT_CONTACT.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#8AD4F9]">LinkedIn</a>
            <a href={NATURAL_TALENT_CONTACT.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-[#8AD4F9]">Instagram</a>
            <a href={NATURAL_TALENT_CONTACT.social.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-[#8AD4F9]">X</a>
            <a href={NATURAL_TALENT_CONTACT.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-[#8AD4F9]">Facebook</a>
            <a href="https://www.natural-talent.com/privacy-and-cookie-notice" target="_blank" rel="noopener noreferrer" className="hover:text-[#8AD4F9]">Privacy Notice</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>© 2003–2026 Natural Talent.</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setAuditModalOpen(true)}
              className="cursor-pointer text-[#8AD4F9] hover:underline"
            >
              View Redesign Audit Notes
            </button>
            <span>•</span>
            <span>
              Demo concept by{" "}
              <a
                href={NATURAL_TALENT_CONTACT.miskatPortfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:underline"
              >
                Miskat Hossain
              </a>
            </span>
          </div>
        </div>
      </footer>

      {/* ── MODAL: SITE AUDIT & REDESIGN NOTES ────────────────────────────── */}
      {auditModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="audit-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        >
          <div className="bg-white text-[#0B132B] rounded-2xl border border-slate-200 max-w-3xl w-full max-h-[88vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-[#000E46] text-white px-6 py-4 flex items-center justify-between gap-4">
              <div>
                <h3
                  id="audit-modal-title"
                  className="text-lg font-bold"
                  style={{ fontFamily: "var(--font-nt-display)" }}
                >
                  Natural Talent — Site Audit &amp; Redesign Notes
                </h3>
                <p className="text-xs text-[#8AD4F9]">
                  Prepared by Miskat Hossain based on natural-talent.com
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAuditModalOpen(false)}
                aria-label="Close site audit modal"
                className="cursor-pointer p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              {AUDIT_COMPARISON.map((row) => (
                <div
                  key={row.area}
                  className="rounded-xl border border-slate-200 bg-[#FAFBFD] p-4 space-y-2.5"
                >
                  <p className="text-sm font-bold text-[#000E46]">{row.area}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                    <div className="rounded-lg bg-red-50 border border-red-200/70 p-3 text-red-950">
                      <span className="block font-bold text-red-800 mb-1">Before</span>
                      <p className="leading-relaxed">{row.beforeIssue}</p>
                    </div>
                    <div className="rounded-lg bg-[#E6F6F0] border border-[#057A55]/25 p-3 text-emerald-950">
                      <span className="block font-bold text-[#046C4E] mb-1">After (Redesigned)</span>
                      <p className="leading-relaxed">{row.afterSolution}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
