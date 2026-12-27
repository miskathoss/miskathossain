"use client";

import React, { useEffect, useRef, useState } from "react";
import "./tokens.css";
import {
  ABOUT_CHAPTERS,
  ASSETS,
  CORPORATE_CLIENTS,
  EXPERIENCE_PILLARS,
  INQUIRY_TOPICS,
  KEYNOTE_THEMES,
  LINKEDIN_URL,
  NAV_ITEMS,
  OFFICIAL_CONNECT_URL,
  OFFICIAL_SITE_URL,
  PROOF_HIGHLIGHTS,
  SKYTEAM_AIRLINES,
  SPEAKING_ENGAGEMENTS,
  TESTIMONIALS,
  VENTURES,
  type Testimonial,
} from "./data";

type AudienceTab = "corporate" | "speaking";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function DaphneParasClient() {
  const [scrollPct, setScrollPct] = useState(0);
  const [activeNav, setActiveNav] = useState("#speaking");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [audienceTab, setAudienceTab] = useState<AudienceTab>("corporate");
  const [chapterId, setChapterId] = useState<string>(ABOUT_CHAPTERS[0].id);
  const [voiceId, setVoiceId] = useState<string>(TESTIMONIALS[0].id);
  const [modalTestimonial, setModalTestimonial] = useState<Testimonial | null>(
    null
  );
  const [reelOpen, setReelOpen] = useState(false);

  // Inquiry form state
  const [selectedTopic, setSelectedTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const connectRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace("#", ""));
    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveNav(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalTestimonial(null);
        setReelOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const locked = Boolean(modalTestimonial) || reelOpen;
    if (!locked) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [modalTestimonial, reelOpen]);

  const jumpToInquiry = (topic: string) => {
    setSelectedTopic(topic);
    setPreparedSummary(null);
    setMobileOpen(false);
    connectRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleInquirySubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName) {
      nextErrors.name = "Please share your name so Daphne knows who is reaching out.";
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!trimmedMsg) {
      nextErrors.message = "Add a brief note about your event, team, or goals.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setPreparedSummary(null);
      return;
    }

    const lines = [
      `Topic: ${selectedTopic}`,
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      organization.trim() ? `Organization: ${organization.trim()}` : null,
      eventDate.trim() ? `Target Date / Location: ${eventDate.trim()}` : null,
      "",
      trimmedMsg,
    ].filter((line): line is string => line !== null);

    setPreparedSummary(lines.join("\n"));
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const activeChapter =
    ABOUT_CHAPTERS.find((c) => c.id === chapterId) ?? ABOUT_CHAPTERS[0];
  const activeVoice =
    TESTIMONIALS.find((t) => t.id === voiceId) ?? TESTIMONIALS[0];
  const displayedLogos =
    audienceTab === "corporate" ? CORPORATE_CLIENTS : SPEAKING_ENGAGEMENTS;

  return (
    <div className="dp-root">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Montserrat:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <a className="dp-skip-link" href="#main-content">
        Skip to main content
      </a>

      {/* Header */}
      <header className="dp-header">
        <div className="dp-wrap dp-nav-inner">
          <a
            href="#top"
            className="dp-brand"
            aria-label="Daphne Paras, return to top"
            onClick={() => setMobileOpen(false)}
          >
            <img
              src={ASSETS.monogram}
              alt="DP gold monogram"
              className="dp-brand-mark"
            />
            <span className="dp-brand-divider" aria-hidden="true" />
            <span className="dp-brand-text">
              <span className="dp-brand-name">Daphne Paras</span>
              <span className="dp-brand-sub">Speaker &middot; Facilitator</span>
            </span>
          </a>

          <nav className="dp-nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="dp-nav-link"
                data-active={activeNav === item.href ? "true" : "false"}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="dp-nav-actions">
            <a
              href="#connect"
              className="dp-btn dp-btn-primary dp-btn-sm"
              onClick={(e) => {
                e.preventDefault();
                jumpToInquiry(INQUIRY_TOPICS[0]);
              }}
            >
              Book Daphne
            </a>
            <button
              type="button"
              className="dp-mobile-toggle"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="dp-mobile-nav"
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <nav
          id="dp-mobile-nav"
          className="dp-mobile-drawer"
          data-open={mobileOpen ? "true" : "false"}
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#connect"
            onClick={(e) => {
              e.preventDefault();
              jumpToInquiry(INQUIRY_TOPICS[0]);
            }}
          >
            Book Daphne &rarr;
          </a>
        </nav>

        <div
          className="dp-progress"
          style={{ width: `${scrollPct.toFixed(1)}%` }}
          aria-hidden="true"
        />
      </header>

      <main id="main-content">
        {/* Hero */}
        <section id="top" className="dp-hero">
          <div className="dp-wrap dp-hero-grid">
            <div className="dp-hero-copy">
              <span className="dp-eyebrow">
                Keynote Speaker &middot; Master Facilitator &middot; Founder, Executive Training Authority
              </span>
              <h1 className="dp-h1">
                Command the room.
                <em>Lead with authority.</em>
              </h1>
              <p className="dp-hero-lede">
                From corporate boardrooms to global stages, Daphne Paras helps
                leaders and teams strengthen executive presence, communicate
                with clarity, and move rooms into action.
              </p>
              <div className="dp-hero-ctas">
                <button
                  type="button"
                  className="dp-btn dp-btn-primary"
                  onClick={() => jumpToInquiry("Keynote Speaking")}
                >
                  Book Daphne to Speak <span aria-hidden="true">&rarr;</span>
                </button>
                <a href="#speaking" className="dp-btn dp-btn-outline">
                  Explore Executive Training
                </a>
              </div>
              <div className="dp-hero-meta" aria-label="Selected credentials">
                <div className="dp-meta-item">
                  <b>Leadership &amp; Teams</b>
                  <span>Including professionals from Google, Salesforce, Delta Air Lines, LinkedIn, General Motors, Pinterest, SkyTeam and IAB</span>
                </div>
                <div className="dp-meta-item">
                  <b>Credentials</b>
                  <span>MSEd (Health Education) &middot; Master Firewalk Instructor (Sundoor)</span>
                </div>
              </div>
            </div>

            <div className="dp-hero-media">
              <div className="dp-hero-frame-outline" aria-hidden="true" />
              <div className="dp-hero-arch">
                <img
                  src={ASSETS.heroBurgundy}
                  alt="Daphne Paras wearing a tailored burgundy suit against a warm sand backdrop"
                />
              </div>
              <div className="dp-hero-caption">
                <small>Founder &middot; ETA &amp; Sacred Seeker</small>
                <strong>Executive presence with genuine warmth.</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Stage Presence Band */}
        <section className="dp-dark dp-stage-band" aria-labelledby="stage-heading">
          <div className="dp-wrap">
            <div className="dp-stage-head">
              <div>
                <span className="dp-eyebrow">On Stage &amp; In The Room</span>
                <h2 id="stage-heading" className="dp-h2" style={{ marginTop: 14 }}>
                  Some Things Are Better <em>Experienced.</em>
                </h2>
              </div>
              <p className="dp-body">
                Experience the presence, connection, and energy that make every
                keynote, leadership workshop, and breakthrough gathering
                uniquely Daphne.
              </p>
            </div>

            <button
              type="button"
              className="dp-stage-player"
              onClick={() => setReelOpen(true)}
              aria-label="Open keynote stage highlights preview"
            >
              <img
                src={ASSETS.stageRoom}
                alt="Daphne Paras on stage under a crystal chandelier with the entire audience raising their hands"
              />
              <span className="dp-stage-scrim">
                <span className="dp-stage-badge">
                  Live Room Atmosphere &middot; Preview
                </span>
                <span className="dp-stage-center">
                  <span className="dp-play-ring" aria-hidden="true">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.8-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
                    </svg>
                  </span>
                </span>
                <span className="dp-stage-bottom">
                  <span>Every room leaves changed.</span>
                  <small>Open stage reel highlights &rarr;</small>
                </span>
              </span>
            </button>

            <div className="dp-proof-row">
              {PROOF_HIGHLIGHTS.map((item) => (
                <div key={item.value} className="dp-proof-cell">
                  <b>{item.value}</b>
                  <p>{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="dp-philosophy" aria-labelledby="philosophy-heading">
          <div className="dp-wrap dp-phil-grid">
            <div className="dp-phil-copy">
              <span className="dp-eyebrow">Philosophy</span>
              <h2 id="philosophy-heading" className="dp-h2">
                Leadership Begins with <em>Connection.</em>
              </h2>
              <p className="dp-body">
                Whether addressing hundreds from a stage or connecting
                one-on-one, Daphne brings a rare combination of commanding
                presence and genuine human connection.
              </p>
              <p className="dp-body">
                She creates environments where people feel seen, invited, and
                empowered to discover what they&rsquo;re capable of.
              </p>
              <p className="dp-body">
                Her approach goes beyond inspiration, offering practical tools
                and meaningful experiences that help people recognize their
                potential and turn insight into action.
              </p>
              <blockquote className="dp-phil-quote">
                &ldquo;The practical and the profound. The strategic and the
                intuitive.&rdquo;
              </blockquote>
            </div>

            <div className="dp-phil-media">
              <div className="dp-phil-main">
                <img
                  src={ASSETS.workshopLaughter}
                  alt="Daphne Paras leading an interactive workshop session filled with laughter"
                />
              </div>
              <div className="dp-phil-inset">
                <img
                  src={ASSETS.skylineSpeaking}
                  alt="Daphne Paras speaking with a microphone overlooking a city skyline"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Client Matrix */}
        <section className="dp-clients" aria-labelledby="clients-heading">
          <div className="dp-wrap">
            <div className="dp-clients-top">
              <div style={{ maxWidth: 640 }}>
                <span className="dp-eyebrow">Trusted Across Industries</span>
                <h2 id="clients-heading" className="dp-h2" style={{ marginTop: 12 }}>
                  Experience That Speaks for Itself.
                </h2>
                <p className="dp-body" style={{ marginTop: 14 }}>
                  Daphne has worked with leaders and teams across industries,
                  cultures, and borders, including professionals from some of
                  the world&rsquo;s most recognized organizations.
                </p>
              </div>

              <div
                className="dp-seg-tabs"
                role="tablist"
                aria-label="Filter organizations by engagement type"
              >
                <button
                  type="button"
                  role="tab"
                  className="dp-seg-tab"
                  aria-selected={audienceTab === "corporate"}
                  onClick={() => setAudienceTab("corporate")}
                >
                  Corporate &amp; Executive ({CORPORATE_CLIENTS.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  className="dp-seg-tab"
                  aria-selected={audienceTab === "speaking"}
                  onClick={() => setAudienceTab("speaking")}
                >
                  Keynotes &amp; Events ({SPEAKING_ENGAGEMENTS.length})
                </button>
              </div>
            </div>

            <div className="dp-logo-matrix" role="tabpanel">
              {displayedLogos.map((org) => (
                <div key={org} className="dp-logo-cell">
                  {org}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Speaking & Experiences */}
        <section
          id="speaking"
          className="dp-speaking"
          aria-labelledby="speaking-heading"
        >
          <div className="dp-wrap">
            <div className="dp-sec-head">
              <div style={{ maxWidth: 660 }}>
                <span className="dp-eyebrow">Speaking &amp; Experiences</span>
                <h2 id="speaking-heading" className="dp-h2" style={{ marginTop: 12 }}>
                  Different Stages. <em>One Powerful Connection.</em>
                </h2>
              </div>
              <p className="dp-body" style={{ maxWidth: 440 }}>
                From executive gatherings to transformational events, every
                engagement is designed to move audiences from insight into
                action.
              </p>
            </div>

            <div className="dp-pillars-grid">
              {EXPERIENCE_PILLARS.map((pillar) => {
                const quote = TESTIMONIALS.find(
                  (t) => t.id === pillar.testimonialId
                );
                return (
                  <article key={pillar.id} className="dp-pillar-card">
                    <div className="dp-pillar-media">
                      <img
                        src={pillar.image}
                        alt={pillar.imageAlt}
                        style={{
                          objectPosition: pillar.imagePosition ?? "50% 20%",
                        }}
                      />
                      <span className="dp-pillar-num">{pillar.num}</span>
                    </div>
                    <div className="dp-pillar-body">
                      <p className="dp-pillar-sub">{pillar.headline}</p>
                      <h3 className="dp-pillar-title">{pillar.title}</h3>
                      {pillar.paragraphs.map((p) => (
                        <p key={p} className="dp-body">
                          {p}
                        </p>
                      ))}

                      {quote && (
                        <div className="dp-pillar-quote">
                          <blockquote>&ldquo;{quote.pullQuote}&rdquo;</blockquote>
                          <div className="dp-pillar-quote-meta">
                            <span>
                              <strong>{quote.name}</strong> &middot;{" "}
                              {quote.role}, {quote.organization}
                            </span>
                            <button
                              type="button"
                              className="dp-inline-link"
                              aria-expanded={modalTestimonial?.id === quote.id}
                              onClick={() => setModalTestimonial(quote)}
                            >
                              Read Full Testimonial +
                            </button>
                          </div>
                        </div>
                      )}

                      <div className="dp-pillar-foot">
                        {pillar.ctaType === "external" ? (
                          <a
                            href={pillar.ctaValue}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dp-btn dp-btn-outline dp-btn-sm"
                          >
                            {pillar.ctaLabel} <span aria-hidden="true">&rarr;</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            className="dp-btn dp-btn-primary dp-btn-sm"
                            onClick={() => jumpToInquiry(pillar.ctaValue)}
                          >
                            {pillar.ctaLabel} <span aria-hidden="true">&rarr;</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Keynote Themes */}
        <section
          id="themes"
          className="dp-dark dp-themes"
          aria-labelledby="themes-heading"
        >
          <div className="dp-wrap">
            <span className="dp-eyebrow">Keynote Themes</span>
            <h2 id="themes-heading" className="dp-h2" style={{ marginTop: 14 }}>
              Meaningful Messages. <em>Lasting Impact.</em>
            </h2>
            <p className="dp-body" style={{ maxWidth: 640, marginTop: 16 }}>
              Every audience is different. Daphne draws from a broad range of
              expertise to craft keynotes tailored to the people, purpose, and
              desired outcome of each event.
            </p>

            <div className="dp-themes-list">
              {KEYNOTE_THEMES.map((theme) => (
                <div key={theme.num} className="dp-theme-row">
                  <span className="dp-theme-num">{theme.num}</span>
                  <h3 className="dp-theme-title">{theme.title}</h3>
                  <p className="dp-theme-desc">{theme.summary}</p>
                </div>
              ))}
            </div>

            <p className="dp-themes-note">
              These themes are starting points, not a fixed menu of
              presentations. Each keynote is customized to the audience, the
              occasion, and the desired outcome.
            </p>
          </div>
        </section>

        {/* Global Case Study — SkyTeam RISE */}
        <section className="dp-case" aria-labelledby="case-heading">
          <div className="dp-wrap dp-case-grid">
            <div>
              <div className="dp-case-photo">
                <img
                  src={ASSETS.skyteamAmsterdam}
                  alt="Daphne Paras facilitating the SkyTeam RISE leadership workshop for women in aviation in Amsterdam"
                />
              </div>
              <span className="dp-case-location">Amsterdam, Netherlands</span>
            </div>

            <div>
              <span className="dp-eyebrow">
                International Leadership Facilitation
              </span>
              <h2 id="case-heading" className="dp-h2" style={{ marginTop: 14 }}>
                Leadership Beyond <em>Borders.</em>
              </h2>
              <p className="dp-body" style={{ marginTop: 18 }}>
                For two consecutive years, Daphne facilitated SkyTeam&rsquo;s
                2.5-day RISE leadership workshop for women in aviation,
                working with 22 leaders from around the world&mdash;only one of
                whom was a native English speaker.
              </p>
              <p className="dp-body" style={{ marginTop: 14 }}>
                Among them were pioneering female pilots, airline presidents,
                and senior leaders representing ten international carriers.
              </p>

              <div className="dp-airline-grid" aria-label="Participating airlines">
                {SKYTEAM_AIRLINES.map((airline) => (
                  <div key={airline} className="dp-airline-item">
                    {airline}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* About Daphne */}
        <section id="about" className="dp-about" aria-labelledby="about-heading">
          <div className="dp-wrap">
            <span className="dp-eyebrow">About Daphne</span>
            <h2 id="about-heading" className="dp-h2" style={{ marginTop: 14 }}>
              Communicator. Educator. <em>Seeker.</em>
            </h2>

            <div
              className="dp-chapter-tabs"
              role="tablist"
              aria-label="Chapters of Daphne Paras's story"
            >
              {ABOUT_CHAPTERS.map((chap) => (
                <button
                  key={chap.id}
                  type="button"
                  role="tab"
                  className="dp-chapter-tab"
                  aria-selected={chapterId === chap.id}
                  onClick={() => setChapterId(chap.id)}
                >
                  {chap.tab}
                </button>
              ))}
            </div>

            <div className="dp-chapter-panel" role="tabpanel">
              <div className="dp-chapter-frame">
                <div
                  className="dp-chapter-img-box"
                  data-blend={activeChapter.imageBlend ? "true" : "false"}
                >
                  <img
                    src={activeChapter.image}
                    alt={activeChapter.imageAlt}
                  />
                </div>
                <p className="dp-chapter-caption">{activeChapter.caption}</p>
              </div>

              <div className="dp-chapter-copy">
                <span className="dp-eyebrow">{activeChapter.eyebrow}</span>
                <h3
                  style={{
                    fontSize: "clamp(30px, 3.4vw, 44px)",
                    lineHeight: 1.1,
                    color: "var(--ink)",
                  }}
                >
                  {activeChapter.title}
                </h3>
                {activeChapter.paragraphs.map((p) => (
                  <p key={p} className="dp-body">
                    {p}
                  </p>
                ))}
                {activeChapter.highlightQuote && (
                  <blockquote className="dp-phil-quote">
                    &ldquo;{activeChapter.highlightQuote}&rdquo;
                  </blockquote>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Venture Ecosystem */}
        <section
          id="ventures"
          className="dp-ventures"
          aria-labelledby="ventures-heading"
        >
          <div className="dp-wrap">
            <div className="dp-sec-head">
              <div style={{ maxWidth: 660 }}>
                <span className="dp-eyebrow">Ways To Work Together</span>
                <h2
                  id="ventures-heading"
                  className="dp-h2"
                  style={{ marginTop: 12 }}
                >
                  Different Paths. <em>One Purpose.</em>
                </h2>
              </div>
              <p className="dp-body" style={{ maxWidth: 460 }}>
                Empowerment is the common thread across every organization
                Daphne leads&mdash;equipping people to recognize their strengths
                and put potential into action.
              </p>
            </div>

            <div className="dp-ventures-grid">
              {VENTURES.map((venture) => (
                <article key={venture.num} className="dp-venture-card">
                  <div className="dp-venture-logo-pad">
                    {venture.logo ? (
                      <img src={venture.logo} alt={venture.logoAlt ?? venture.name} />
                    ) : (
                      <span className="dp-venture-mono" aria-hidden="true">
                        {venture.monogramFallback}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="dp-venture-role">{venture.role}</p>
                    <h3 className="dp-venture-name">{venture.name}</h3>
                  </div>
                  <p className="dp-body">{venture.description}</p>
                  <div className="dp-venture-foot">
                    {venture.url ? (
                      <a
                        href={venture.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="dp-venture-link"
                      >
                        {venture.ctaLabel ?? `Visit ${venture.name}`}{" "}
                        <span aria-hidden="true">&rarr;</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="dp-inline-link"
                        onClick={() => jumpToInquiry("Collaboration / Media")}
                      >
                        Ask about {venture.name}{" "}
                        <span aria-hidden="true">&rarr;</span>
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Voices / Full Testimonials */}
        <section
          id="voices"
          className="dp-voices"
          aria-labelledby="voices-heading"
        >
          <div className="dp-wrap">
            <span className="dp-eyebrow">In Their Words</span>
            <h2 id="voices-heading" className="dp-h2" style={{ marginTop: 14 }}>
              The Experience, <em>Remembered.</em>
            </h2>

            <div className="dp-voice-spotlight" role="tabpanel">
              <p className="dp-eyebrow" style={{ marginBottom: 16 }}>
                {activeVoice.contextTag}
              </p>
              <blockquote className="dp-voice-quote">
                &ldquo;{activeVoice.pullQuote}&rdquo;
              </blockquote>
              <div className="dp-voice-attr">
                <div>
                  <b>{activeVoice.name}</b>
                  <span>
                    {activeVoice.role} &middot; {activeVoice.organization}
                  </span>
                </div>
                <button
                  type="button"
                  className="dp-btn dp-btn-outline dp-btn-sm"
                  aria-expanded={modalTestimonial?.id === activeVoice.id}
                  onClick={() => setModalTestimonial(activeVoice)}
                >
                  Read Full Testimonial +
                </button>
              </div>
            </div>

            <div
              className="dp-voice-tabs"
              role="tablist"
              aria-label="Select a client testimonial"
            >
              {TESTIMONIALS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  className="dp-voice-tab"
                  aria-selected={voiceId === t.id}
                  onClick={() => setVoiceId(t.id)}
                >
                  <strong>{t.name}</strong>
                  <span>{t.organization}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Connect / Inquiry */}
        <section
          ref={connectRef}
          id="connect"
          className="dp-connect"
          aria-labelledby="connect-heading"
        >
          <div className="dp-wrap dp-connect-grid">
            <div className="dp-connect-copy">
              <span className="dp-eyebrow">Connect with Daphne</span>
              <h2 id="connect-heading" className="dp-h2">
                Let&rsquo;s Create Something <em>Meaningful.</em>
              </h2>
              <p className="dp-body">
                Whether you&rsquo;re planning an event, developing your leaders,
                exploring a collaboration, or simply feeling inspired to
                connect, I&rsquo;d love to hear from you.
              </p>

              <div style={{ marginTop: 8 }}>
                <p
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "#f0d7b5",
                    marginBottom: 10,
                  }}
                >
                  Select an inquiry focus
                </p>
                <div className="dp-topic-chips">
                  {INQUIRY_TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      className="dp-topic-chip"
                      data-selected={selectedTopic === topic ? "true" : "false"}
                      onClick={() => setSelectedTopic(topic)}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: 12 }}>
                <a
                  href={OFFICIAL_CONNECT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dp-btn dp-btn-ghost-light dp-btn-sm"
                >
                  Visit Official Connect Page{" "}
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>

            <div className="dp-form-card">
              <form onSubmit={handleInquirySubmit} noValidate>
                <div className="dp-form-row">
                  <div className="dp-field">
                    <label htmlFor="dp-name">Your Name *</label>
                    <input
                      id="dp-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Miller"
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && (
                      <span className="dp-field-error" role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="dp-field">
                    <label htmlFor="dp-email">Email *</label>
                    <input
                      id="dp-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && (
                      <span className="dp-field-error" role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="dp-form-row">
                  <div className="dp-field">
                    <label htmlFor="dp-org">Organization</label>
                    <input
                      id="dp-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Company or association"
                    />
                  </div>

                  <div className="dp-field">
                    <label htmlFor="dp-date">Target Date / Location</label>
                    <input
                      id="dp-date"
                      type="text"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      placeholder="e.g. October · Chicago"
                    />
                  </div>
                </div>

                <div className="dp-field">
                  <label htmlFor="dp-message">
                    About Your Event or Goal *
                  </label>
                  <textarea
                    id="dp-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your audience, desired outcome, or how you'd like to collaborate."
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && (
                    <span className="dp-field-error" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                <button type="submit" className="dp-btn dp-btn-light">
                  Prepare Inquiry Brief <span aria-hidden="true">&rarr;</span>
                </button>

                {preparedSummary && (
                  <div className="dp-form-status" role="status">
                    <strong>Inquiry brief ready.</strong> This preview does not
                    transmit form entries directly&mdash;copy your brief below
                    and paste it into Daphne&rsquo;s official connect page.
                    <div className="dp-form-actions">
                      <button
                        type="button"
                        className="dp-btn dp-btn-light dp-btn-sm"
                        onClick={handleCopySummary}
                      >
                        {copied ? "Copied Brief" : "Copy Inquiry Brief"}
                      </button>
                      <a
                        href={OFFICIAL_CONNECT_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="dp-btn dp-btn-ghost-light dp-btn-sm"
                      >
                        Open daphneparas.com/connect &rarr;
                      </a>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="dp-footer">
        <div className="dp-wrap">
          <div className="dp-footer-grid">
            <div className="dp-footer-brand">
              <a href="#top" className="dp-footer-lockup">
                <img src={ASSETS.monogram} alt="DP gold monogram" />
                <span>Daphne Paras</span>
              </a>
              <p style={{ maxWidth: 380, fontSize: 13.5, lineHeight: 1.7, color: "#d7c7b7" }}>
                Keynote Speaker, Master Facilitator &amp; Transformational
                Leader bringing commanding presence and genuine connection from
                boardrooms to global stages.
              </p>
              <a
                href={OFFICIAL_CONNECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="dp-btn dp-btn-ghost-light dp-btn-sm"
                style={{ alignSelf: "flex-start" }}
              >
                Start a Conversation &rarr;
              </a>
            </div>

            <div className="dp-footer-col">
              <h3>Explore</h3>
              <ul>
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
                <li>
                  <a href="#connect">Connect</a>
                </li>
              </ul>
            </div>

            <div className="dp-footer-col">
              <h3>Ventures</h3>
              <ul>
                {VENTURES.map((venture) => (
                  <li key={venture.num}>
                    {venture.url ? (
                      <a
                        href={venture.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {venture.name}
                      </a>
                    ) : (
                      <a href="#ventures">{venture.name}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="dp-footer-bottom">
            <span>&copy; 2026 Daphne Paras. All rights reserved.</span>
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                href={OFFICIAL_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                daphneparas.com
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Full Testimonial Modal */}
      {modalTestimonial && (
        <div
          className="dp-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dp-modal-title"
          onClick={() => setModalTestimonial(null)}
        >
          <div className="dp-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="dp-modal-close"
              aria-label="Close testimonial"
              onClick={() => setModalTestimonial(null)}
            >
              &times;
            </button>
            <span className="dp-eyebrow">{modalTestimonial.contextTag}</span>
            <h3
              id="dp-modal-title"
              style={{
                fontSize: "clamp(26px, 3vw, 34px)",
                marginTop: 12,
                color: "var(--ink)",
              }}
            >
              {modalTestimonial.name}
            </h3>
            <p
              style={{
                fontSize: 13,
                color: "var(--bronze)",
                fontWeight: 600,
                letterSpacing: "0.06em",
                marginTop: 4,
              }}
            >
              {modalTestimonial.role} &middot; {modalTestimonial.organization}
            </p>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 14,
                marginTop: 24,
              }}
            >
              {modalTestimonial.fullParagraphs.map((para) => (
                <p key={para} className="dp-body">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Stage Reel Preview Modal */}
      {reelOpen && (
        <div
          className="dp-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dp-reel-title"
          onClick={() => setReelOpen(false)}
        >
          <div
            className="dp-modal dp-modal-dark"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="dp-modal-close"
              aria-label="Close stage highlights"
              onClick={() => setReelOpen(false)}
            >
              &times;
            </button>
            <span className="dp-eyebrow" style={{ color: "var(--champagne)" }}>
              Keynote Stage Highlights
            </span>
            <h3
              id="dp-reel-title"
              style={{
                fontSize: "clamp(26px, 3vw, 36px)",
                marginTop: 10,
                color: "#fcf9f4",
              }}
            >
              Live Room Atmosphere
            </h3>
            <div
              style={{
                marginTop: 22,
                border: "1px solid var(--line-dark)",
                overflow: "hidden",
                aspectRatio: "16 / 9",
              }}
            >
              <img
                src={ASSETS.stageRoom}
                alt="Daphne Paras leading an energized keynote room"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <p className="dp-body" style={{ marginTop: 18 }}>
              The full video reel streams directly on Daphne&rsquo;s live site.
              Visit daphneparas.com to watch her stage presence in motion, or
              inquire below for speaking availability and custom keynote topics.
            </p>
            <div className="dp-form-actions" style={{ marginTop: 20 }}>
              <a
                href={OFFICIAL_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="dp-btn dp-btn-light dp-btn-sm"
              >
                Watch on daphneparas.com &rarr;
              </a>
              <button
                type="button"
                className="dp-btn dp-btn-ghost-light dp-btn-sm"
                onClick={() => {
                  setReelOpen(false);
                  jumpToInquiry("Keynote Speaking");
                }}
              >
                Book Daphne
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
