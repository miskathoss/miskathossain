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
  CHRIS_CREDENTIALS,
  CLC_CONTACT,
  CLIENT_CASE_STUDIES,
  IMPACT_METRICS,
  INSIGHT_ARTICLES,
  PARTNER_LOGOS,
  PRACTICE_PILLARS,
  TESTIMONIALS,
  type PracticeCategory,
} from "./data";

type TestimonialFilter = "All" | "Leadership & Engagement" | "Operational Transformation";
type ChrisTab = "story" | "pedigree" | "lonely-leader";
type FormStatus = "idle" | "submitting" | "success" | "error";

export default function The21stClcClient() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  const [activePillarId, setActivePillarId] = useState<string>(PRACTICE_PILLARS[0].id);
  const [showCaseStudies, setShowCaseStudies] = useState(true);
  const [testimonialFilter, setTestimonialFilter] = useState<TestimonialFilter>("All");
  const [chrisTab, setChrisTab] = useState<ChrisTab>("story");

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    position: "",
    email: "",
    service: "1-to-1 Executive & Lonely Leader Coaching" as PracticeCategory,
    notes: "",
  });
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [formErrors, setFormErrors] = useState<string[]>([]);

  const activePillar =
    PRACTICE_PILLARS.find((item) => item.id === activePillarId) ?? PRACTICE_PILLARS[0];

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

  const selectServiceAndScroll = (service: PracticeCategory) => {
    setFormData((prev) => ({ ...prev, service }));
    setFormStatus("idle");
    setFormErrors([]);
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const watchChrisVideo = () => {
    setVideoOpen(true);
    document.getElementById("meet-chris")?.scrollIntoView({ behavior: "smooth", block: "center" });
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
      service: "1-to-1 Executive & Lonely Leader Coaching",
      notes: "",
    });
    setFormErrors([]);
    setFormStatus("idle");
  };

  return (
    <div
      className="clc-theme min-h-screen bg-white text-[#0F1024] font-sans antialiased"
      style={{ fontFamily: "var(--font-clc-body)" }}
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Work+Sans:wght@600;700&display=swap"
      />

      {/* ── DEEP NAVY HEADER + STANDARD VISIBLE MENU BAR ───────────────────── */}
      <header className="sticky top-0 z-40 bg-[#16163F] border-b border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
          <a
            href="#top"
            className="shrink-0 flex flex-col justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C7FF] rounded-lg py-1"
            aria-label="The 21st Century Leadership Company Home"
          >
            <span
              className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-white leading-none"
              style={{ fontFamily: '"Work Sans", var(--font-clc-display)' }}
            >
              The 21st CLC
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-[#E2DBFF]"
          >
            <a href="#top" className="whitespace-nowrap text-[#D8C7FF] hover:text-white transition-colors py-2">
              Home
            </a>
            <a href="#services" onClick={() => setActivePillarId("lonely-leader")} className="whitespace-nowrap hover:text-[#D8C7FF] transition-colors py-2">
              Coaching
            </a>
            <a href="#services" onClick={() => setActivePillarId("lht-programme")} className="whitespace-nowrap hover:text-[#D8C7FF] transition-colors py-2">
              LHT Programme
            </a>
            <a href="#case-studies" className="whitespace-nowrap hover:text-[#D8C7FF] transition-colors py-2">
              Case Studies
            </a>
            <a href="#meet-chris" className="whitespace-nowrap hover:text-[#D8C7FF] transition-colors py-2">
              Meet Chris
            </a>
            <a href="#testimonials" className="whitespace-nowrap hover:text-[#D8C7FF] transition-colors py-2">
              Testimonials
            </a>
            <a href="#insights" className="whitespace-nowrap hover:text-[#D8C7FF] transition-colors py-2">
              Insights
            </a>
            <a
              href="#contact-form"
              className="whitespace-nowrap px-5 py-2 rounded-full bg-[#D8C7FF] hover:bg-white text-[#0E0E2C] font-bold transition-colors"
            >
              Contact
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="cursor-pointer lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/20 text-white hover:bg-white/10 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C7FF]"
          >
            <span>{mobileMenuOpen ? "Close" : "Menu"}</span>
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0E0E2C] border-t border-white/10 px-5 py-5">
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1 text-base font-medium text-white">
              {[
                { href: "#top", label: "Home", highlight: true },
                { href: "#services", label: "Lonely Leader Coaching", pillar: "lonely-leader" },
                { href: "#services", label: "Leading Healthy Teams", pillar: "lht-programme" },
                { href: "#services", label: "Relationship Intelligence (SDI)", pillar: "sdi-workshops" },
                { href: "#case-studies", label: "Case Studies" },
                { href: "#meet-chris", label: "Meet Chris Whiteley" },
                { href: "#testimonials", label: "Testimonials" },
                { href: "#insights", label: "LHT Toolkit & Insights" },
                { href: "#contact-form", label: "Book a Discovery Call", cta: true },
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
                      ? "mt-2 px-4 py-3 rounded-xl bg-[#D8C7FF] hover:bg-white text-[#0E0E2C] text-center font-bold transition-colors"
                      : `px-3 py-2.5 rounded-xl hover:bg-white/10 ${item.highlight ? "text-[#D8C7FF]" : "text-white"}`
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
                  className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-[#16163F] tracking-tight leading-[1.08]"
                  style={{ fontFamily: "var(--font-clc-display)" }}
                >
                  Confident Leaders. Healthy, Aligned Teams.
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  1-to-1 executive coaching for{" "}
                  <strong className="font-semibold text-[#16163F]">Lonely Leaders</strong> and the
                  proven <strong className="font-semibold text-[#16163F]">Leading Healthy Teams</strong>{" "}
                  programme — led by{" "}
                  <strong className="font-semibold text-[#16163F]">Chris Whiteley</strong>, former
                  Siemens Major Projects Financial Director.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href="#contact-form"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#16163F] hover:bg-[#5B2399] text-white font-semibold text-sm sm:text-base shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2399] focus-visible:ring-offset-2"
                  >
                    <span>Book a Discovery Call</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#services"
                    onClick={() => setActivePillarId("lht-programme")}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#FAF8FF] text-[#16163F] font-semibold text-sm sm:text-base border border-slate-200 transition-colors"
                  >
                    <span>Explore LHT Programme</span>
                  </a>
                </div>

                <div className="pt-6 border-t border-slate-100 grid grid-cols-3 gap-6 max-w-lg">
                  <div>
                    <p
                      className="text-2xl sm:text-3xl font-extrabold text-[#16163F]"
                      style={{ fontFamily: "var(--font-clc-display)" }}
                    >
                      21 Yrs
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Siemens pedigree</p>
                  </div>
                  <div>
                    <p
                      className="text-2xl sm:text-3xl font-extrabold text-[#16163F]"
                      style={{ fontFamily: "var(--font-clc-display)" }}
                    >
                      2007
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Coaching since</p>
                  </div>
                  <div>
                    <p
                      className="text-2xl sm:text-3xl font-extrabold text-[#5B2399]"
                      style={{ fontFamily: "var(--font-clc-display)" }}
                    >
                      +12.3%
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Engagement lift</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative max-w-xl mx-auto lg:ml-auto">
                  <div className="relative rounded-3xl overflow-hidden bg-[#16163F] aspect-[4/4] sm:aspect-[5/4.4] shadow-[0_24px_60px_-24px_rgba(22,22,63,0.28)]">
                    <img
                      src="/assets/the21stclc/chris-bio.jpg"
                      alt="Chris Whiteley facilitating a Leading Healthy Teams leadership workshop"
                      className="w-full h-full object-cover object-[58%_25%]"
                    />

                    <div
                      className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0E0E2C]/95 via-[#0E0E2C]/60 to-transparent z-20"
                      aria-hidden="true"
                    />

                    <div className="absolute bottom-5 left-6 z-30 text-white max-w-[52%]">
                      <p
                        className="text-lg font-bold leading-tight"
                        style={{ fontFamily: "var(--font-clc-display)" }}
                      >
                        Chris Whiteley
                      </p>
                      <p className="text-xs text-[#E2DBFF] mt-0.5">
                        Managing Director • Warrington, UK
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={watchChrisVideo}
                    className="cursor-pointer sm:absolute sm:-bottom-5 sm:right-5 mt-4 sm:mt-0 z-30 bg-white rounded-2xl border border-slate-200 px-4 py-3 shadow-[0_14px_34px_-12px_rgba(22,22,63,0.18)] flex items-center gap-3 hover:border-[#16163F]/30 transition-colors w-full sm:w-auto"
                  >
                    <span className="w-10 h-10 rounded-full bg-[#16163F] text-[#D8C7FF] flex items-center justify-center shrink-0">
                      <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                    <span className="text-left">
                      <span className="block text-sm font-bold text-[#16163F]">Watch Chris&apos;s Interview</span>
                      <span className="block text-xs text-slate-500">Leading People in an AI Era</span>
                    </span>
                  </button>

                  <div className="hidden sm:flex absolute top-5 -left-6 z-30 bg-white rounded-2xl border border-slate-200 px-4 py-3 shadow-[0_14px_34px_-12px_rgba(22,22,63,0.16)] items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-[#F5EEFF] text-[#5B2399] flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-[#16163F]">Lonely Leader Specialist</p>
                      <p className="text-[11px] text-slate-500">SDI Certified • Ex-Siemens FD</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 2: CLEAN TRUSTED LOGOS & CASE STUDIES ──────────────────── */}
        <section id="case-studies" aria-label="Enterprise clients and case studies" className="bg-[#FAF9FD] border-y border-slate-100 py-12">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
              <div>
                <p className="text-sm font-semibold text-slate-700">
                  Trusted by leaders across engineering, infrastructure, finance, and manufacturing
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCaseStudies((v) => !v)}
                aria-expanded={showCaseStudies}
                className="cursor-pointer self-start sm:self-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#16163F] hover:text-[#5B2399] transition-colors"
              >
                <span>
                  {showCaseStudies ? "Show compact logo bar" : "Explore all 6 client case studies"}
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${showCaseStudies ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
              {PARTNER_LOGOS.map((logo) => (
                <div
                  key={logo.name}
                  className="rounded-xl bg-white border border-slate-200/90 px-4 h-16 flex items-center justify-center"
                  title={logo.name}
                >
                  <img
                    src={logo.src}
                    alt={`${logo.name} logo`}
                    className="max-h-9 max-w-[120px] w-auto object-contain mix-blend-multiply"
                  />
                </div>
              ))}
            </div>

            {showCaseStudies && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-2">
                {CLIENT_CASE_STUDIES.map((cs) => (
                  <article
                    key={cs.id}
                    className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden shadow-[0_8px_24px_-14px_rgba(22,22,63,0.08)] flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-40 bg-slate-100 overflow-hidden">
                        <img
                          src={cs.image}
                          alt={`${cs.client} leadership coaching case study`}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#16163F]/90 text-[#D8C7FF] text-[11px] font-semibold">
                          {cs.metricBadge}
                        </span>
                      </div>
                      <div className="p-5">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B2399]">
                          {cs.sector}
                        </p>
                        <h3
                          className="text-base font-bold text-[#16163F] mt-1"
                          style={{ fontFamily: "var(--font-clc-display)" }}
                        >
                          {cs.client}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                          {cs.summary}
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-4 pt-1">
                      <a
                        href={cs.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16163F] hover:text-[#5B2399]"
                      >
                        <span>Read full case study</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ── SECTION 3: CLEAN 3-PILLAR PRACTICE EXPLORER ─────────────────────── */}
        <section id="services" className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-[#16163F] tracking-tight"
                style={{ fontFamily: "var(--font-clc-display)" }}
              >
                Developing your people &amp; growing your business
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
                From confidential 1-to-1 support for isolated senior leaders to structured 12-module
                team rollouts—select a practice area below.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PRACTICE_PILLARS.map((pillar) => {
                const isSelected = pillar.id === activePillar.id;
                const Icon =
                  pillar.id === "lonely-leader"
                    ? Compass
                    : pillar.id === "lht-programme"
                    ? Users
                    : Layers;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`cursor-pointer text-left rounded-3xl p-7 transition-all border flex flex-col justify-between ${
                      isSelected
                        ? "bg-[#16163F] text-white border-[#16163F] shadow-[0_18px_40px_-16px_rgba(22,22,63,0.32)]"
                        : "bg-[#FAF9FD] text-[#16163F] border-slate-200/80 hover:border-slate-300 hover:bg-white"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span
                          className={`w-11 h-11 rounded-2xl inline-flex items-center justify-center ${
                            isSelected
                              ? "bg-[#D8C7FF] text-[#16163F]"
                              : "bg-white border border-slate-200 text-[#16163F]"
                          }`}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <span
                          className={`text-xs font-bold ${
                            isSelected ? "text-[#D8C7FF]" : "text-slate-400"
                          }`}
                        >
                          {pillar.number}
                        </span>
                      </div>
                      <h3
                        className="text-xl font-bold"
                        style={{ fontFamily: "var(--font-clc-display)" }}
                      >
                        {pillar.shortTitle}
                      </h3>
                      <p
                        className={`mt-2.5 text-sm leading-relaxed ${
                          isSelected ? "text-[#E2DBFF]" : "text-slate-600"
                        }`}
                      >
                        {pillar.tagline}
                      </p>
                    </div>
                    <div
                      className={`mt-6 pt-4 border-t flex items-center justify-between text-xs font-semibold ${
                        isSelected
                          ? "border-white/15 text-[#D8C7FF]"
                          : "border-slate-200/80 text-[#16163F]"
                      }`}
                    >
                      <span>{isSelected ? "Selected practice" : "View framework"}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 rounded-3xl bg-[#FAF9FD] border border-slate-200/80 p-6 sm:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <h3
                    className="text-2xl font-bold text-[#16163F]"
                    style={{ fontFamily: "var(--font-clc-display)" }}
                  >
                    {activePillar.title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                    {activePillar.modules.map((mod) => (
                      <div
                        key={mod.name}
                        className="rounded-2xl bg-white border border-slate-200/80 p-4 space-y-1.5"
                      >
                        <p className="text-sm font-bold text-[#16163F] leading-snug">{mod.name}</p>
                        <p className="text-xs text-slate-600 leading-relaxed">{mod.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-slate-200 lg:pl-8">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Measured Impact
                  </p>
                  <ul className="space-y-2.5">
                    {activePillar.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#5B2399] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => selectServiceAndScroll(activePillar.formOption)}
                    className="cursor-pointer mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#16163F] hover:bg-[#5B2399] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Discuss {activePillar.shortTitle}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 4: MEASURABLE OUTCOMES (NAVY BAND) ──────────────────────── */}
        <section id="impact" className="bg-[#16163F] text-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
                style={{ fontFamily: "var(--font-clc-display)" }}
              >
                Commercial realism meets behavioural psychology
              </h2>
              <p className="mt-3 text-base text-[#E2DBFF] leading-relaxed">
                Grounded in 21 years inside Siemens Major Projects before launching The 21st CLC in
                2007—no abstract corporate theory, just measurable leadership and team shifts.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {IMPACT_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl bg-white/5 border border-white/10 p-6"
                >
                  <p
                    className="text-3xl sm:text-4xl font-extrabold text-[#D8C7FF]"
                    style={{ fontFamily: "var(--font-clc-display)" }}
                  >
                    {metric.value}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white mt-2">{metric.label}</p>
                  <p className="text-xs sm:text-sm text-[#E2DBFF] mt-1.5 leading-relaxed">
                    {metric.context}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION 5: MEET CHRIS WHITELEY & VIDEO INTERVIEW ────────────────── */}
        <section id="meet-chris" className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <h2
                    className="text-3xl sm:text-4xl font-extrabold text-[#16163F] tracking-tight"
                    style={{ fontFamily: "var(--font-clc-display)" }}
                  >
                    Meet Chris Whiteley
                  </h2>
                  <p className="mt-2 text-base font-medium text-slate-600">
                    Managing Director &amp; Lonely Leader Coach • Coaching Senior Leaders Since 2007
                  </p>
                </div>

                <div
                  className="inline-flex flex-wrap gap-1.5 p-1 rounded-full bg-slate-100"
                  role="tablist"
                  aria-label="Chris Whiteley background tabs"
                >
                  {(
                    [
                      { id: "story", label: "Why I Coach" },
                      { id: "pedigree", label: "Siemens & Pedigree" },
                      { id: "lonely-leader", label: "Lonely Leaders" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={chrisTab === tab.id}
                      onClick={() => setChrisTab(tab.id)}
                      className={`cursor-pointer px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                        chrisTab === tab.id
                          ? "bg-[#16163F] text-white"
                          : "text-slate-600 hover:text-[#16163F]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {chrisTab === "story" && (
                  <p className="text-base text-slate-600 leading-relaxed">
                    “After 21 years climbing the ladder at Siemens to Financial Director of the
                    Major Projects Division, I realised something vital:{" "}
                    <strong className="text-[#16163F]">
                      people are far more interesting than spreadsheets.
                    </strong>{" "}
                    Since 2007 I&apos;ve dedicated The 21st CLC to helping leaders build self-awareness,
                    trust, and healthy high-performing teams.”
                  </p>
                )}

                {chrisTab === "pedigree" && (
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {CHRIS_CREDENTIALS.background.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#5B2399] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {chrisTab === "lonely-leader" && (
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {CHRIS_CREDENTIALS.lonelyLeaderFocus.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#5B2399] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => selectServiceAndScroll("1-to-1 Executive & Lonely Leader Coaching")}
                    className="cursor-pointer inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#16163F] hover:bg-[#5B2399] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Speak with Chris</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={CLC_CONTACT.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-[#16163F] transition-colors"
                  >
                    <svg
                      className="w-4 h-4 text-[#0A66C2]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-3xl border border-slate-200 bg-[#16163F] overflow-hidden shadow-[0_20px_50px_-24px_rgba(22,22,63,0.25)]">
                  {!videoOpen ? (
                    <div className="relative aspect-video group bg-[#16163F]">
                      <img
                        src="/assets/the21stclc/video-thumb-chris.jpg"
                        alt="Chris Whiteley — Leading People Is Becoming A Dying Art interview thumbnail"
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      />
                      <div
                        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0E0E2C]/95 via-[#16163F]/55 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full bg-[#16163F]/90 backdrop-blur-sm text-xs font-semibold text-[#D8C7FF] border border-white/15">
                          Podcast Feature
                        </span>
                      </div>
                      <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-end text-white">
                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => setVideoOpen(true)}
                            aria-label="Play interview: Leading People Is Becoming A Dying Art with Chris Whiteley"
                            className="cursor-pointer w-14 h-14 rounded-full bg-[#D8C7FF] hover:bg-white text-[#0E0E2C] flex items-center justify-center shadow-lg transition-all hover:scale-105 shrink-0"
                          >
                            <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                          </button>
                          <div>
                            <p
                              className="text-base sm:text-lg font-bold leading-snug"
                              style={{ fontFamily: "var(--font-clc-display)" }}
                            >
                              Leading People Is Becoming A Dying Art
                            </p>
                            <p className="text-xs sm:text-sm text-[#E2DBFF]">
                              Chris Whiteley on Lonely Leaders, Siemens &amp; Human Leadership
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="relative aspect-video bg-black">
                        <iframe
                          src={CLC_CONTACT.youtubeEmbedUrl}
                          title="Leading People Is Becoming A Dying Art — Chris Whiteley"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full border-0"
                        />
                      </div>
                      <div className="px-6 py-3 bg-[#0E0E2C] flex items-center justify-between text-xs text-[#E2DBFF]">
                        <span>Chris Whiteley — The 21st CLC</span>
                        <button
                          type="button"
                          onClick={() => setVideoOpen(false)}
                          className="cursor-pointer text-[#D8C7FF] hover:text-white font-semibold"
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

        {/* ── SECTION 6: CLIENT VOICES (SOFT LILAC BAND) ──────────────────────── */}
        <section id="testimonials" className="py-16 lg:py-24 bg-[#F5EEFF] border-y border-[#E6D9FC]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <h2
                  className="text-3xl sm:text-4xl font-extrabold text-[#16163F] tracking-tight"
                  style={{ fontFamily: "var(--font-clc-display)" }}
                >
                  Client Voices
                </h2>
                <p className="mt-2 text-base text-slate-700">
                  Direct endorsements from Project Directors, MDs, and Heads of Sales.
                </p>
              </div>
              <div
                className="flex flex-wrap md:flex-nowrap md:shrink-0 gap-2"
                role="group"
                aria-label="Filter testimonials by focus"
              >
                {(
                  ["All", "Leadership & Engagement", "Operational Transformation"] as TestimonialFilter[]
                ).map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setTestimonialFilter(category)}
                    className={`cursor-pointer px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                      testimonialFilter === category
                        ? "bg-[#16163F] text-white border-[#16163F]"
                        : "bg-white text-[#16163F] border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {category === "Leadership & Engagement"
                      ? "Leadership"
                      : category === "Operational Transformation"
                      ? "Operations & ROI"
                      : "All"}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTestimonials.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-3xl border border-[#E6D9FC] p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <Quote className="w-5 h-5 text-[#5B2399]" aria-hidden="true" />
                      {item.highlightMetric && (
                        <span className="px-3 py-1 rounded-full bg-[#F5EEFF] text-[#5B2399] text-xs font-bold">
                          {item.highlightMetric}
                        </span>
                      )}
                    </div>
                    <blockquote className="text-sm sm:text-base text-[#0F1024] font-medium leading-relaxed">
                      “{item.quote}”
                    </blockquote>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <p className="text-sm font-bold text-[#16163F]">{item.author}</p>
                    <p className="text-xs text-slate-600">
                      {item.role} — {item.company}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION 7: LHT BRONZE TOOLKIT & INSIGHTS BANNER ─────────────────── */}
        <section id="insights" className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
            <div className="rounded-3xl bg-[#16163F] text-white overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 p-8 sm:p-12 space-y-6">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#D8C7FF]">
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>Bronze Package • In-House Team Solution</span>
                  </span>
                  <h2
                    className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight"
                    style={{ fontFamily: "var(--font-clc-display)" }}
                  >
                    The LHT Toolkit (£399) — Self-Paced Team Effectiveness
                  </h2>
                  <p className="text-base text-[#E2DBFF] leading-relaxed max-w-xl">
                    Designed for internal leaders ready to elevate team dynamics in-house: includes
                    12 months online Team Performance Survey access for up to 10 people, 37 activity
                    cards, and guided facilitation logs.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => selectServiceAndScroll("LHT Toolkit — Self-Paced Team Package (£399)")}
                      className="cursor-pointer inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D8C7FF] hover:bg-white text-[#0E0E2C] font-bold text-sm transition-colors"
                    >
                      <span>Enquire About LHT Toolkit (£399)</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <a
                      href={CLC_CONTACT.blogUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/25 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
                    >
                      <span>Read Leadership Insights</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <div className="lg:col-span-5 bg-[#FAF9FD] p-6 sm:p-8 flex items-center justify-center self-stretch">
                  <img
                    src="/assets/the21stclc/lht-graphic.png"
                    alt="The 21st Century Leadership Company's Leading Healthy Teams Activity Toolkit"
                    className="w-full max-w-xs h-auto object-contain drop-shadow-md"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {INSIGHT_ARTICLES.map((post) => (
                <a
                  key={post.title}
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl bg-[#FAF9FD] border border-slate-200/80 p-6 hover:border-[#16163F]/30 hover:bg-white transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#5B2399]">
                      {post.readTime} • Chris Whiteley
                    </span>
                    <h3
                      className="text-lg font-bold text-[#16163F] mt-2 group-hover:text-[#5B2399] transition-colors"
                      style={{ fontFamily: "var(--font-clc-display)" }}
                    >
                      {post.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{post.summary}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#16163F]">
                    <span>Read article</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION 8: CLEAN PARTNERSHIP & DISCOVERY FORM ───────────────────── */}
        <section id="contact-form" className="py-16 lg:py-24 bg-[#FAF9FD] border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h2
                    className="text-3xl sm:text-4xl font-extrabold text-[#16163F] tracking-tight"
                    style={{ fontFamily: "var(--font-clc-display)" }}
                  >
                    Start a confidential conversation
                  </h2>
                  <p className="mt-3 text-base text-slate-600 leading-relaxed">
                    Speak directly with Chris Whiteley regarding 1-to-1 Lonely Leader executive
                    coaching, Leading Healthy Teams cohorts, SDI assessments, or the £399 Toolkit.
                  </p>
                </div>

                <div className="space-y-4 text-sm text-slate-700 pt-2">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#16163F] shrink-0 mt-1" aria-hidden="true" />
                    <span>{CLC_CONTACT.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#16163F] shrink-0" aria-hidden="true" />
                    <a href={CLC_CONTACT.emailHref} className="font-medium hover:text-[#5B2399]">
                      {CLC_CONTACT.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#16163F] shrink-0" aria-hidden="true" />
                    <a href={CLC_CONTACT.phoneHref} className="font-medium hover:text-[#5B2399]">
                      {CLC_CONTACT.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-[0_20px_50px_-24px_rgba(22,22,63,0.1)]">
                  {formStatus === "success" ? (
                    <div className="py-8 text-center space-y-4">
                      <div className="w-14 h-14 rounded-full bg-[#F5EEFF] text-[#5B2399] flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                      </div>
                      <h3
                        className="text-2xl font-bold text-[#16163F]"
                        style={{ fontFamily: "var(--font-clc-display)" }}
                      >
                        Discovery Request Prepared
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
                        Thank you, <strong className="text-[#16163F]">{formData.name}</strong>. Your
                        enquiry for <strong>{formData.service}</strong> is ready to send directly
                        to Chris Whiteley.
                      </p>
                      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                        <a
                          href={`mailto:${CLC_CONTACT.email}?subject=${encodeURIComponent(
                            `21st CLC Enquiry: ${formData.service} — ${formData.company}`
                          )}&body=${encodeURIComponent(
                            `Name: ${formData.name}\nRole: ${formData.position}\nOrganisation: ${formData.company}\n\nNotes:\n${formData.notes}`
                          )}`}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#16163F] hover:bg-[#5B2399] text-white font-semibold text-sm transition-colors"
                        >
                          <Mail className="w-4 h-4" aria-hidden="true" />
                          <span>Send to {CLC_CONTACT.email}</span>
                        </a>
                        <button
                          type="button"
                          onClick={resetForm}
                          className="cursor-pointer px-5 py-3 rounded-full border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-[#16163F]"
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
                          <label htmlFor="clc-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Full Name *
                          </label>
                          <input
                            id="clc-name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                            placeholder="Graham Hill"
                            className="w-full rounded-xl bg-[#FAF9FD] text-[#0F1024] px-4 py-3 text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#16163F] focus:bg-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="clc-company" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Organisation *
                          </label>
                          <input
                            id="clc-company"
                            type="text"
                            required
                            value={formData.company}
                            onChange={(e) => setFormData((p) => ({ ...p, company: e.target.value }))}
                            placeholder="Company Name"
                            className="w-full rounded-xl bg-[#FAF9FD] text-[#0F1024] px-4 py-3 text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#16163F] focus:bg-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="clc-position" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Role / Position *
                          </label>
                          <input
                            id="clc-position"
                            type="text"
                            required
                            value={formData.position}
                            onChange={(e) => setFormData((p) => ({ ...p, position: e.target.value }))}
                            placeholder="Managing Director / HR Lead"
                            className="w-full rounded-xl bg-[#FAF9FD] text-[#0F1024] px-4 py-3 text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#16163F] focus:bg-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="clc-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Work Email *
                          </label>
                          <input
                            id="clc-email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                            placeholder="name@company.co.uk"
                            className="w-full rounded-xl bg-[#FAF9FD] text-[#0F1024] px-4 py-3 text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#16163F] focus:bg-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="clc-service" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Programme of Interest
                        </label>
                        <select
                          id="clc-service"
                          value={formData.service}
                          onChange={(e) =>
                            setFormData((p) => ({ ...p, service: e.target.value as PracticeCategory }))
                          }
                          className="w-full rounded-xl bg-[#FAF9FD] text-[#0F1024] px-4 py-3 text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#16163F] focus:bg-white"
                        >
                          <option value="1-to-1 Executive & Lonely Leader Coaching">
                            1-to-1 Executive &amp; Lonely Leader Coaching
                          </option>
                          <option value="Leading Healthy Teams (LHT) Programme">
                            Leading Healthy Teams (LHT) Programme
                          </option>
                          <option value="Relationship Intelligence (SDI) & Workshops">
                            Relationship Intelligence (SDI) &amp; Workshops
                          </option>
                          <option value="LHT Toolkit — Self-Paced Team Package (£399)">
                            LHT Toolkit — Self-Paced Team Package (£399)
                          </option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="clc-notes" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Context or Goals (Optional)
                        </label>
                        <textarea
                          id="clc-notes"
                          rows={3}
                          value={formData.notes}
                          onChange={(e) => setFormData((p) => ({ ...p, notes: e.target.value }))}
                          placeholder="Share team size, leadership priorities, or preferred timing..."
                          className="w-full rounded-xl bg-[#FAF9FD] text-[#0F1024] px-4 py-3 text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#16163F] focus:bg-white"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={formStatus === "submitting"}
                        className="cursor-pointer inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#16163F] hover:bg-[#5B2399] disabled:opacity-60 text-white font-semibold text-sm sm:text-base transition-colors shadow-sm"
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

      {/* ── CLEAN NAVY FOOTER ──────────────────────────────────────────────── */}
      <footer className="bg-[#0E0E2C] text-[#E2DBFF] py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <span
              className="text-xl font-semibold tracking-[-0.02em] text-white"
              style={{ fontFamily: '"Work Sans", var(--font-clc-display)' }}
            >
              The 21st CLC
            </span>
            <p className="text-xs text-slate-400 mt-1.5">{CLC_CONTACT.address}</p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
            <a href={CLC_CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#D8C7FF]">
              LinkedIn
            </a>
            <a href={CLC_CONTACT.blogUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#D8C7FF]">
              Insights Blog
            </a>
            <a href={CLC_CONTACT.shopUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#D8C7FF]">
              LHT Toolkit (£399)
            </a>
            <a href={CLC_CONTACT.emailHref} className="hover:text-[#D8C7FF]">
              {CLC_CONTACT.email}
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>© 2007–2026 The 21st Century Leadership Company.</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setAuditModalOpen(true)}
              className="cursor-pointer text-[#D8C7FF] hover:underline"
            >
              View Redesign Audit Notes
            </button>
            <span>•</span>
            <span>
              Initial concept by{" "}
              <a
                href={CLC_CONTACT.miskatPortfolio}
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
          <div className="bg-white text-[#0F1024] rounded-2xl border border-slate-200 max-w-3xl w-full max-h-[88vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-[#16163F] text-white px-6 py-4 flex items-center justify-between gap-4">
              <div>
                <h3
                  id="audit-modal-title"
                  className="text-lg font-bold"
                  style={{ fontFamily: "var(--font-clc-display)" }}
                >
                  The 21st CLC — Site Audit &amp; Redesign Notes
                </h3>
                <p className="text-xs text-[#D8C7FF]">
                  Prepared by Miskat Hossain from a live audit of the21stclc.com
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
                  className="rounded-xl border border-slate-200 bg-[#FAF9FD] p-4 space-y-2.5"
                >
                  <p className="text-sm font-bold text-[#16163F]">{row.area}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                    <div className="rounded-lg bg-red-50 border border-red-200/70 p-3 text-red-950">
                      <span className="block font-bold text-red-800 mb-1">Before (the21stclc.com)</span>
                      <p className="leading-relaxed">{row.beforeIssue}</p>
                    </div>
                    <div className="rounded-lg bg-[#F5EEFF] border border-[#5B2399]/25 p-3 text-[#16163F]">
                      <span className="block font-bold text-[#5B2399] mb-1">After (Initial Direction)</span>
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
