"use client";

import React, { useEffect, useState } from "react";
import "./tokens.css";
import {
  ASSETS,
  FRESHA_URL,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  TREATMENTS,
  WHATSAPP_URL,
  type TreatmentCategory,
} from "./data";

type FilterValue = "all" | TreatmentCategory;

export default function LashByHarrietClient() {
  const [scrolled, setScrolled] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visibleTreatments =
    activeFilter === "all"
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === activeFilter);

  return (
    <div className="lbh-root">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&family=Cormorant+Garamond:ital,wght@1,500;1,600&display=swap"
        rel="stylesheet"
      />

      <header id="site-header" className={scrolled ? "scrolled" : undefined}>
        <div className="wrap header-in">
          <a
            className="logo"
            href="#top"
            aria-label="Lash'd By Harriet, back to top"
          >
            <img
              src={ASSETS.logo}
              alt="Lash'd By Harriet logo"
              width={910}
              height={465}
            />
          </a>
          <nav className="main" aria-label="Main navigation">
            <a href="#treatments">Treatments</a>
            <a href="#about">About Harriet</a>
            <a href="#gallery">Gallery</a>
            <a href="#faqs">FAQs</a>
            <a href="#contact">Contact</a>
          </nav>
          <a
            className="btn btn-solid header-cta"
            href={FRESHA_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book appointment
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <div className="hero">
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <span className="kicker">Award-finalist lash artist · Tenby</span>
                <h1>
                  Beautiful lashes, made for{" "}
                  <span className="accent">real life.</span>
                </h1>
                <p className="lead">
                  Tailored lash extensions, lifts and brows for clients who want
                  to wake up looking put together, without a complicated morning
                  routine. Every set is planned around your natural lashes, your
                  style and the finish you love.
                </p>
                <div className="hero-ctas">
                  <a
                    className="btn btn-solid"
                    href={FRESHA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book your appointment{" "}
                    <span className="arr" aria-hidden="true">
                      →
                    </span>
                  </a>
                  <a className="btn btn-outline" href="#treatments">
                    View treatments{" "}
                    <span className="arr" aria-hidden="true">
                      ↓
                    </span>
                  </a>
                </div>
                <ul className="price-chips" aria-label="Popular treatment prices">
                  <li>
                    Classic Lashes <strong>£40</strong>
                  </li>
                  <li>
                    Korean Lash Lift <strong>£40</strong>
                  </li>
                  <li>
                    Full Volume <strong>£45</strong>
                  </li>
                </ul>
              </div>
              <div className="hero-photo">
                <div className="arch">
                  <img
                    src={ASSETS.heroPortrait}
                    alt="Harriet, lash specialist and owner of Lash'd By Harriet, smiling in her studio"
                    width={720}
                    height={840}
                  />
                </div>
                <div className="lift-card">
                  <div className="t">Korean Lash Lift &amp; Tint</div>
                  <div className="s">
                    Natural lifted result, low maintenance for 6–8 weeks
                  </div>
                  <div className="p">£40</div>
                </div>
              </div>
            </div>
            <div className="proof-row" aria-label="Experience and recognition">
              <div>
                <div className="num">5+ years</div>
                <div className="lab">Lash expertise</div>
              </div>
              <div>
                <div className="num">263</div>
                <div className="lab">Appointments completed on Fresha</div>
              </div>
              <div>
                <div className="num">101</div>
                <div className="lab">Clients served</div>
              </div>
              <div>
                <div className="num">Finalist</div>
                <div className="lab">
                  Welsh Hair &amp; Beauty Awards, Lash Specialists of the Year
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust strip */}
        <div className="trust">
          <div className="wrap trust-grid">
            <div className="trust-item">
              <span className="ic" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="9" r="5" />
                  <path d="M8.5 13.5 7 21l5-2.6L17 21l-1.5-7.5" />
                </svg>
              </span>
              <div>
                <strong>Level 3 qualified</strong>
                <span>Qualified Beauty Therapist</span>
              </div>
            </div>
            <div className="trust-item">
              <span className="ic" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6z" />
                  <path d="m9 12 2 2 4-4.5" />
                </svg>
              </span>
              <div>
                <strong>Fully insured</strong>
                <span>Fully qualified and insured</span>
              </div>
            </div>
            <div className="trust-item">
              <span className="ic" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 11.5 12 4l8 7.5" />
                  <path d="M6 10v10h12V10" />
                </svg>
              </span>
              <div>
                <strong>Home studio in Tenby</strong>
                <span>Relaxed, one-to-one appointments</span>
              </div>
            </div>
            <div className="trust-item">
              <span className="ic" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3.5" y="5" width="17" height="16" rx="2.5" />
                  <path d="M3.5 10h17M8 3v4M16 3v4" />
                </svg>
              </span>
              <div>
                <strong>Book online</strong>
                <span>Choose your time through Fresha</span>
              </div>
            </div>
          </div>
        </div>

        {/* Korean Lash Lift feature */}
        <section id="korean-lash-lift" aria-labelledby="korean-heading">
          <div className="wrap feature-grid">
            <div className="feature-copy">
              <span className="kicker">Signature treatment</span>
              <h2 id="korean-heading">
                The Korean Lash Lift, for a lift that{" "}
                <span className="accent">lasts.</span>
              </h2>
              <p className="lead">
                A natural lifted finish on your own lashes, with a tint for
                added definition. It suits clients who want a polished everyday
                look with as little upkeep as possible.
              </p>
              <ul className="check-list">
                <li>
                  <span className="tick" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m4.5 12.5 5 5 10-11" />
                    </svg>
                  </span>
                  <span>
                    <strong>Results last 6–8 weeks</strong>, so your lashes stay
                    lifted between appointments.
                  </span>
                </li>
                <li>
                  <span className="tick" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m4.5 12.5 5 5 10-11" />
                    </svg>
                  </span>
                  <span>
                    <strong>Low maintenance</strong> and made for real life,
                    from school runs to evenings out.
                  </span>
                </li>
                <li>
                  <span className="tick" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m4.5 12.5 5 5 10-11" />
                    </svg>
                  </span>
                  <span>
                    <strong>One hour, tint included</strong>, in Harriet&apos;s
                    relaxed Tenby home studio.
                  </span>
                </li>
              </ul>
              <a
                className="btn btn-solid"
                href={FRESHA_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a Korean Lash Lift{" "}
                <span className="arr" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
            <div className="feature-panel">
              <div className="tag">Korean Lash Lift &amp; Tint</div>
              <div className="big">Wake up lifted.</div>
              <p>
                Your natural lashes, lifted and tinted for a brighter, more
                defined look every day.
              </p>
              <div className="feature-facts">
                <div>
                  <div className="n">£40</div>
                  <div className="l">Treatment price</div>
                </div>
                <div>
                  <div className="n">1 hour</div>
                  <div className="l">Appointment time</div>
                </div>
                <div>
                  <div className="n">6–8 weeks</div>
                  <div className="l">Results last</div>
                </div>
              </div>
              <a
                className="btn btn-light"
                href={FRESHA_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                See available times{" "}
                <span className="arr" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* Treatments */}
        <section
          className="treatments"
          id="treatments"
          aria-labelledby="treatments-heading"
        >
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">Treatments &amp; prices</span>
              <h2 id="treatments-heading" style={{ marginTop: 18 }}>
                Clear prices, <span className="accent">before</span> you book.
              </h2>
              <p className="lead">
                Choose the finish that fits your routine, from a natural lift to
                a fuller set of extensions. Every treatment is tailored to you.
              </p>
            </div>
            <div className="filters" role="group" aria-label="Filter treatments">
              {[
                { id: "all" as const, label: "All treatments" },
                { id: "lifts" as const, label: "Lash lifts" },
                { id: "extensions" as const, label: "Extensions" },
                { id: "brows" as const, label: "Brows" },
              ].map((filter) => (
                <button
                  key={filter.id}
                  className="filter-btn"
                  type="button"
                  aria-pressed={activeFilter === filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
            <div className="treat-grid" id="treat-grid">
              {visibleTreatments.map((item) => (
                <article
                  key={item.id}
                  className="treat-card"
                  data-cat={item.category}
                >
                  <div className="cat">{item.categoryLabel}</div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className="treat-meta">
                    <span className="price">{item.price}</span>
                    <span className="dur">{item.duration}</span>
                  </div>
                  <a
                    className="treat-book"
                    href={FRESHA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book on Fresha →
                  </a>
                </article>
              ))}
            </div>
            <p className="treat-note">
              More treatments are listed on Harriet&apos;s Fresha profile.{" "}
              <a href={FRESHA_URL} target="_blank" rel="noopener noreferrer">
                View the full list and available times →
              </a>
            </p>
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" aria-labelledby="gallery-heading">
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">Gallery</span>
              <h2 id="gallery-heading" style={{ marginTop: 18 }}>
                Inside <span className="accent">Lash&apos;d.</span>
              </h2>
              <p className="lead">
                A calm, personal studio space in Tenby, and the lash specialist
                behind every appointment.
              </p>
            </div>
            <div className="gallery-grid">
              <figure>
                <img
                  src={ASSETS.studio}
                  alt="Harriet's treatment studio with a cream lash chair, lit mirrors and treatment trolley"
                  width={1212}
                  height={682}
                  loading="lazy"
                />
                <figcaption>The studio</figcaption>
              </figure>
              <figure>
                <img
                  src={ASSETS.harrietSmiling}
                  alt="Harriet smiling while seated in a salon"
                  width={900}
                  height={988}
                  loading="lazy"
                />
                <figcaption>Harriet</figcaption>
              </figure>
              <figure>
                <img
                  src={ASSETS.brandMark}
                  alt="Lash'd By Harriet gold logo on a warm beige brushstroke"
                  width={1024}
                  height={1024}
                  loading="lazy"
                />
                <figcaption>Lash&apos;d By Harriet</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* About */}
        <section className="about" id="about" aria-labelledby="about-heading">
          <div className="wrap about-grid">
            <div className="about-photo">
              <img
                src={ASSETS.meetPost}
                alt="Harriet's own 'Meet your lash tech' introduction graphic, noting her 5+ years of expertise in Tenby, Pembrokeshire"
                width={1000}
                height={1250}
                loading="lazy"
              />
            </div>
            <div className="about-copy">
              <span className="kicker">About Harriet</span>
              <h2 id="about-heading">
                Meet your <span className="accent">lash tech.</span>
              </h2>
              <p className="lead">
                Harriet is an award-finalist lash technician specialising in
                lash lifts, extensions and brows, with 5+ years of lash
                expertise.
              </p>
              <p className="lead">
                As a qualified Level 3 Beauty Therapist, fully qualified and
                insured, she offers a personal one-to-one experience from her
                welcoming home studio in Tenby. Every set is planned around your
                natural lashes and the finish you love, with a detail-led,
                perfectionist approach.
              </p>
              <div className="about-points">
                <span>Level 3 Beauty Therapist</span>
                <span>Fully qualified &amp; insured</span>
                <span>5+ years lash expertise</span>
                <span>Tenby, Pembrokeshire</span>
              </div>
            </div>
          </div>
        </section>

        {/* Why choose */}
        <section aria-labelledby="why-heading">
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">Why Lash&apos;d</span>
              <h2 id="why-heading" style={{ marginTop: 18 }}>
                A specialist, not a{" "}
                <span className="accent">generalist.</span>
              </h2>
            </div>
            <div className="why-grid">
              <article className="why-card">
                <span className="ic" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
                    <circle cx="12" cy="12" r="3.2" />
                  </svg>
                </span>
                <h3>Lash specialist focus</h3>
                <p>
                  Lifts, extensions and brows are the heart of the business, not
                  an add-on.
                </p>
              </article>
              <article className="why-card">
                <span className="ic" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 20.5S4 15.5 4 9.8A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8 3.2c0 5.7-8 10.7-8 10.7Z" />
                  </svg>
                </span>
                <h3>Tailored to you</h3>
                <p>
                  Your set is planned around your natural lashes, your style and
                  your routine.
                </p>
              </article>
              <article className="why-card">
                <span className="ic" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 7h16M4 12h16M4 17h10" />
                  </svg>
                </span>
                <h3>Clear prices</h3>
                <p>
                  Prices and appointment times are shown upfront, before you
                  book.
                </p>
              </article>
              <article className="why-card">
                <span className="ic" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="8" r="3.6" />
                    <path d="M5 20c1.4-3.4 4-5 7-5s5.6 1.6 7 5" />
                  </svg>
                </span>
                <h3>Personal &amp; one-to-one</h3>
                <p>
                  A relaxed home-studio appointment with Harriet herself, every
                  time.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* How booking works */}
        <section style={{ paddingTop: 0 }} aria-labelledby="booking-heading">
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">Booking</span>
              <h2 id="booking-heading" style={{ marginTop: 18 }}>
                How booking <span className="accent">works.</span>
              </h2>
            </div>
            <div className="steps">
              <article className="step">
                <div className="no" aria-hidden="true">
                  1
                </div>
                <h3>Choose your treatment</h3>
                <p>
                  Pick your lash lift, extensions or brow treatment on Fresha,
                  with prices and times shown upfront.
                </p>
              </article>
              <article className="step">
                <div className="no" aria-hidden="true">
                  2
                </div>
                <h3>Pick an available time</h3>
                <p>
                  Choose a time that suits you and confirm your appointment
                  online in a few taps.
                </p>
              </article>
              <article className="step">
                <div className="no" aria-hidden="true">
                  3
                </div>
                <h3>Arrive &amp; relax</h3>
                <p>
                  Come to Harriet&apos;s home studio in Tenby for your
                  one-to-one appointment, and leave with lashes made for real
                  life.
                </p>
              </article>
            </div>
            <div className="steps-cta">
              <a
                className="btn btn-solid"
                href={FRESHA_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book on Fresha{" "}
                <span className="arr" aria-hidden="true">
                  →
                </span>
              </a>
              <a
                className="btn btn-outline"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask a question on WhatsApp{" "}
                <span className="arr" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* Proof */}
        <section style={{ paddingTop: 0 }} aria-labelledby="proof-heading">
          <div className="wrap">
            <div className="proof-band">
              <span className="kicker">Recognition &amp; experience</span>
              <h2 id="proof-heading" style={{ marginTop: 18 }}>
                Trusted by clients across{" "}
                <span className="accent" style={{ color: "#ecd9b8" }}>
                  Pembrokeshire.
                </span>
              </h2>
              <p className="lead">
                Award-finalist recognition, specialist training and hundreds of
                completed appointments behind every set.
              </p>
              <div className="award-list">
                <div className="award">
                  <span className="ic" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 4h10v5a5 5 0 0 1-10 0Z" />
                      <path d="M7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4M12 14v3M8.5 20h7M12 17v3" />
                    </svg>
                  </span>
                  <div>
                    <strong>Welsh Hair &amp; Beauty Awards finalist</strong>
                    <span>Lash Specialists of the Year</span>
                  </div>
                </div>
                <div className="award">
                  <span className="ic" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="9" r="5" />
                      <path d="M8.5 13.5 7 21l5-2.6L17 21l-1.5-7.5" />
                    </svg>
                  </span>
                  <div>
                    <strong>
                      Welsh Independent Retail Awards 2024 finalist
                    </strong>
                    <span>Beauty Salon of the Year</span>
                  </div>
                </div>
              </div>
              <div className="proof-stats">
                <div>
                  <div className="num">263</div>
                  <div className="lab">Appointments completed on Fresha</div>
                </div>
                <div>
                  <div className="num">101</div>
                  <div className="lab">Clients served</div>
                </div>
                <div>
                  <div className="num">5+ years</div>
                  <div className="lab">Lash expertise</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section
          id="faqs"
          style={{ paddingTop: 0 }}
          aria-labelledby="faq-heading"
        >
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">FAQs</span>
              <h2 id="faq-heading" style={{ marginTop: 18 }}>
                Questions, <span className="accent">answered.</span>
              </h2>
            </div>
            <div className="faq-list">
              <details>
                <summary>Which lash treatment is right for me?</summary>
                <p className="a">
                  If you love a natural, low-maintenance look, a lash lift works
                  with your own lashes. For added length and fullness, choose
                  classic, hybrid or full volume extensions depending on how bold
                  you like your finish. Not sure?{" "}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Message Harriet on WhatsApp
                  </a>{" "}
                  and she can help you decide.
                </p>
              </details>
              <details>
                <summary>How long does a Korean Lash Lift last?</summary>
                <p className="a">
                  Results last 6–8 weeks. The treatment takes one hour, includes
                  a tint, and costs £40.
                </p>
              </details>
              <details>
                <summary>How long are appointments?</summary>
                <p className="a">
                  Lash lifts take 1 hour, classic lashes 1h 30min, hybrid and full
                  volume lashes 1h 45min, and a brow wax &amp; tint 30 minutes.
                </p>
              </details>
              <details>
                <summary>Where is the studio?</summary>
                <p className="a">
                  Harriet works from a welcoming home studio in Tenby,
                  Pembrokeshire. If you need directions before booking,{" "}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    send her a WhatsApp message
                  </a>
                  .
                </p>
              </details>
              <details>
                <summary>How do I book?</summary>
                <p className="a">
                  Booking is through Fresha, where you can see treatments, prices
                  and available times:{" "}
                  <a
                    href={FRESHA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    book your appointment online
                  </a>
                  . For questions first, message Harriet on WhatsApp or
                  Instagram.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* Final CTA / contact */}
        <section
          id="contact"
          style={{ paddingTop: 0, paddingBottom: 0 }}
          aria-labelledby="contact-heading"
        >
          <div className="wrap">
            <div className="final">
              <div>
                <span className="kicker">Tenby, Pembrokeshire</span>
                <h2 id="contact-heading">
                  Ready for lashes that fit{" "}
                  <span className="accent">real life?</span>
                </h2>
                <p className="lead">
                  Book your appointment online through Fresha, or message Harriet
                  first if you would like help choosing a treatment.
                </p>
                <div className="final-ctas">
                  <a
                    className="btn btn-solid"
                    href={FRESHA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book appointment{" "}
                    <span className="arr" aria-hidden="true">
                      →
                    </span>
                  </a>
                  <a
                    className="btn btn-outline"
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp Harriet{" "}
                    <span className="arr" aria-hidden="true">
                      →
                    </span>
                  </a>
                </div>
              </div>
              <div className="contact-card">
                <img
                  src={ASSETS.logo}
                  alt="Lash'd By Harriet logo"
                  width={910}
                  height={465}
                  loading="lazy"
                />
                <div className="contact-rows">
                  <div className="row">
                    <span className="k">Location</span>
                    <span className="v">Tenby, Pembrokeshire</span>
                  </div>
                  <a href={PHONE_HREF}>
                    <span className="k">Phone</span>
                    <span className="v">{PHONE_DISPLAY}</span>
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="k">WhatsApp</span>
                    <span className="v">Message Harriet</span>
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="k">Instagram</span>
                    <span className="v">@lashbyharrietx</span>
                  </a>
                  <a
                    href={FRESHA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="k">Booking</span>
                    <span className="v">Book on Fresha</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="footer-in">
            <a
              className="logo"
              href="#top"
              aria-label="Lash'd By Harriet, back to top"
            >
              <img
                src={ASSETS.logo}
                alt="Lash'd By Harriet logo"
                width={910}
                height={465}
                loading="lazy"
              />
            </a>
            <nav className="footer-links" aria-label="Footer navigation">
              <a href="#treatments">Treatments</a>
              <a href="#about">About Harriet</a>
              <a href="#gallery">Gallery</a>
              <a href="#faqs">FAQs</a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
              <a href={FRESHA_URL} target="_blank" rel="noopener noreferrer">
                Book on Fresha
              </a>
            </nav>
          </div>
          <p className="footer-small">
            Lash&apos;d By Harriet · Lash extensions, Korean lash lift &amp;
            brows in Tenby, Pembrokeshire ·{" "}
            <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          </p>
        </div>
      </footer>

      <div className="sticky-book" aria-label="Quick booking">
        <a
          className="btn btn-solid"
          href={FRESHA_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Book appointment
        </a>
        <a
          className="btn btn-outline btn-wa"
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
