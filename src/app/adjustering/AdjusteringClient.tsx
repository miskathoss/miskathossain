"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  FileSearch,
  Flame,
  Hammer,
  Home,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  Quote,
  Search,
  ShieldCheck,
  Sparkles,
  Umbrella,
  X,
} from "lucide-react";
import "./tokens.css";
import {
  ADJUSTERING_CONTACT,
  AUDIT_COMPARISON,
  AUDIT_SCORECARD,
  DAMAGE_TRIAGE_OPTIONS,
  FAQS,
  FIRE_PERILS,
  ORIGINAL_MENU_ITEMS,
  PROCESS_STEPS,
  SERVICE_AREAS,
  SERVICE_PILLARS,
  TESTIMONIALS,
  TRUST_METRICS,
  type DamageTypeId,
  type ServicePillar,
  type ServiceRegionId,
} from "./data";

type TestimonialFilter =
  | "All"
  | "Claims & Fire"
  | "Roofing & Emergency"
  | "Siding & Full Service";
type FormStatus = "idle" | "submitting" | "success" | "error";

const REGION_OPTIONS = [
  "Philadelphia",
  "Bucks County, PA",
  "Montgomery County, PA",
  "Chester / Delaware County",
  "South / Central New Jersey",
] as const;

export default function AdjusteringClient() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Interactive Claim & Restoration Triage State
  const [selectedDamageId, setSelectedDamageId] =
    useState<DamageTypeId>("storm-roof");
  const [selectedRegion, setSelectedRegion] = useState<string>(
    REGION_OPTIONS[1]
  );

  // Interactive Service Pillar Tabs
  const [activePillarId, setActivePillarId] =
    useState<ServicePillar["id"]>("claims");
  const [showFirePerils, setShowFirePerils] = useState(true);

  // Testimonials Filter
  const [testimonialFilter, setTestimonialFilter] =
    useState<TestimonialFilter>("All");

  // Service Area Directory State
  const [activeCountyId, setActiveCountyId] =
    useState<ServiceRegionId>("bucks");
  const [townQuery, setTownQuery] = useState("");

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Consultation Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    location: "Huntingdon Valley / Montgomery County",
    service: "Public Adjusting Services",
    urgency: "Standard Review (Under 24 Hours)",
    details: "",
  });
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [formErrors, setFormErrors] = useState<string[]>([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const activeTriage = useMemo(
    () =>
      DAMAGE_TRIAGE_OPTIONS.find((item) => item.id === selectedDamageId) ??
      DAMAGE_TRIAGE_OPTIONS[0],
    [selectedDamageId]
  );

  const activePillar = useMemo(
    () =>
      SERVICE_PILLARS.find((item) => item.id === activePillarId) ??
      SERVICE_PILLARS[0],
    [activePillarId]
  );

  const filteredTestimonials = useMemo(
    () =>
      testimonialFilter === "All"
        ? TESTIMONIALS
        : TESTIMONIALS.filter((t) => t.category === testimonialFilter),
    [testimonialFilter]
  );

  const activeCounty = useMemo(
    () =>
      SERVICE_AREAS.find((c) => c.id === activeCountyId) ?? SERVICE_AREAS[0],
    [activeCountyId]
  );

  const filteredTowns = useMemo(() => {
    const q = townQuery.trim().toLowerCase();
    if (!q) return activeCounty.towns;
    return activeCounty.towns.filter((town) =>
      town.toLowerCase().includes(q)
    );
  }, [activeCounty, townQuery]);

  const jumpToConsultation = (opts?: {
    service?: string;
    location?: string;
    urgency?: string;
    details?: string;
  }) => {
    setFormData((prev) => ({
      ...prev,
      ...(opts?.service ? { service: opts.service } : {}),
      ...(opts?.location ? { location: opts.location } : {}),
      ...(opts?.urgency ? { urgency: opts.urgency } : {}),
      ...(opts?.details ? { details: opts.details } : {}),
    }));
    setFormStatus("idle");
    setFormErrors([]);
    document
      .getElementById("consultation-form")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: string[] = [];

    if (!formData.name.trim()) errors.push("Please enter your full name.");
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, "").length < 7) {
      errors.push("Please enter a valid callback phone number.");
    }
    if (
      !formData.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      errors.push("Please enter a valid email address.");
    }
    if (!formData.location.trim()) {
      errors.push("Please tell us your PA or NJ town/county.");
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
      phone: "",
      email: "",
      location: "Huntingdon Valley / Montgomery County",
      service: "Public Adjusting Services",
      urgency: "Standard Review (Under 24 Hours)",
      details: "",
    });
    setFormErrors([]);
    setFormStatus("idle");
  };

  return (
    <div
      className="adj-theme min-h-screen bg-[#FBF8F1] text-[#1B1917] antialiased"
      style={{ fontFamily: "var(--font-adj-body)" }}
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600;1,700&display=swap"
      />

      {/* ── EDITORIAL HEADER (Matches Attached Outreach Hero Mockup) ─────── */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? "bg-[#FBF8F1]/95 backdrop-blur-md border-b border-[#E7DECB] shadow-[0_6px_24px_-18px_rgba(27,25,23,0.2)]"
            : "bg-[#FBF8F1]/90 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-20 lg:h-[88px] flex items-center justify-between gap-4">
          <a
            href="#top"
            className="shrink-0 flex items-center py-1 rounded-lg"
            aria-label="Adjustering — Link • Claim • Restore Home"
          >
            <img
              src="/assets/adjustering/logo-adjustering.png"
              alt="Adjustering — Link • Claim • Restore"
              width={148}
              height={70}
              className="h-10 sm:h-11 xl:h-12 w-auto object-contain"
            />
          </a>

          <nav
            aria-label="Original site menu (non-linked preview)"
            className="hidden lg:flex items-center gap-4 xl:gap-6 text-[11px] xl:text-[12px] font-semibold tracking-[0.07em] uppercase text-[#2E2A25]"
          >
            {ORIGINAL_MENU_ITEMS.map((item) => (
              <span
                key={item}
                className="whitespace-nowrap py-2 cursor-default select-none text-[#2E2A25]/90"
              >
                {item}
              </span>
            ))}
            <button
              type="button"
              onClick={() => jumpToConsultation()}
              className="cursor-pointer whitespace-nowrap normal-case tracking-normal text-xs xl:text-sm font-semibold px-5 py-2.5 xl:px-6 xl:py-3 rounded-full bg-[#C99035] hover:bg-[#B37C24] text-white shadow-[0_8px_20px_-8px_rgba(201,144,53,0.65)] transition-colors ml-1"
            >
              Book Free Consultation
            </button>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={ADJUSTERING_CONTACT.phoneHref}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#C99035] text-white text-xs font-semibold min-h-[44px]"
              aria-label="Call Adjustering at (610) 707-8414"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Call</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={
                mobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              className="cursor-pointer inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#D8BE89] text-[#1B1917] bg-white hover:bg-[#F4EEE1] transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FBF8F1] border-t border-[#E7DECB] px-5 py-5 shadow-lg">
            <nav
              aria-label="Mobile original menu (non-linked preview)"
              className="flex flex-col space-y-1 text-sm font-semibold text-[#1B1917]"
            >
              {ORIGINAL_MENU_ITEMS.map((item) => (
                <span
                  key={item}
                  className="px-3.5 py-2.5 rounded-xl text-[#2E2A25] cursor-default select-none"
                >
                  {item}
                </span>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  jumpToConsultation();
                }}
                className="cursor-pointer mt-2 px-5 py-3.5 rounded-full bg-[#C99035] hover:bg-[#B37C24] text-white font-semibold text-center"
              >
                Book Free Consultation
              </button>
            </nav>
          </div>
        )}
      </header>

      <main id="top">
        {/* ── SECTION 1: OUTREACH HERO (Exact Match to Attached Mockup) ───── */}
        <section className="bg-[#FBF8F1] pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20">
          <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-6 sm:space-y-7">
                <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-[#D8BE89] bg-[#FBF8F1]">
                  <span className="text-[11px] sm:text-xs font-semibold tracking-[0.15em] uppercase text-[#8F6014]">
                    PUBLIC ADJUSTERS • ROOFING • RESTORATION
                  </span>
                </div>

                <h1 className="text-[2.55rem] sm:text-[3.45rem] lg:text-[3.95rem] xl:text-[4.25rem] font-bold text-[#1B1917] leading-[1.06] tracking-[-0.02em]">
                  When damage strikes, you need someone{" "}
                  <em className="italic font-semibold text-[#C99035]">
                    on your side.
                  </em>
                </h1>

                <p className="text-base sm:text-[18px] text-[#4E4A44] leading-[1.65] max-w-[56ch]">
                  <strong className="font-semibold text-[#1B1917]">
                    Adjustering
                  </strong>{" "}
                  connects homeowners and business owners with licensed public
                  adjusters, roofing contractors and restoration experts — so
                  your claim is handled properly, from first inspection to final
                  repair.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      jumpToConsultation({
                        service: "Public Adjusting Services",
                        urgency: "Standard Review (Under 24 Hours)",
                      })
                    }
                    className="cursor-pointer inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C99035] hover:bg-[#B37C24] text-white font-semibold text-sm sm:text-[15px] shadow-[0_12px_28px_-10px_rgba(201,144,53,0.6)] transition-all min-h-[48px]"
                  >
                    <span>Help Me With My Claim</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      jumpToConsultation({
                        service: "24/7 Emergency Services & Tarping",
                        urgency: "24/7 Emergency Dispatch (Same-Day)",
                      })
                    }
                    className="cursor-pointer inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white hover:bg-[#F4EEE1] text-[#1B1917] font-semibold text-sm sm:text-[15px] border border-[#1B1917]/35 transition-colors min-h-[48px]"
                  >
                    <span>Emergency Services</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Bottom 3-Column Trust Row */}
                <div className="pt-7 border-t border-[#E7DECB] grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-[660px]">
                  <div>
                    <p className="font-adj-serif text-[20px] sm:text-[22px] font-semibold text-[#C99035] leading-snug">
                      Licensed adjusters
                    </p>
                    <p className="text-xs sm:text-[13px] text-[#555048] mt-1">
                      on your side of the claim
                    </p>
                  </div>
                  <div>
                    <p className="font-adj-serif text-[20px] sm:text-[22px] font-semibold text-[#C99035] leading-snug">
                      Roofing • Siding
                    </p>
                    <p className="text-xs sm:text-[13px] text-[#555048] mt-1">
                      plus full property restoration
                    </p>
                  </div>
                  <div>
                    <p className="font-adj-serif text-[20px] sm:text-[22px] font-semibold text-[#C99035] leading-snug">
                      PA &amp; NJ
                    </p>
                    <p className="text-xs sm:text-[13px] text-[#555048] mt-1">
                      Philadelphia to Central Jersey
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Framed Inspector Photo + Floating Card */}
              <div className="lg:col-span-5">
                <div className="relative max-w-[440px] mx-auto lg:ml-auto lg:mr-0">
                  {/* Offset architectural gold border frame */}
                  <div
                    className="hidden sm:block absolute -top-3.5 -right-3.5 w-full h-full rounded-[24px] border border-[#D8BE89] pointer-events-none"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 rounded-[20px] overflow-hidden bg-[#E7DECB] aspect-[4/4.65] shadow-[0_28px_60px_-24px_rgba(27,25,23,0.3)]">
                    <img
                      src="/assets/adjustering/hero-adjuster.jpg"
                      alt="Licensed public adjuster inspecting storm-damaged roof shingles and gutters on a suburban Pennsylvania home"
                      className="w-full h-full object-cover object-[50%_18%]"
                    />
                  </div>

                  {/* Floating Consultation Card */}
                  <a
                    href={ADJUSTERING_CONTACT.phoneHref}
                    className="sm:absolute sm:bottom-6 sm:-left-10 z-20 mt-4 sm:mt-0 block bg-[#FBF8F1]/95 backdrop-blur-sm border border-[#E7DECB] rounded-2xl px-5 py-3.5 shadow-[0_18px_40px_-14px_rgba(27,25,23,0.22)] hover:border-[#C99035] transition-colors"
                  >
                    <span className="block font-adj-serif text-lg sm:text-xl font-bold text-[#1B1917] leading-tight">
                      Free consultation
                    </span>
                    <span className="block text-xs sm:text-[13px] font-semibold text-[#966619] mt-1">
                      {ADJUSTERING_CONTACT.phoneDisplay} •{" "}
                      {ADJUSTERING_CONTACT.shortLocation}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 2: TRACK RECORD & INSTANT CLAIM MATCHER (Audit Fix) ──── */}
        <section
          aria-label="Track record and instant claim triage"
          className="bg-white border-y border-[#E7DECB] py-12 lg:py-16"
        >
          <div className="max-w-[1260px] mx-auto px-5 sm:px-8 space-y-12">
            {/* Verified Track Record Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 pb-10 border-b border-[#E7DECB]">
              {TRUST_METRICS.map((item) => (
                <div key={item.label} className="space-y-1">
                  <p className="font-adj-serif adj-num text-3xl sm:text-4xl font-bold text-[#1B1917]">
                    {item.value}
                  </p>
                  <p className="text-sm font-semibold text-[#8F6014]">
                    {item.label}
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#555048] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Interactive Claim & Restoration Matcher */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
                <div className="space-y-3">
                  <h2 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-bold text-[#1B1917] leading-tight">
                    Not sure whether to call an adjuster or a contractor{" "}
                    <em className="italic text-[#C99035]">first?</em>
                  </h2>
                  <p className="text-sm sm:text-base text-[#4E4A44] leading-relaxed">
                    Calling a contractor before your loss is documented can leave
                    hidden damage out of your settlement. Select what happened
                    and where your property sits to preview the exact team
                    Adjustering pairs for you.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B645A] mb-2.5">
                      1. Select Property Damage Type
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {DAMAGE_TRIAGE_OPTIONS.map((option) => {
                        const active = option.id === selectedDamageId;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setSelectedDamageId(option.id)}
                            aria-pressed={active}
                            className={`cursor-pointer px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-colors min-h-[44px] ${
                              active
                                ? "bg-[#1B1917] text-white border-[#1B1917]"
                                : "bg-[#FBF8F1] text-[#2E2A25] border-[#E7DECB] hover:border-[#C99035]"
                            }`}
                          >
                            {option.shortLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="triage-region"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#6B645A] mb-2"
                    >
                      2. Select Property Region (PA &amp; NJ)
                    </label>
                    <select
                      id="triage-region"
                      value={selectedRegion}
                      onChange={(e) => setSelectedRegion(e.target.value)}
                      className="w-full sm:max-w-sm rounded-xl bg-[#FBF8F1] border border-[#D8BE89] px-4 py-3 text-sm font-medium text-[#1B1917] focus:outline-none focus:ring-2 focus:ring-[#C99035]"
                    >
                      {REGION_OPTIONS.map((region) => (
                        <option key={region} value={region}>
                          {region}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Live Triage Preview Card */}
              <div className="lg:col-span-6">
                <div className="h-full rounded-2xl bg-[#FBF8F1] border border-[#E7DECB] p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E7DECB]">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#8F6014]">
                        <Sparkles className="w-4 h-4" aria-hidden="true" />
                        <span>Recommended Match • {selectedRegion}</span>
                      </span>
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white border border-[#E7DECB] text-[#1B1917]">
                        $0 Referral Fee
                      </span>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-[#6B645A] uppercase tracking-wider">
                        {activeTriage.label}
                      </p>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#1B1917] mt-1">
                        {activeTriage.matchedTeam}
                      </h3>
                      <p className="mt-2 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#8F6014]">
                        <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{activeTriage.responseSla}</span>
                      </p>
                    </div>

                    <p className="text-sm text-[#4E4A44] leading-relaxed">
                      {activeTriage.claimCoverageNote}
                    </p>

                    <ul className="space-y-2 pt-1">
                      {activeTriage.firstSteps.map((step) => (
                        <li
                          key={step}
                          className="flex items-start gap-2.5 text-sm text-[#2E2A25]"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#C99035] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        jumpToConsultation({
                          service: activeTriage.recommendedService,
                          location: selectedRegion,
                          details: `Damage type: ${activeTriage.label} in ${selectedRegion}.`,
                        })
                      }
                      className="cursor-pointer inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#C99035] hover:bg-[#B37C24] text-white font-semibold text-sm transition-colors min-h-[44px]"
                    >
                      <span>Start Free Claim &amp; Crew Match</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <a
                      href={ADJUSTERING_CONTACT.phoneHref}
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white hover:bg-[#F4EEE1] border border-[#D8BE89] text-sm font-semibold text-[#1B1917] transition-colors min-h-[44px]"
                    >
                      <Phone className="w-4 h-4 text-[#8F6014]" aria-hidden="true" />
                      <span>{ADJUSTERING_CONTACT.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 3: CORE SERVICES (Fixes Swapped Live Site Copy) ──────── */}
        <section id="services" className="bg-[#FBF8F1] py-16 lg:py-24 scroll-mt-20">
          <div className="max-w-[1260px] mx-auto px-5 sm:px-8 space-y-10">
            <div className="max-w-3xl space-y-3">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#1B1917] leading-tight">
                One trusted network from{" "}
                <em className="italic text-[#C99035]">claim negotiation</em> to
                final roof &amp; siding repair.
              </h2>
              <p className="text-base sm:text-lg text-[#4E4A44] leading-relaxed">
                Whether your home or commercial property suffered fire, water,
                storm, mold, or exterior damage, Adjustering connects you with
                licensed PA &amp; NJ specialists tailored to your loss.
              </p>
            </div>

            {/* 4-Pillar Selector Tabs */}
            <div
              role="tablist"
              aria-label="Adjustering core services"
              className="flex flex-wrap gap-2.5"
            >
              {SERVICE_PILLARS.map((pillar) => {
                const isSelected = pillar.id === activePillarId;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`cursor-pointer px-5 py-3 rounded-full text-sm font-semibold border transition-all min-h-[44px] ${
                      isSelected
                        ? "bg-[#C99035] text-white border-[#C99035] shadow-sm"
                        : "bg-white text-[#2E2A25] border-[#E7DECB] hover:border-[#C99035]"
                    }`}
                  >
                    {pillar.navLabel}
                  </button>
                );
              })}
            </div>

            {/* Active Service Showcase */}
            <div className="rounded-3xl bg-white border border-[#E7DECB] p-6 sm:p-10 shadow-[0_24px_60px_-32px_rgba(27,25,23,0.14)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-6 space-y-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F6014]">
                      {activePillar.navLabel}
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#1B1917] mt-1.5">
                      {activePillar.title}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-[#6B645A] mt-1">
                      {activePillar.subtitle}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-[#4E4A44] leading-relaxed">
                    {activePillar.description}
                  </p>

                  <div className="space-y-3 pt-1">
                    {activePillar.highlights.map((item) => (
                      <div
                        key={item.name}
                        className="rounded-2xl bg-[#FBF8F1] border border-[#E7DECB] p-4"
                      >
                        <p className="text-sm font-bold text-[#1B1917]">
                          {item.name}
                        </p>
                        <p className="text-xs sm:text-sm text-[#4E4A44] mt-1 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        jumpToConsultation({ service: activePillar.formOption })
                      }
                      className="cursor-pointer inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1B1917] hover:bg-[#2E2A25] text-white font-semibold text-sm transition-colors min-h-[44px]"
                    >
                      <span>{activePillar.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-5">
                  <div className="relative">
                    <div
                      className="hidden sm:block absolute -top-3 -right-3 w-full h-full rounded-2xl border border-[#D8BE89] pointer-events-none"
                      aria-hidden="true"
                    />
                    <div className="relative z-10 rounded-2xl overflow-hidden bg-[#F4EEE1] aspect-[16/10] border border-[#E7DECB]">
                      <img
                        src={activePillar.image}
                        alt={activePillar.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#F4EEE1]/70 border border-[#E7DECB] p-5 space-y-2.5">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8F6014]">
                      What You Can Expect
                    </p>
                    <ul className="space-y-2">
                      {activePillar.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-2.5 text-sm text-[#1B1917]"
                        >
                          <ShieldCheck
                            className="w-4 h-4 text-[#8F6014] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Fire Damage Claims Specialist Strip (Consolidated cleanly from /fire-damage-claims) */}
            <div className="rounded-3xl bg-white border border-[#E7DECB] p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-[#FBF8F1] border border-[#D8BE89] text-[#8F6014] flex items-center justify-center shrink-0">
                    <Flame className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#1B1917]">
                      Fire &amp; Smoke Damage Claims in Greater Philadelphia
                    </h3>
                    <p className="text-sm text-[#4E4A44] mt-1">
                      Protecting homeowners from lowball settlements and hidden
                      soot/HVAC claim exclusions — with zero upfront cost.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowFirePerils((v) => !v)}
                  aria-expanded={showFirePerils}
                  className="cursor-pointer self-start sm:self-center inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#D8BE89] bg-[#FBF8F1] hover:bg-[#F4EEE1] text-xs font-semibold text-[#1B1917] min-h-[44px]"
                >
                  <span>
                    {showFirePerils
                      ? "Hide 6 Fire Claim Types"
                      : "View 6 Fire Claim Types"}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      showFirePerils ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {showFirePerils && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6 pt-6 border-t border-[#E7DECB]">
                  {FIRE_PERILS.map((peril) => (
                    <div
                      key={peril.title}
                      className="rounded-2xl bg-[#FBF8F1] border border-[#E7DECB] p-4"
                    >
                      <p className="text-sm font-bold text-[#1B1917]">
                        {peril.title}
                      </p>
                      <p className="text-xs sm:text-sm text-[#4E4A44] mt-1.5 leading-relaxed">
                        {peril.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── SECTION 4: LINK • CLAIM • RESTORE PROCESS (Dark Charcoal Band) ─ */}
        <section className="bg-[#1B1917] text-[#FBF8F1] py-16 lg:py-24">
          <div className="max-w-[1260px] mx-auto px-5 sm:px-8 space-y-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-tight">
                  From disaster to pre-loss condition in{" "}
                  <em className="italic text-[#E0A84B]">three clear steps.</em>
                </h2>
                <p className="text-base text-[#D6CEC0] leading-relaxed">
                  Adjustering removes the stress of navigating policy fine print
                  and vetting contractors alone — staying involved from first
                  call to final walkthrough.
                </p>
              </div>
              <a
                href={ADJUSTERING_CONTACT.phoneHref}
                className="self-start lg:self-auto inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#C99035] hover:bg-[#B37C24] text-white font-semibold text-sm transition-colors min-h-[48px]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>24/7 Dispatch: {ADJUSTERING_CONTACT.phoneDisplay}</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROCESS_STEPS.map((item, idx) => {
                const Icon =
                  idx === 0 ? Umbrella : idx === 1 ? FileSearch : Hammer;
                return (
                  <div
                    key={item.step}
                    className="rounded-2xl bg-[#25221E] border border-[#3A352E] p-7 flex flex-col justify-between space-y-6"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#E0A84B]">
                          {item.step} • {item.verb}
                        </span>
                        <span className="w-10 h-10 rounded-full bg-[#1B1917] border border-[#3A352E] text-[#E0A84B] flex items-center justify-center">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                        {item.title}
                      </h3>

                      <p className="text-sm text-[#D6CEC0] leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    <p className="pt-4 border-t border-[#3A352E] text-xs font-medium text-[#E0A84B]">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── SECTION 5: VERIFIED CLIENT TESTIMONIALS ──────────────────────── */}
        <section
          id="testimonials"
          className="bg-[#F4EEE1] border-y border-[#E7DECB] py-16 lg:py-24 scroll-mt-20"
        >
          <div className="max-w-[1260px] mx-auto px-5 sm:px-8 space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-2.5">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#1B1917] leading-tight">
                  Trusted by PA &amp; NJ homeowners,{" "}
                  <em className="italic text-[#8F6014]">
                    property managers &amp; business owners.
                  </em>
                </h2>
                <p className="text-sm sm:text-base text-[#4E4A44]">
                  Real stories from storm, fire, roofing, and siding clients
                  matched through Adjustering.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    "All",
                    "Claims & Fire",
                    "Roofing & Emergency",
                    "Siding & Full Service",
                  ] as TestimonialFilter[]
                ).map((cat) => {
                  const active = testimonialFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setTestimonialFilter(cat)}
                      aria-pressed={active}
                      className={`cursor-pointer px-4 py-2 rounded-full text-xs font-semibold border transition-colors min-h-[40px] ${
                        active
                          ? "bg-[#1B1917] text-white border-[#1B1917]"
                          : "bg-white text-[#2E2A25] border-[#D8BE89] hover:border-[#1B1917]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredTestimonials.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl bg-white border border-[#E7DECB] p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-[0_14px_34px_-24px_rgba(27,25,23,0.22)]"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <Quote
                        className="w-5 h-5 text-[#C99035]"
                        aria-hidden="true"
                      />
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8F6014]">
                        {item.location}
                      </span>
                    </div>
                    <p className="text-sm sm:text-[15px] text-[#2E2A25] leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E7DECB]">
                    <p className="font-adj-serif text-base font-bold text-[#1B1917]">
                      {item.author}
                    </p>
                    <p className="text-xs text-[#6B645A] mt-0.5">{item.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION 6: INTERACTIVE PA & NJ SERVICE AREA DIRECTORY ────────── */}
        <section id="areas" className="bg-white py-16 lg:py-24 scroll-mt-20">
          <div className="max-w-[1260px] mx-auto px-5 sm:px-8 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-3">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#1B1917] leading-tight">
                  Local coverage across{" "}
                  <em className="italic text-[#C99035]">
                    Greater Philadelphia &amp; New Jersey.
                  </em>
                </h2>
                <p className="text-sm sm:text-base text-[#4E4A44] leading-relaxed max-w-2xl">
                  Headquartered in Huntingdon Valley, PA, our vetted adjuster
                  and contractor network dispatches across Bucks, Montgomery,
                  Philadelphia, Chester, Delaware, South Jersey, and Central
                  Jersey.
                </p>
              </div>
              <div className="lg:col-span-5">
                <label htmlFor="town-search" className="sr-only">
                  Filter towns in selected county
                </label>
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-[#6B645A] absolute left-4 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    id="town-search"
                    type="search"
                    value={townQuery}
                    onChange={(e) => setTownQuery(e.target.value)}
                    placeholder={`Search towns in ${activeCounty.name}...`}
                    className="w-full rounded-full bg-[#FBF8F1] border border-[#D8BE89] pl-11 pr-4 py-3 text-sm text-[#1B1917] placeholder:text-[#6B645A] focus:outline-none focus:ring-2 focus:ring-[#C99035]"
                  />
                </div>
              </div>
            </div>

            {/* County Tabs */}
            <div className="flex flex-wrap gap-2.5">
              {SERVICE_AREAS.map((area) => {
                const active = area.id === activeCountyId;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => {
                      setActiveCountyId(area.id);
                      setTownQuery("");
                    }}
                    aria-pressed={active}
                    className={`cursor-pointer px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-colors min-h-[44px] ${
                      active
                        ? "bg-[#C99035] text-white border-[#C99035]"
                        : "bg-[#FBF8F1] text-[#2E2A25] border-[#E7DECB] hover:border-[#C99035]"
                    }`}
                  >
                    {area.name} ({area.countLabel})
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 rounded-2xl bg-[#FBF8F1] border border-[#E7DECB] p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E7DECB]">
                  <div>
                    <h3 className="text-xl font-bold text-[#1B1917]">
                      {activeCounty.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4E4A44] mt-0.5">
                      {activeCounty.summary}
                    </p>
                  </div>
                </div>

                {filteredTowns.length === 0 ? (
                  <div className="py-6 text-sm text-[#4E4A44] space-y-2">
                    <p>
                      No township matched &ldquo;{townQuery}&rdquo; in{" "}
                      {activeCounty.name}.
                    </p>
                    <button
                      type="button"
                      onClick={() => setTownQuery("")}
                      className="cursor-pointer text-xs font-semibold text-[#8F6014] underline"
                    >
                      Clear filter
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {filteredTowns.map((town) => (
                      <button
                        key={town}
                        type="button"
                        onClick={() =>
                          jumpToConsultation({
                            location: `${town} (${activeCounty.name})`,
                          })
                        }
                        className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-[#F4EEE1] border border-[#E7DECB] hover:border-[#C99035] text-xs sm:text-sm font-medium text-[#1B1917] transition-colors"
                      >
                        <MapPin
                          className="w-3.5 h-3.5 text-[#C99035]"
                          aria-hidden="true"
                        />
                        <span>{town}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Claim Resource Center HQ Card */}
              <div className="lg:col-span-4 rounded-2xl bg-[#1B1917] text-[#FBF8F1] p-6 sm:p-7 space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#E0A84B]">
                  <Home className="w-4 h-4" aria-hidden="true" />
                  <span>Your Claim Resource Center</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Huntingdon Valley Office
                  </h3>
                  <p className="text-sm text-[#D6CEC0] mt-2 leading-relaxed">
                    {ADJUSTERING_CONTACT.address}
                  </p>
                </div>
                <div className="space-y-2.5 pt-2 border-t border-[#3A352E] text-sm">
                  <a
                    href={ADJUSTERING_CONTACT.phoneHref}
                    className="flex items-center gap-2.5 text-white hover:text-[#E0A84B] font-semibold"
                  >
                    <Phone className="w-4 h-4 text-[#E0A84B]" aria-hidden="true" />
                    <span>{ADJUSTERING_CONTACT.phoneDisplay}</span>
                  </a>
                  <a
                    href={ADJUSTERING_CONTACT.emailHref}
                    className="flex items-center gap-2.5 text-[#D6CEC0] hover:text-[#E0A84B]"
                  >
                    <Mail className="w-4 h-4 text-[#E0A84B]" aria-hidden="true" />
                    <span>{ADJUSTERING_CONTACT.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 7: FREQUENTLY ASKED QUESTIONS ────────────────────────── */}
        <section
          id="faq"
          className="bg-[#FBF8F1] border-t border-[#E7DECB] py-16 lg:py-24 scroll-mt-20"
        >
          <div className="max-w-[1000px] mx-auto px-5 sm:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2.5">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1B1917]">
                Frequently Asked{" "}
                <em className="italic text-[#C99035]">Questions</em>
              </h2>
              <p className="text-sm sm:text-base text-[#4E4A44]">
                Clear answers on our free referral model, adjuster licensing,
                response times, and PA/NJ coverage.
              </p>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-2xl bg-white border border-[#E7DECB] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="cursor-pointer w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FBF8F1]/60 transition-colors"
                    >
                      <span className="font-adj-serif text-base sm:text-lg font-bold text-[#1B1917]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#8F6014] shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-1 text-sm sm:text-[15px] text-[#4E4A44] leading-relaxed border-t border-[#E7DECB]/60">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── SECTION 8: FREE CONSULTATION & CLAIM REVIEW FORM ─────────────── */}
        <section
          id="consultation-form"
          className="bg-white border-t border-[#E7DECB] py-16 lg:py-24 scroll-mt-20"
        >
          <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-3">
                  <h2 className="text-3xl sm:text-4xl font-bold text-[#1B1917] leading-tight">
                    Book your free{" "}
                    <em className="italic text-[#C99035]">consultation</em>
                  </h2>
                  <p className="text-sm sm:text-base text-[#4E4A44] leading-relaxed">
                    Whether you need a licensed public adjuster in Philadelphia,
                    emergency roof tarping in Bucks or Montgomery County, or
                    siding repair in Central Jersey, we match you within 24
                    hours — at zero upfront referral cost.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#FBF8F1] border border-[#E7DECB] p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone
                      className="w-4 h-4 text-[#8F6014] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#6B645A]">
                        Direct &amp; 24/7 Emergency Line
                      </p>
                      <a
                        href={ADJUSTERING_CONTACT.phoneHref}
                        className="text-base font-bold text-[#1B1917] hover:text-[#8F6014]"
                      >
                        {ADJUSTERING_CONTACT.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      className="w-4 h-4 text-[#8F6014] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#6B645A]">
                        Email Claim Support
                      </p>
                      <a
                        href={ADJUSTERING_CONTACT.emailHref}
                        className="text-sm font-semibold text-[#1B1917] hover:text-[#8F6014]"
                      >
                        {ADJUSTERING_CONTACT.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 text-[#8F6014] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#6B645A]">
                        Headquarters
                      </p>
                      <p className="text-sm text-[#2E2A25]">
                        {ADJUSTERING_CONTACT.address}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-3xl bg-[#FBF8F1] border border-[#E7DECB] p-6 sm:p-10 shadow-[0_20px_50px_-28px_rgba(27,25,23,0.16)]">
                  {formStatus === "success" ? (
                    <div className="py-8 text-center space-y-4">
                      <div className="w-14 h-14 rounded-full bg-white border border-[#D8BE89] text-[#8F6014] flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                      </div>
                      <h3 className="text-2xl font-bold text-[#1B1917]">
                        Claim Consultation Request Ready
                      </h3>
                      <p className="text-sm sm:text-base text-[#4E4A44] max-w-md mx-auto leading-relaxed">
                        Thank you,{" "}
                        <strong className="text-[#1B1917]">
                          {formData.name}
                        </strong>
                        . Your request for{" "}
                        <strong className="text-[#1B1917]">
                          {formData.service}
                        </strong>{" "}
                        in {formData.location} is prepared.
                      </p>
                      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                        <a
                          href={`mailto:${ADJUSTERING_CONTACT.email}?subject=${encodeURIComponent(
                            `Adjustering Consultation: ${formData.service} — ${formData.location}`
                          )}&body=${encodeURIComponent(
                            `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nLocation: ${formData.location}\nService Needed: ${formData.service}\nUrgency: ${formData.urgency}\n\nDamage Details:\n${formData.details}`
                          )}`}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C99035] hover:bg-[#B37C24] text-white font-semibold text-sm transition-colors"
                        >
                          <Mail className="w-4 h-4" aria-hidden="true" />
                          <span>Send to {ADJUSTERING_CONTACT.email}</span>
                        </a>
                        <a
                          href={ADJUSTERING_CONTACT.phoneHref}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#D8BE89] hover:bg-[#F4EEE1] text-sm font-semibold text-[#1B1917]"
                        >
                          <Phone className="w-4 h-4 text-[#8F6014]" aria-hidden="true" />
                          <span>Call {ADJUSTERING_CONTACT.phoneDisplay}</span>
                        </a>
                        <button
                          type="button"
                          onClick={resetForm}
                          className="cursor-pointer px-4 py-3 rounded-full text-xs font-semibold text-[#555048] hover:text-[#1B1917] underline"
                        >
                          Reset Form
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleFormSubmit}
                      noValidate
                      className="space-y-5"
                    >
                      {formStatus === "error" && formErrors.length > 0 && (
                        <div
                          role="alert"
                          className="rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-900 space-y-1"
                        >
                          <div className="flex items-center gap-2 font-bold">
                            <AlertCircle
                              className="w-4 h-4 shrink-0"
                              aria-hidden="true"
                            />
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
                          <label
                            htmlFor="adj-name"
                            className="block text-xs font-semibold text-[#2E2A25] mb-1.5"
                          >
                            Full Name *
                          </label>
                          <input
                            id="adj-name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) =>
                              setFormData((p) => ({
                                ...p,
                                name: e.target.value,
                              }))
                            }
                            placeholder="Mike Reynolds"
                            className="w-full rounded-xl bg-white text-[#1B1917] px-4 py-3 text-sm border border-[#D8BE89] focus:outline-none focus:ring-2 focus:ring-[#C99035]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="adj-phone"
                            className="block text-xs font-semibold text-[#2E2A25] mb-1.5"
                          >
                            Phone Number *
                          </label>
                          <input
                            id="adj-phone"
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData((p) => ({
                                ...p,
                                phone: e.target.value,
                              }))
                            }
                            placeholder="(610) 555-0148"
                            className="w-full rounded-xl bg-white text-[#1B1917] px-4 py-3 text-sm border border-[#D8BE89] focus:outline-none focus:ring-2 focus:ring-[#C99035]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="adj-email"
                            className="block text-xs font-semibold text-[#2E2A25] mb-1.5"
                          >
                            Email Address *
                          </label>
                          <input
                            id="adj-email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) =>
                              setFormData((p) => ({
                                ...p,
                                email: e.target.value,
                              }))
                            }
                            placeholder="homeowner@example.com"
                            className="w-full rounded-xl bg-white text-[#1B1917] px-4 py-3 text-sm border border-[#D8BE89] focus:outline-none focus:ring-2 focus:ring-[#C99035]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="adj-location"
                            className="block text-xs font-semibold text-[#2E2A25] mb-1.5"
                          >
                            City / County (PA or NJ) *
                          </label>
                          <input
                            id="adj-location"
                            type="text"
                            required
                            value={formData.location}
                            onChange={(e) =>
                              setFormData((p) => ({
                                ...p,
                                location: e.target.value,
                              }))
                            }
                            placeholder="Huntingdon Valley / Bucks County"
                            className="w-full rounded-xl bg-white text-[#1B1917] px-4 py-3 text-sm border border-[#D8BE89] focus:outline-none focus:ring-2 focus:ring-[#C99035]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="adj-service"
                            className="block text-xs font-semibold text-[#2E2A25] mb-1.5"
                          >
                            How Can We Help?
                          </label>
                          <select
                            id="adj-service"
                            value={formData.service}
                            onChange={(e) =>
                              setFormData((p) => ({
                                ...p,
                                service: e.target.value,
                              }))
                            }
                            className="w-full rounded-xl bg-white text-[#1B1917] px-4 py-3 text-sm border border-[#D8BE89] focus:outline-none focus:ring-2 focus:ring-[#C99035]"
                          >
                            <option value="Public Adjusting Services">
                              Public Adjusting Services
                            </option>
                            <option value="24/7 Emergency Services & Tarping">
                              24/7 Emergency Services &amp; Tarping
                            </option>
                            <option value="Roofing & Storm Repair">
                              Roofing &amp; Storm Repair
                            </option>
                            <option value="Siding & Gutter Restoration">
                              Siding &amp; Gutter Restoration
                            </option>
                            <option value="Property Restoration Services">
                              Property Restoration Services
                            </option>
                            <option value="Fire & Smoke Claim Advocacy">
                              Fire &amp; Smoke Claim Advocacy
                            </option>
                            <option value="Water Damage & Leak Investigation">
                              Water Damage &amp; Leak Investigation
                            </option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="adj-urgency"
                            className="block text-xs font-semibold text-[#2E2A25] mb-1.5"
                          >
                            Response Timeline
                          </label>
                          <select
                            id="adj-urgency"
                            value={formData.urgency}
                            onChange={(e) =>
                              setFormData((p) => ({
                                ...p,
                                urgency: e.target.value,
                              }))
                            }
                            className="w-full rounded-xl bg-white text-[#1B1917] px-4 py-3 text-sm border border-[#D8BE89] focus:outline-none focus:ring-2 focus:ring-[#C99035]"
                          >
                            <option value="Standard Review (Under 24 Hours)">
                              Standard Review (Under 24 Hours)
                            </option>
                            <option value="24/7 Emergency Dispatch (Same-Day)">
                              24/7 Emergency Dispatch (Same-Day)
                            </option>
                            <option value="Denied or Lowball Claim Second Opinion">
                              Denied or Lowball Claim Second Opinion
                            </option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="adj-details"
                          className="block text-xs font-semibold text-[#2E2A25] mb-1.5"
                        >
                          Briefly Describe the Property Damage (Optional)
                        </label>
                        <textarea
                          id="adj-details"
                          rows={3}
                          value={formData.details}
                          onChange={(e) =>
                            setFormData((p) => ({
                              ...p,
                              details: e.target.value,
                            }))
                          }
                          placeholder="e.g., Wind tore shingles near the ridge last night, water stain showing on upstairs ceiling..."
                          className="w-full rounded-xl bg-white text-[#1B1917] px-4 py-3 text-sm border border-[#D8BE89] focus:outline-none focus:ring-2 focus:ring-[#C99035]"
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                        <p className="text-xs text-[#555048]">
                          100% free referral matching. Adjustering only connects
                          you with licensed, insured PA &amp; NJ experts.
                        </p>
                        <button
                          type="submit"
                          disabled={formStatus === "submitting"}
                          className="cursor-pointer shrink-0 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#C99035] hover:bg-[#B37C24] disabled:opacity-60 text-white font-semibold text-sm transition-colors min-h-[48px]"
                        >
                          {formStatus === "submitting" ? (
                            <>
                              <Loader2
                                className="w-4 h-4 animate-spin"
                                aria-hidden="true"
                              />
                              <span>Preparing...</span>
                            </>
                          ) : (
                            <>
                              <span>Request Free Claim Review</span>
                              <ArrowRight
                                className="w-4 h-4"
                                aria-hidden="true"
                              />
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── CLEAN EDITORIAL CHARCOAL FOOTER ────────────────────────────────── */}
      <footer className="bg-[#1B1917] text-[#D6CEC0] pt-12 pb-24">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-[#3A352E]">
          <div className="space-y-2.5">
            <img
              src="/assets/adjustering/logo-adjustering-light.png"
              alt="Adjustering — Link • Claim • Restore"
              width={136}
              height={64}
              className="h-11 w-auto object-contain"
            />
            <p className="text-xs text-[#BFB6A6]">
              {ADJUSTERING_CONTACT.address} • {ADJUSTERING_CONTACT.phoneDisplay}
            </p>
          </div>

          <div
            aria-label="Original footer menu (non-linked preview)"
            className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#D6CEC0]"
          >
            {ORIGINAL_MENU_ITEMS.slice(0, 7).map((item) => (
              <span key={item} className="cursor-default select-none">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#BFB6A6]">
          <span>
            © 2025–2026 Adjustering. {ADJUSTERING_CONTACT.legalEntity}.
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setAuditModalOpen(true)}
              className="cursor-pointer text-[#E0A84B] font-semibold hover:underline"
            >
              View Live Site Audit &amp; Redesign Notes
            </button>
            <span>•</span>
            <span>
              Redesign demo by{" "}
              <a
                href={ADJUSTERING_CONTACT.miskatPortfolio}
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

      {/* ── FLOATING AUDIT & DEMO BAR ──────────────────────────────────────── */}
      <div
        role="complementary"
        aria-label="Live site audit and redesign credit"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-24px)] sm:w-auto max-w-[96vw]"
      >
        <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-2 sm:gap-3.5 px-4 sm:px-5 py-2.5 rounded-full bg-[#1B1917]/95 backdrop-blur-md border border-[#3A352E] text-[#FBF8F1] shadow-[0_18px_40px_-12px_rgba(27,25,23,0.48)] text-xs sm:text-[13px]">
          <button
            type="button"
            onClick={() => setAuditModalOpen(true)}
            className="cursor-pointer inline-flex items-center gap-1.5 font-semibold text-[#E0A84B] hover:text-white transition-colors whitespace-nowrap"
          >
            <FileSearch className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>View Live Site Audit &amp; Redesign Notes</span>
          </button>
          <span className="text-[#6B645A]" aria-hidden="true">
            •
          </span>
          <span className="text-[#D6CEC0] whitespace-nowrap">
            Redesign demo by{" "}
            <a
              href={ADJUSTERING_CONTACT.miskatPortfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white hover:text-[#E0A84B] underline underline-offset-2 transition-colors"
            >
              Miskat Hossain
            </a>
          </span>
        </div>
      </div>

      {/* ── MODAL: EXECUTIVE SITE AUDIT & REDESIGN PROPOSAL ────────────────── */}
      {auditModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="adj-audit-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAuditModalOpen(false);
          }}
        >
          <div className="bg-white text-[#1B1917] rounded-2xl border border-[#E7DECB] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 z-10 bg-[#1B1917] text-white px-6 py-4 flex items-center justify-between gap-4 border-b border-[#3A352E]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E0A84B]">
                  Conversion, UX &amp; Technical Audit
                </p>
                <h3
                  id="adj-audit-title"
                  className="text-lg sm:text-xl font-bold text-white mt-0.5"
                >
                  Executive Site Audit: adjustering.com
                </h3>
                <p className="text-xs text-[#D6CEC0] mt-0.5">
                  Prepared by Miskat Hossain • Web Strategist &amp; Conversion
                  Designer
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

            <div className="p-6 sm:p-7 space-y-6">
              {/* Executive Summary */}
              <div className="rounded-2xl bg-[#FBF8F1] border border-[#D8BE89] p-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#8F6014]">
                  Executive Summary
                </p>
                <p className="text-sm sm:text-[15px] text-[#2E2A25] leading-relaxed">
                  Adjustering delivers an essential bridge for PA &amp; NJ
                  property owners—connecting them with licensed public adjusters
                  and vetted restoration crews at{" "}
                  <strong className="text-[#1B1917]">$0 upfront cost</strong>.
                  However, an inspection of the live{" "}
                  <span className="font-medium">adjustering.com</span> build
                  uncovered critical copy swaps, unedited template leakage, and
                  structural SEO errors that quietly reduce trust and cost high-intent
                  emergency calls.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  {AUDIT_SCORECARD.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl bg-white border border-[#E7DECB] p-3.5"
                    >
                      <p className="font-adj-serif adj-num text-2xl font-bold text-[#1B1917]">
                        {stat.value}
                      </p>
                      <p className="text-xs font-bold text-[#8F6014] mt-0.5">
                        {stat.label}
                      </p>
                      <p className="text-[11px] text-[#555048] mt-0.5">
                        {stat.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Prioritized Findings */}
              <div className="space-y-4">
                {AUDIT_COMPARISON.map((row) => (
                  <div
                    key={row.area}
                    className="rounded-2xl border border-[#E7DECB] bg-[#FBF8F1] p-4 sm:p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm sm:text-base font-bold text-[#1B1917]">
                        {row.area}
                      </p>
                      <span
                        className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                          row.severity === "Critical"
                            ? "bg-red-100 text-red-900"
                            : row.severity === "High Impact"
                            ? "bg-amber-100 text-amber-900"
                            : "bg-stone-200 text-stone-800"
                        }`}
                      >
                        {row.severity}
                      </span>
                    </div>

                    <p className="text-xs sm:text-[13px] text-[#4E4A44] leading-relaxed">
                      <strong className="text-[#1B1917]">
                        Why it affects conversions:
                      </strong>{" "}
                      {row.businessImpact}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-[13px]">
                      <div className="rounded-xl bg-red-50/90 border border-red-200/80 p-3.5 text-red-950">
                        <span className="block font-bold text-red-800 mb-1">
                          Before (adjustering.com)
                        </span>
                        <p className="leading-relaxed">{row.beforeIssue}</p>
                      </div>
                      <div className="rounded-xl bg-white border border-[#D8BE89] p-3.5 text-[#1B1917]">
                        <span className="block font-bold text-[#8F6014] mb-1">
                          After (This Redesign Demo)
                        </span>
                        <p className="leading-relaxed">{row.afterSolution}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Hire Miskat CTA Block */}
              <div className="rounded-2xl bg-[#1B1917] text-[#FBF8F1] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="space-y-1.5 max-w-md">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E0A84B]">
                    Next Step • Full Production Rollout
                  </p>
                  <h4 className="font-adj-serif text-xl sm:text-2xl font-bold text-white leading-snug">
                    Want me to deploy this across your full site?
                  </h4>
                  <p className="text-xs sm:text-sm text-[#D6CEC0] leading-relaxed">
                    I can rebuild your complete multi-page site (Claims,
                    Roofing, Restoration, Fire Damage &amp; 37+ PA/NJ Local Area
                    SEO pages), wire up clean GHL/CRM lead routing, and launch
                    without downtime.
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 shrink-0">
                  <a
                    href={ADJUSTERING_CONTACT.miskatPortfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#C99035] hover:bg-[#B37C24] text-white font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap"
                  >
                    <span>Hire Miskat Hossain</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={`${ADJUSTERING_CONTACT.miskatPortfolio}/work`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#3A352E] hover:border-[#E0A84B] text-[#D6CEC0] hover:text-white font-medium text-xs transition-colors whitespace-nowrap"
                  >
                    <span>View Case Studies</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
