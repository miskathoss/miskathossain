"use client";

import React, { useState, useEffect } from "react";
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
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
  Quote,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import "./tokens.css";
import {
  ACCREDITATIONS,
  AUDIT_COMPARISON,
  FOUNDER_TABS,
  IMPACT_METRICS,
  PARTNER_LOGOS,
  PRACTICE_PILLARS,
  TESTIMONIALS,
  THINKBEING_CONTACT,
  THOUGHT_ARTICLES,
  type PartnerLogo,
  type ThinkBeingService,
} from "./data";

type SectorFilter = "All" | PartnerLogo["sector"];
type TestimonialFilter = "All" | "Executive & Founders" | "1:1 Coaching";
type FounderTab = "story" | "credentials" | "values";
type FormStatus = "idle" | "submitting" | "success" | "error";

export default function ThinkBeingClient() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [auditModalOpen, setAuditModalOpen] = useState(false);

  const [activePillarId, setActivePillarId] = useState<string>(PRACTICE_PILLARS[0].id);
  const [sectorFilter, setSectorFilter] = useState<SectorFilter>("All");
  const [showFullRoster, setShowFullRoster] = useState(false);
  const [testimonialFilter, setTestimonialFilter] = useState<TestimonialFilter>("All");
  const [founderTab, setFounderTab] = useState<FounderTab>("story");

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    position: "",
    email: "",
    service: "1-to-1 Executive & Leadership Coaching" as ThinkBeingService,
    notes: "",
  });
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [formErrors, setFormErrors] = useState<string[]>([]);

  const activePillar =
    PRACTICE_PILLARS.find((item) => item.id === activePillarId) ?? PRACTICE_PILLARS[0];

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
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const selectServiceAndScroll = (service: ThinkBeingService) => {
    setFormData((prev) => ({ ...prev, service }));
    setFormStatus("idle");
    setFormErrors([]);
    document.getElementById("connect-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: string[] = [];

    if (!formData.name.trim()) errors.push("Please enter your full name.");
    if (!formData.company.trim()) errors.push("Please enter your organisation.");
    if (!formData.position.trim()) errors.push("Please enter your role or position.");
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.push("Please enter a valid work email address.");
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
      service: "1-to-1 Executive & Leadership Coaching",
      notes: "",
    });
    setFormErrors([]);
    setFormStatus("idle");
  };

  return (
    <div
      className="tb-theme min-h-screen bg-white text-[#161B0B] font-sans antialiased"
      style={{ fontFamily: "var(--font-tb-body)" }}
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Mulish:wght@400;500;600;700;800&display=swap"
      />

      {/* ── BOTANICAL OLIVE HEADER + ORIGINAL THINK BEING LOGO ──────────────── */}
      <header className="sticky top-0 z-40 bg-[#2E3814] border-b border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
          <a
            href="#top"
            className="shrink-0 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6ECAD] rounded-lg py-1"
            aria-label="Think Being Home"
          >
            <img
              src="/assets/thinkbeing/logo-thinkbeing-white.png"
              alt="Think Being®"
              width={118}
              height={46}
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-[#E5EBD4]"
          >
            <a href="#top" className="whitespace-nowrap text-[#E6ECAD] hover:text-white transition-colors py-2">
              Home
            </a>
            <a
              href="#services"
              onClick={() => setActivePillarId("coaching")}
              className="whitespace-nowrap hover:text-[#E6ECAD] transition-colors py-2"
            >
              Coaching
            </a>
            <a
              href="#services"
              onClick={() => setActivePillarId("consulting")}
              className="whitespace-nowrap hover:text-[#E6ECAD] transition-colors py-2"
            >
              Consulting
            </a>
            <a href="#partners" className="whitespace-nowrap hover:text-[#E6ECAD] transition-colors py-2">
              Partners
            </a>
            <a href="#meet-kirsty" className="whitespace-nowrap hover:text-[#E6ECAD] transition-colors py-2">
              Founder
            </a>
            <a href="#testimonials" className="whitespace-nowrap hover:text-[#E6ECAD] transition-colors py-2">
              Client Voices
            </a>
            <a href="#thoughts" className="whitespace-nowrap hover:text-[#E6ECAD] transition-colors py-2">
              Thoughts
            </a>
            <a
              href="#connect-form"
              className="whitespace-nowrap px-5 py-2 rounded-full bg-[#E6ECAD] hover:bg-white text-[#1F260C] font-bold transition-colors"
            >
              Connect
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="cursor-pointer lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/20 text-white hover:bg-white/10 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6ECAD]"
          >
            <span>{mobileMenuOpen ? "Close" : "Menu"}</span>
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#1F260C] border-t border-white/10 px-5 py-5">
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1 text-base font-medium text-white">
              {[
                { href: "#top", label: "Home", highlight: true },
                { href: "#services", label: "Executive Coaching", pillar: "coaching" },
                { href: "#services", label: "Culture Consulting", pillar: "consulting" },
                { href: "#services", label: "Mentor Coaching & Education", pillar: "mentoring" },
                { href: "#partners", label: "Partner Organisations" },
                { href: "#meet-kirsty", label: "Meet Kirsty Knowles" },
                { href: "#testimonials", label: "Client Voices" },
                { href: "#thoughts", label: "Book & Thoughts" },
                { href: "#connect-form", label: "Book 30-Min Call", cta: true },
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
                      ? "mt-2 px-4 py-3 rounded-xl bg-[#E6ECAD] hover:bg-white text-[#1F260C] text-center font-bold transition-colors"
                      : `px-3 py-2.5 rounded-xl hover:bg-white/10 ${item.highlight ? "text-[#E6ECAD]" : "text-white"}`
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
                  className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-[#2E3814] tracking-tight leading-[1.08]"
                  style={{ fontFamily: "var(--font-tb-display)" }}
                >
                  Cultivate Change &amp; Development with Humanity.
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  1:1 executive coaching, team facilitation, and workplace culture consulting led by{" "}
                  <strong className="font-semibold text-[#2E3814]">Kirsty Knowles</strong> (ICF PCC
                  &amp; EMCC Senior Practitioner) — helping leaders and organisations thrive in parallel.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <a
                    href="#connect-form"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#2E3814] hover:bg-[#465422] text-white font-semibold text-sm sm:text-base shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#667538] focus-visible:ring-offset-2"
                  >
                    <span>Book a 30-Min Call</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#services"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white hover:bg-[#FAFBF7] text-[#2E3814] font-semibold text-sm sm:text-base border border-slate-200 transition-colors"
                  >
                    <span>Explore Coaching &amp; Consulting</span>
                  </a>
                </div>

                <div className="pt-6 border-t border-slate-100 grid grid-cols-3 gap-6 max-w-lg">
                  <div>
                    <p
                      className="text-2xl sm:text-3xl font-extrabold text-[#2E3814]"
                      style={{ fontFamily: "var(--font-tb-display)" }}
                    >
                      25 Yrs
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Headship &amp; Ed</p>
                  </div>
                  <div>
                    <p
                      className="text-2xl sm:text-3xl font-extrabold text-[#2E3814]"
                      style={{ fontFamily: "var(--font-tb-display)" }}
                    >
                      ICF PCC
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">&amp; EMCC Accredited</p>
                  </div>
                  <div>
                    <p
                      className="text-2xl sm:text-3xl font-extrabold text-[#667538]"
                      style={{ fontFamily: "var(--font-tb-display)" }}
                    >
                      +30%
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Climate uplift</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative max-w-xl mx-auto lg:ml-auto">
                  <div className="relative rounded-3xl overflow-hidden bg-[#2E3814] aspect-[4/4] sm:aspect-[5/4.4] shadow-[0_24px_60px_-24px_rgba(46,56,20,0.28)]">
                    <img
                      src="/assets/thinkbeing/kirsty-portrait.jpg"
                      alt="Kirsty Knowles — Founder and Principal Coach at Think Being®"
                      className="w-full h-full object-cover object-top"
                    />

                    <div
                      className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1F260C]/95 via-[#1F260C]/60 to-transparent z-20"
                      aria-hidden="true"
                    />

                    <div className="absolute bottom-5 left-6 z-30 text-white max-w-[50%]">
                      <p
                        className="text-lg font-bold leading-tight"
                        style={{ fontFamily: "var(--font-tb-display)" }}
                      >
                        Kirsty Knowles
                      </p>
                      <p className="text-xs text-[#E5EBD4] mt-0.5">Founder • London, UK</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => selectServiceAndScroll("1-to-1 Executive & Leadership Coaching")}
                    className="cursor-pointer sm:absolute sm:-bottom-5 sm:right-5 mt-4 sm:mt-0 z-30 bg-white rounded-2xl border border-slate-200 px-4 py-3 shadow-[0_14px_34px_-12px_rgba(46,56,20,0.18)] flex items-center gap-3 hover:border-[#2E3814]/30 transition-colors w-full sm:w-auto"
                  >
                    <span className="w-10 h-10 rounded-full bg-[#2E3814] text-[#E6ECAD] flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="text-left">
                      <span className="block text-sm font-bold text-[#2E3814]">Free 30-Min Call</span>
                      <span className="block text-xs text-slate-500">Confidential alignment chat</span>
                    </span>
                  </button>

                  <div className="hidden sm:flex absolute top-5 -left-6 z-30 bg-white rounded-2xl border border-slate-200 px-4 py-3 shadow-[0_14px_34px_-12px_rgba(46,56,20,0.16)] items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-[#F3F5EC] text-[#2E3814] flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-[#2E3814]">Henley Business School</p>
                      <p className="text-[11px] text-slate-500">Double PG Distinction</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 2: CLEAN TRUSTED ORGANISATIONS STRIP ──────────────────── */}
        <section id="partners" aria-label="Trusted partner organisations" className="bg-[#FAFBF7] border-y border-slate-100 py-10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <p className="text-sm font-semibold text-slate-700">
                Trusted across NHS, Education Trusts, Startups, Charities &amp; Global Teams
              </p>
              <button
                type="button"
                onClick={() => setShowFullRoster((v) => !v)}
                aria-expanded={showFullRoster}
                className="cursor-pointer self-start sm:self-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E3814] hover:text-[#667538] transition-colors"
              >
                <span>
                  {showFullRoster ? "Back to compact strip" : "Browse all 17 partner organisations"}
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${showFullRoster ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {!showFullRoster ? (
              <div className="relative overflow-hidden py-1">
                <div className="tb-marquee-track gap-4" data-paused="false">
                  {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, idx) => (
                    <div
                      key={`${logo.name}-${idx}`}
                      className="shrink-0 w-36 h-16 rounded-xl bg-white border border-slate-200/80 px-3 py-2 flex items-center justify-center"
                      title={logo.name}
                    >
                      <img
                        src={logo.src}
                        alt={logo.name}
                        className="max-h-9 max-w-[112px] w-auto object-contain"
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
                      "Public & Health",
                      "Education & Heads",
                      "Business & Impact",
                    ] as SectorFilter[]
                  ).map((sector) => (
                    <button
                      key={sector}
                      type="button"
                      onClick={() => setSectorFilter(sector)}
                      className={`cursor-pointer px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                        sectorFilter === sector
                          ? "bg-[#2E3814] text-white border-[#2E3814]"
                          : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {sector}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
                  {filteredLogos.map((logo) => (
                    <div
                      key={logo.name}
                      className="rounded-xl bg-white border border-slate-200 p-3 h-16 flex items-center justify-center"
                      title={logo.name}
                    >
                      <img
                        src={logo.src}
                        alt={logo.name}
                        className="max-h-9 max-w-full w-auto object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ── SECTION 3: CLEAN 3-PILLAR PRACTICE EXPLORER ─────────────────────── */}
        <section id="services" className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-[#2E3814] tracking-tight"
                style={{ fontFamily: "var(--font-tb-display)" }}
              >
                Explore mindset, leadership &amp; workplace culture
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
                With congruence, unconditional positive regard, and confidentiality, fresh
                possibilities emerge—select how we can work together below.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PRACTICE_PILLARS.map((pillar) => {
                const isSelected = pillar.id === activePillar.id;
                const Icon =
                  pillar.id === "coaching"
                    ? Compass
                    : pillar.id === "consulting"
                    ? Layers
                    : Users;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`cursor-pointer text-left rounded-3xl p-7 transition-all border flex flex-col justify-between ${
                      isSelected
                        ? "bg-[#2E3814] text-white border-[#2E3814] shadow-[0_18px_40px_-16px_rgba(46,56,20,0.32)]"
                        : "bg-[#FAFBF7] text-[#2E3814] border-slate-200/80 hover:border-slate-300 hover:bg-white"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span
                          className={`w-11 h-11 rounded-2xl inline-flex items-center justify-center ${
                            isSelected
                              ? "bg-[#E6ECAD] text-[#1F260C]"
                              : "bg-white border border-slate-200 text-[#2E3814]"
                          }`}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <span
                          className={`text-xs font-bold ${
                            isSelected ? "text-[#E6ECAD]" : "text-slate-400"
                          }`}
                        >
                          {pillar.number}
                        </span>
                      </div>
                      <h3
                        className="text-xl font-bold"
                        style={{ fontFamily: "var(--font-tb-display)" }}
                      >
                        {pillar.shortTitle}
                      </h3>
                      <p
                        className={`mt-2.5 text-sm leading-relaxed ${
                          isSelected ? "text-[#E5EBD4]" : "text-slate-600"
                        }`}
                      >
                        {pillar.tagline}
                      </p>
                    </div>
                    <div
                      className={`mt-6 pt-4 border-t flex items-center justify-between text-xs font-semibold ${
                        isSelected
                          ? "border-white/15 text-[#E6ECAD]"
                          : "border-slate-200/80 text-[#2E3814]"
                      }`}
                    >
                      <span>{isSelected ? "Selected practice" : "View approach"}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 rounded-3xl bg-[#FAFBF7] border border-slate-200/80 p-6 sm:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <h3
                    className="text-2xl font-bold text-[#2E3814]"
                    style={{ fontFamily: "var(--font-tb-display)" }}
                  >
                    {activePillar.title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                    {activePillar.highlights.map((item) => (
                      <div
                        key={item.name}
                        className="rounded-2xl bg-white border border-slate-200/80 p-4 space-y-1.5"
                      >
                        <p className="text-sm font-bold text-[#2E3814] leading-snug">{item.name}</p>
                        <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-slate-200 lg:pl-8">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    What Changes
                  </p>
                  <ul className="space-y-2.5">
                    {activePillar.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#667538] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => selectServiceAndScroll(activePillar.formOption)}
                    className="cursor-pointer mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2E3814] hover:bg-[#465422] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Enquire About {activePillar.shortTitle}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 4: EVIDENCE & CREDIBILITY BAND (DEEP OLIVE) ─────────────── */}
        <section id="impact" className="bg-[#2E3814] text-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
                style={{ fontFamily: "var(--font-tb-display)" }}
              >
                Human sustainability backed by research &amp; accreditation
              </h2>
              <p className="mt-3 text-base text-[#E5EBD4] leading-relaxed">
                With 82% of employees reporting leaders feel uninspiring, Think Being® builds
                coaching-led climates where people and business performance flourish together.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {IMPACT_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl bg-white/5 border border-white/10 p-6"
                >
                  <p
                    className="text-3xl sm:text-4xl font-extrabold text-[#E6ECAD]"
                    style={{ fontFamily: "var(--font-tb-display)" }}
                  >
                    {metric.value}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white mt-2">{metric.label}</p>
                  <p className="text-xs sm:text-sm text-[#E5EBD4] mt-1.5 leading-relaxed">
                    {metric.context}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION 5: MEET KIRSTY KNOWLES, ACCREDITATIONS & PODCAST ───────── */}
        <section id="meet-kirsty" className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <h2
                    className="text-3xl sm:text-4xl font-extrabold text-[#2E3814] tracking-tight"
                    style={{ fontFamily: "var(--font-tb-display)" }}
                  >
                    Meet Kirsty Knowles
                  </h2>
                  <p className="mt-2 text-base font-medium text-slate-600">
                    Founder &amp; Accredited Executive Coach • ICF UK Board Director • Founded 2020
                  </p>
                </div>

                <div
                  className="inline-flex flex-wrap gap-1.5 p-1 rounded-full bg-slate-100"
                  role="tablist"
                  aria-label="Kirsty Knowles background tabs"
                >
                  {(
                    [
                      { id: "story", label: "Story" },
                      { id: "credentials", label: "Henley & ICF/EMCC" },
                      { id: "values", label: "Values & IDE" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={founderTab === tab.id}
                      onClick={() => setFounderTab(tab.id)}
                      className={`cursor-pointer px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                        founderTab === tab.id
                          ? "bg-[#2E3814] text-white"
                          : "text-slate-600 hover:text-[#2E3814]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {founderTab === "story" && (
                  <p className="text-base text-slate-600 leading-relaxed">
                    “{FOUNDER_TABS.story}”
                  </p>
                )}

                {founderTab === "credentials" && (
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {FOUNDER_TABS.credentials.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#667538] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {founderTab === "values" && (
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {FOUNDER_TABS.values.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#667538] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => selectServiceAndScroll("1-to-1 Executive & Leadership Coaching")}
                    className="cursor-pointer inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2E3814] hover:bg-[#465422] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Speak with Kirsty</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={THINKBEING_CONTACT.social.founderLinkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-[#2E3814] transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-5">
                <div className="relative rounded-3xl overflow-hidden bg-[#2E3814] border border-slate-200 shadow-[0_20px_50px_-24px_rgba(46,56,20,0.22)]">
                  <img
                    src="/assets/thinkbeing/hero-leaves.jpg"
                    alt="Natural foliage framing Think Being® coaching podcast feature"
                    className="w-full h-56 object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#1F260C] via-[#1F260C]/70 to-[#1F260C]/35"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
                    <span className="self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2E3814]/90 border border-white/15 text-xs font-semibold text-[#E6ECAD]">
                      <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Featured Podcast Conversation</span>
                    </span>
                    <div className="space-y-3">
                      <div>
                        <h3
                          className="text-xl font-bold leading-snug"
                          style={{ fontFamily: "var(--font-tb-display)" }}
                        >
                          Why Coaches Coach — The Coaching Inn Podcast
                        </h3>
                        <p className="text-xs sm:text-sm text-[#E5EBD4] mt-1">
                          Kirsty Knowles with Claire Pedrick on ethical integrity &amp; human &ldquo;Being-ness&rdquo;.
                        </p>
                      </div>
                      <a
                        href={THINKBEING_CONTACT.podcastUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E6ECAD] hover:bg-white text-[#1F260C] text-xs font-bold transition-colors"
                      >
                        <span>Listen to Episode</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#FAFBF7] border border-slate-200 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-3">
                    Professional Accreditations &amp; Ethical Standards
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {ACCREDITATIONS.map((badge) => (
                      <div
                        key={badge.name}
                        className="rounded-xl bg-white border border-slate-200/80 p-2.5 h-16 flex items-center justify-center"
                        title={badge.name}
                      >
                        <img
                          src={badge.src}
                          alt={badge.name}
                          className="max-h-11 max-w-full w-auto object-contain"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 6: CLIENT VOICES (SOFT SAGE SURFACE) ───────────────────── */}
        <section id="testimonials" className="py-16 lg:py-24 bg-[#F3F5EC] border-y border-[#E2E6D8]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <h2
                  className="text-3xl sm:text-4xl font-extrabold text-[#2E3814] tracking-tight"
                  style={{ fontFamily: "var(--font-tb-display)" }}
                >
                  Client Voices
                </h2>
                <p className="mt-2 text-base text-[#464E34]">
                  Verified experiences from CEOs, founders, university coordinators, and 1:1 clients.
                </p>
              </div>
              <div
                className="flex flex-wrap md:flex-nowrap md:shrink-0 gap-2"
                role="group"
                aria-label="Filter testimonials"
              >
                {(["All", "Executive & Founders", "1:1 Coaching"] as TestimonialFilter[]).map(
                  (category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setTestimonialFilter(category)}
                      className={`cursor-pointer px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                        testimonialFilter === category
                          ? "bg-[#2E3814] text-white border-[#2E3814]"
                          : "bg-white text-[#2E3814] border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {category}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTestimonials.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-3xl border border-[#E2E6D8] p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <Quote className="w-5 h-5 text-[#667538]" aria-hidden="true" />
                      <span className="px-3 py-1 rounded-full bg-[#F3F5EC] text-[#2E3814] text-[11px] font-bold">
                        {item.category}
                      </span>
                    </div>
                    <blockquote className="text-sm sm:text-base text-[#161B0B] font-medium leading-relaxed">
                      “{item.quote}”
                    </blockquote>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <p className="text-sm font-bold text-[#2E3814]">{item.author}</p>
                    <p className="text-xs text-slate-600">{item.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION 7: BESTSELLING BOOK & THOUGHT LEADERSHIP BANNER ─────────── */}
        <section id="thoughts" className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
            <div className="rounded-3xl bg-[#2E3814] text-white overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 p-8 sm:p-12 space-y-6">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#E6ECAD]">
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>International Bestselling Co-Author</span>
                  </span>
                  <h2
                    className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight"
                    style={{ fontFamily: "var(--font-tb-display)" }}
                  >
                    Breaking Barriers: Coaching Leadership &amp; the Power of &lsquo;Being&rsquo; over &lsquo;Doing&rsquo;
                  </h2>
                  <p className="text-base text-[#E5EBD4] leading-relaxed max-w-xl">
                    In her chapter in the international bestselling anthology{" "}
                    <em>Breaking Barriers</em>, Kirsty explores how prioritising human
                    &ldquo;being-ness&rdquo; cultivates psychological safety, relatedness, and
                    sustainable high performance.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={THINKBEING_CONTACT.bookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#E6ECAD] hover:bg-white text-[#1F260C] font-bold text-sm transition-colors"
                    >
                      <span>Explore Breaking Barriers</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href={THINKBEING_CONTACT.thoughtsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/25 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
                    >
                      <span>Read All Thoughts</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <div className="lg:col-span-5 h-full">
                  <img
                    src="/assets/thinkbeing/eucalyptus-forest.jpg"
                    alt="Misty eucalyptus forest representing Coaching Outdoors and space to think"
                    className="w-full h-72 lg:h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {THOUGHT_ARTICLES.map((post) => (
                <a
                  key={post.title}
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl bg-[#FAFBF7] border border-slate-200/80 p-6 hover:border-[#2E3814]/30 hover:bg-white transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#667538]">
                      {post.dateLabel} • Kirsty Knowles
                    </span>
                    <h3
                      className="text-lg font-bold text-[#2E3814] mt-2 group-hover:text-[#667538] transition-colors"
                      style={{ fontFamily: "var(--font-tb-display)" }}
                    >
                      {post.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{post.summary}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E3814]">
                    <span>Read reflection</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION 8: CLEAN 30-MIN DISCOVERY CALL FORM ───────────────────── */}
        <section id="connect-form" className="py-16 lg:py-24 bg-[#FAFBF7] border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h2
                    className="text-3xl sm:text-4xl font-extrabold text-[#2E3814] tracking-tight"
                    style={{ fontFamily: "var(--font-tb-display)" }}
                  >
                    Book your 30-minute discovery call
                  </h2>
                  <p className="mt-3 text-base text-slate-600 leading-relaxed">
                    Start with a complimentary, confidential 30-minute conversation with Kirsty
                    Knowles to explore 1:1 coaching, group/team work, or organisational consulting.
                  </p>
                </div>

                <div className="space-y-4 text-sm text-slate-700 pt-2">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#2E3814] shrink-0 mt-1" aria-hidden="true" />
                    <span>{THINKBEING_CONTACT.location} • Online, In-Person &amp; Outdoors</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#2E3814] shrink-0" aria-hidden="true" />
                    <a href={THINKBEING_CONTACT.emailHref} className="font-medium hover:text-[#667538]">
                      {THINKBEING_CONTACT.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#2E3814] shrink-0" aria-hidden="true" />
                    <a href={THINKBEING_CONTACT.phoneHref} className="font-medium hover:text-[#667538]">
                      {THINKBEING_CONTACT.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-[0_20px_50px_-24px_rgba(46,56,20,0.1)]">
                  {formStatus === "success" ? (
                    <div className="py-8 text-center space-y-4">
                      <div className="w-14 h-14 rounded-full bg-[#F3F5EC] text-[#2E3814] flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                      </div>
                      <h3
                        className="text-2xl font-bold text-[#2E3814]"
                        style={{ fontFamily: "var(--font-tb-display)" }}
                      >
                        Connection Request Prepared
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
                        Thank you, <strong className="text-[#2E3814]">{formData.name}</strong>. Your
                        enquiry for <strong>{formData.service}</strong> is ready to send to Kirsty.
                      </p>
                      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                        <a
                          href={`mailto:${THINKBEING_CONTACT.email}?subject=${encodeURIComponent(
                            `Think Being® Enquiry: ${formData.service} — ${formData.company}`
                          )}&body=${encodeURIComponent(
                            `Name: ${formData.name}\nRole: ${formData.position}\nOrganisation: ${formData.company}\n\nNotes:\n${formData.notes}`
                          )}`}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2E3814] hover:bg-[#465422] text-white font-semibold text-sm transition-colors"
                        >
                          <Mail className="w-4 h-4" aria-hidden="true" />
                          <span>Send to {THINKBEING_CONTACT.email}</span>
                        </a>
                        <button
                          type="button"
                          onClick={resetForm}
                          className="cursor-pointer px-5 py-3 rounded-full border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-[#2E3814]"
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
                          <label htmlFor="tb-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Full Name *
                          </label>
                          <input
                            id="tb-name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                            placeholder="Nadine Pfeifer"
                            className="w-full rounded-xl bg-[#FAFBF7] text-[#161B0B] px-4 py-3 text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#2E3814] focus:bg-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="tb-company" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Organisation / Sector *
                          </label>
                          <input
                            id="tb-company"
                            type="text"
                            required
                            value={formData.company}
                            onChange={(e) => setFormData((p) => ({ ...p, company: e.target.value }))}
                            placeholder="Organisation Name"
                            className="w-full rounded-xl bg-[#FAFBF7] text-[#161B0B] px-4 py-3 text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#2E3814] focus:bg-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="tb-position" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Role / Position *
                          </label>
                          <input
                            id="tb-position"
                            type="text"
                            required
                            value={formData.position}
                            onChange={(e) => setFormData((p) => ({ ...p, position: e.target.value }))}
                            placeholder="Headteacher / Founder / Director"
                            className="w-full rounded-xl bg-[#FAFBF7] text-[#161B0B] px-4 py-3 text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#2E3814] focus:bg-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="tb-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Work Email *
                          </label>
                          <input
                            id="tb-email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                            placeholder="name@organisation.co.uk"
                            className="w-full rounded-xl bg-[#FAFBF7] text-[#161B0B] px-4 py-3 text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#2E3814] focus:bg-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="tb-service" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Area of Focus
                        </label>
                        <select
                          id="tb-service"
                          value={formData.service}
                          onChange={(e) =>
                            setFormData((p) => ({ ...p, service: e.target.value as ThinkBeingService }))
                          }
                          className="w-full rounded-xl bg-[#FAFBF7] text-[#161B0B] px-4 py-3 text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#2E3814] focus:bg-white"
                        >
                          <option value="1-to-1 Executive & Leadership Coaching">
                            1-to-1 Executive &amp; Leadership Coaching
                          </option>
                          <option value="Group & Team Coaching">Group &amp; Team Coaching</option>
                          <option value="Organisational Culture Consulting">
                            Organisational Culture Consulting
                          </option>
                          <option value="Coach Mentoring & ICF Supervision">
                            Coach Mentoring &amp; ICF Supervision
                          </option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="tb-notes" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Context or Questions (Optional)
                        </label>
                        <textarea
                          id="tb-notes"
                          rows={3}
                          value={formData.notes}
                          onChange={(e) => setFormData((p) => ({ ...p, notes: e.target.value }))}
                          placeholder="Share what you'd like to explore in our 30-minute conversation..."
                          className="w-full rounded-xl bg-[#FAFBF7] text-[#161B0B] px-4 py-3 text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#2E3814] focus:bg-white"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={formStatus === "submitting"}
                        className="cursor-pointer inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#2E3814] hover:bg-[#465422] disabled:opacity-60 text-white font-semibold text-sm sm:text-base transition-colors shadow-sm"
                      >
                        {formStatus === "submitting" ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                            <span>Preparing...</span>
                          </>
                        ) : (
                          <>
                            <span>Reach Out to Connect</span>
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

      {/* ── CLEAN BOTANICAL OLIVE FOOTER ───────────────────────────────────── */}
      <footer className="bg-[#1F260C] text-[#E5EBD4] py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <img
              src="/assets/thinkbeing/logo-thinkbeing-white.png"
              alt="Think Being®"
              width={110}
              height={42}
              className="h-9 w-auto object-contain"
            />
            <p className="text-xs text-[#C7D1AC] mt-2">
              {THINKBEING_CONTACT.location} • Cultivating Change &amp; Development with Humanity
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
            <a href={THINKBEING_CONTACT.social.founderLinkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#E6ECAD]">
              Kirsty LinkedIn
            </a>
            <a href={THINKBEING_CONTACT.social.companyLinkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#E6ECAD]">
              Think Being® LinkedIn
            </a>
            <a href={THINKBEING_CONTACT.valuesUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#E6ECAD]">
              Values
            </a>
            <a href={THINKBEING_CONTACT.ideUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#E6ECAD]">
              IDE Statement
            </a>
            <a href={THINKBEING_CONTACT.privacyUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#E6ECAD]">
              Privacy Policy
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#C7D1AC]">
          <span>© 2020–2026 Think Being®.</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setAuditModalOpen(true)}
              className="cursor-pointer text-[#E6ECAD] hover:underline"
            >
              View Redesign Audit Notes
            </button>
            <span>•</span>
            <span>
              Initial concept by{" "}
              <a
                href={THINKBEING_CONTACT.miskatPortfolio}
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
          <div className="bg-white text-[#161B0B] rounded-2xl border border-slate-200 max-w-3xl w-full max-h-[88vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-[#2E3814] text-white px-6 py-4 flex items-center justify-between gap-4">
              <div>
                <h3
                  id="audit-modal-title"
                  className="text-lg font-bold"
                  style={{ fontFamily: "var(--font-tb-display)" }}
                >
                  Think Being® — Site Audit &amp; Redesign Notes
                </h3>
                <p className="text-xs text-[#E6ECAD]">
                  Prepared by Miskat Hossain from a live audit of thinkbeing.co.uk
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
                  className="rounded-xl border border-slate-200 bg-[#FAFBF7] p-4 space-y-2.5"
                >
                  <p className="text-sm font-bold text-[#2E3814]">{row.area}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                    <div className="rounded-lg bg-red-50 border border-red-200/70 p-3 text-red-950">
                      <span className="block font-bold text-red-800 mb-1">Before (thinkbeing.co.uk)</span>
                      <p className="leading-relaxed">{row.beforeIssue}</p>
                    </div>
                    <div className="rounded-lg bg-[#F3F5EC] border border-[#667538]/25 p-3 text-[#1F260C]">
                      <span className="block font-bold text-[#2E3814] mb-1">After (Initial Direction)</span>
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
