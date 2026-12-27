"use client";

import React, { useState } from "react";
import "./tokens.css";
import {
  ASSETS,
  DRAFT_FAQS,
  FIT_FOR,
  INCLUDED_ITEMS,
  LINKS,
  METHOD_STEPS,
  MINDSET_PROFILES,
  NAV_ITEMS,
  NOT_FOR,
  PROBLEM_CARDS,
  PROOF_ITEMS,
  TESTIMONIALS,
} from "./data";

export default function SophiaAnsariClient() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <div className="sa-root">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Spectral:ital,wght@0,400;0,500;1,400;1,500&display=swap"
        rel="stylesheet"
      />

      <header className="sa-header">
        <div className="sa-wrap sa-nav">
          <a href="#top" className="sa-wordmark">
            <b>Sophia Ansari</b>
            <small>Mindset &amp; Performance Mastery</small>
          </a>

          <nav className="sa-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="sa-btn sa-btn-primary sa-btn-sm sa-nav-cta"
          >
            Apply for 1:1 Coaching
          </a>

          <button
            type="button"
            className="sa-menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="sa-mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        <nav
          id="sa-mobile-menu"
          className="sa-mobile-nav"
          data-open={menuOpen ? "true" : "false"}
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            Apply for 1:1 Coaching &rarr;
          </a>
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="sa-hero">
          <div className="sa-wrap">
            <div className="sa-hero-grid">
              <div className="sa-hero-copy">
                <span className="sa-kicker">
                  Executive Performance Coaching for Founders
                </span>
                <h1 className="sa-h1">
                  Master your nervous system.{" "}
                  <em>Master your capacity.</em>
                </h1>
                <p className="sa-tagline">
                  Where Biology Meets Business Strategy.
                </p>
                <p className="sa-body" style={{ maxWidth: 560 }}>
                  When you operate a growing business, your body reads high
                  stakes, constant pressure, and fast decisions as threat.
                  Regulate your internal baseline so scaling stops triggering
                  survival mode, decision fatigue, and burnout.
                </p>
                <div className="sa-hero-ctas">
                  <a href="#work-with-me" className="sa-btn sa-btn-primary">
                    Explore 1:1 Coaching <span aria-hidden="true">&rarr;</span>
                  </a>
                  <a
                    href={LINKS.mindsetCheck}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sa-btn sa-btn-outline"
                  >
                    Take the Mindset Check
                  </a>
                </div>
              </div>

              <div className="sa-portrait-frame">
                <div className="sa-portrait-box">
                  <img
                    src={ASSETS.heroPortrait}
                    alt="Sophia Ansari, Founder and Executive Performance Coach"
                  />
                </div>
              </div>
            </div>

            <div className="sa-proof-strip" aria-label="Verified highlights">
              {PROOF_ITEMS.map((item) => (
                <div key={item.value} className="sa-proof-item">
                  <b>{item.value}</b>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Problem */}
        <section className="sa-sec sa-mist" aria-labelledby="sa-problem-h">
          <div className="sa-wrap">
            <div className="sa-sec-head">
              <span className="sa-kicker">Why Strategy Alone Stalls</span>
              <h2 id="sa-problem-h" className="sa-h2">
                You cannot scale a business beyond the capacity of your{" "}
                <em>nervous system.</em>
              </h2>
              <p className="sa-body">
                High performance isn&rsquo;t a mindset problem&mdash;it&rsquo;s
                a physiological state. When pressure compounds faster than your
                baseline can hold, three predictable patterns take over.
              </p>
            </div>
            <div className="sa-grid-3">
              {PROBLEM_CARDS.map((card) => (
                <article key={card.num} className="sa-card">
                  <span className="sa-num">{card.num}</span>
                  <h3>{card.title}</h3>
                  <p className="sa-body">{card.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Method */}
        <section
          id="method"
          className="sa-sec sa-dark"
          aria-labelledby="sa-method-h"
        >
          <div className="sa-wrap">
            <div className="sa-sec-head">
              <span className="sa-kicker">
                Regulate to Scale&trade; &middot; The 30-Day Reset
              </span>
              <h2 id="sa-method-h" className="sa-h2">
                Survival Mode to Peak Performance <em>in 30 days.</em>
              </h2>
              <p className="sa-body">
                Four structured steps built to train your body to process high
                intensity as safety, so you command decisions instead of
                reacting to them.
              </p>
            </div>
            <div className="sa-method-grid">
              {METHOD_STEPS.map((step) => (
                <article key={step.num} className="sa-step">
                  <span>{step.num}</span>
                  <h3>{step.title}</h3>
                  <p className="sa-body">{step.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Work With Me */}
        <section
          id="work-with-me"
          className="sa-sec"
          aria-labelledby="sa-wwm-h"
        >
          <div className="sa-wrap">
            <div className="sa-sec-head">
              <span className="sa-kicker">Work With Me</span>
              <h2 id="sa-wwm-h" className="sa-h2">
                Private 1:1 Executive Performance <em>Coaching.</em>
              </h2>
              <p className="sa-body">
                Designed for founders and leaders operating at high velocity who
                want a calm, durable baseline underneath their strategy.
              </p>
            </div>

            <div className="sa-wwm-grid">
              <div className="sa-card">
                <h3>Who this is for</h3>
                <ul className="sa-list">
                  {FIT_FOR.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="sa-card">
                <h3>Who this is not for</h3>
                <ul className="sa-list sa-list-no">
                  {NOT_FOR.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="sa-include-bar">
              <div>
                <h3 style={{ fontSize: 22, fontWeight: 700, color: "var(--ink)" }}>
                  What&rsquo;s included
                </h3>
                <p className="sa-body" style={{ marginTop: 8 }}>
                  Scope and availability are confirmed directly with Sophia.
                </p>
                <a
                  href={LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sa-btn sa-btn-primary sa-btn-sm"
                  style={{ marginTop: 20 }}
                >
                  Apply for 1:1 Coaching &rarr;
                </a>
              </div>
              <ul className="sa-list">
                {INCLUDED_ITEMS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Entry Offer: Mindset Check */}
        <section
          id="mindset-check"
          className="sa-sec sa-mist"
          aria-labelledby="sa-diag-h"
        >
          <div className="sa-wrap">
            <div className="sa-diag-box">
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  gap: 20,
                  marginBottom: 32,
                }}
              >
                <div style={{ maxWidth: 660 }}>
                  <span className="sa-kicker">Entry Diagnostic</span>
                  <h2 id="sa-diag-h" className="sa-h2" style={{ marginTop: 12 }}>
                    The Entrepreneur Mindset <em>Check.</em>
                  </h2>
                  <p className="sa-body" style={{ marginTop: 12 }}>
                    A short, 10-question written diagnostic for founders who
                    feel capable&hellip; yet stuck. No course. No fluff. Just
                    clarity naming the exact pattern shaping your decisions
                    across three profiles.
                  </p>
                </div>
                <a
                  href={LINKS.mindsetCheck}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sa-btn sa-btn-accent"
                >
                  Take the Mindset Check &rarr;
                </a>
              </div>

              <div className="sa-grid-3">
                {MINDSET_PROFILES.map((prof) => (
                  <article
                    key={prof.num}
                    className="sa-card"
                    style={{ background: "var(--bg)" }}
                  >
                    <span className="sa-num">{prof.num}</span>
                    <h3>{prof.name}</h3>
                    <p className="sa-body">{prof.summary}</p>
                  </article>
                ))}
              </div>

              <p className="sa-flag-note">
                <strong>Pricing check before launch:</strong> The live Kit page
                displays both <strong>$7.00</strong> (top header) and{" "}
                <strong>&euro;7</strong> (body copy), while Payhip lists{" "}
                <strong>$9.00</strong>. Confirm the single currency and price
                before publishing live.
              </p>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="sa-sec" aria-labelledby="sa-about-h">
          <div className="sa-wrap sa-about-grid">
            <div className="sa-about-img">
              <img
                src={ASSETS.editorialPortrait}
                alt="Sophia Ansari seated in a grey tailored outfit"
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <span className="sa-kicker">About Sophia</span>
              <h2 id="sa-about-h" className="sa-h2">
                Built from real operating pressure&mdash;not textbook{" "}
                <em>theory.</em>
              </h2>
              <p className="sa-body">
                Sophia built her first business in 2020 and saw firsthand that
                most strategies don&rsquo;t break because founders lack skill or
                effort&mdash;they stall when the founder&rsquo;s physiological
                baseline can no longer carry the velocity of growth.
              </p>
              <p className="sa-body">
                Through Mindset &amp; Performance Mastery and her{" "}
                <strong>Regulate to Scale&trade;</strong> framework, she blends
                high-level business execution with practical nervous-system
                regulation so leaders stop fighting the wheel under load.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 6 }}>
                <a
                  href={LINKS.substack}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sa-btn sa-btn-outline sa-btn-sm"
                >
                  Read Regulate to Scale on Substack &rarr;
                </a>
                <a
                  href={LINKS.payhip}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sa-btn sa-btn-outline sa-btn-sm"
                >
                  View Digital Guides on Payhip &rarr;
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="sa-sec sa-mist" aria-labelledby="sa-test-h">
          <div className="sa-wrap">
            <div className="sa-sec-head">
              <span className="sa-kicker">Client Words</span>
              <h2 id="sa-test-h" className="sa-h2">
                What people are <em>saying.</em>
              </h2>
            </div>
            <div className="sa-grid-3">
              {TESTIMONIALS.map((t) => (
                <article key={t.name} className="sa-quote-card">
                  <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                  <div className="sa-quote-meta">
                    <b>{t.name}</b>
                    <span>{t.role}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="sa-sec" aria-labelledby="sa-faq-h">
          <div className="sa-wrap" style={{ maxWidth: 920 }}>
            <div className="sa-sec-head">
              <span className="sa-draft-pill">
                Draft &mdash; confirm wording with Sophia
              </span>
              <h2 id="sa-faq-h" className="sa-h2">
                Frequently asked <em>questions.</em>
              </h2>
            </div>
            <div className="sa-faq-list">
              {DRAFT_FAQS.map((item, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={item.q} className="sa-faq-item">
                    <button
                      type="button"
                      className="sa-faq-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    >
                      <span>{item.q}</span>
                      <span aria-hidden="true">{isOpen ? "\u2212" : "+"}</span>
                    </button>
                    {isOpen && (
                      <div className="sa-faq-panel">
                        <p className="sa-body">{item.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="sa-cta-band">
          <div className="sa-wrap">
            <h2>Stop fighting the wheel. Build a baseline that scales.</h2>
            <p>
              Start quietly with the 10-question Mindset Check, or message
              Sophia directly on LinkedIn to apply for private 1:1 coaching.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: 12,
                marginTop: 28,
              }}
            >
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="sa-btn sa-btn-light"
              >
                Apply for 1:1 Coaching &rarr;
              </a>
              <a
                href={LINKS.mindsetCheck}
                target="_blank"
                rel="noopener noreferrer"
                className="sa-btn sa-btn-outline"
                style={{ color: "#faf7f5", borderColor: "rgba(250,247,245,0.45)" }}
              >
                Take the Mindset Check
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="sa-footer">
        <div className="sa-wrap sa-footer-inner">
          <div>
            <b style={{ color: "#faf7f5", letterSpacing: "0.12em" }}>
              SOPHIA ANSARI
            </b>
            <p style={{ fontSize: 12.5, marginTop: 4 }}>
              Mindset &amp; Performance Mastery &middot; Regulate to Scale&trade;
            </p>
          </div>
          <nav className="sa-footer-links" aria-label="Footer links">
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a href={LINKS.payhip} target="_blank" rel="noopener noreferrer">
              Payhip
            </a>
            <a
              href={LINKS.substack}
              target="_blank"
              rel="noopener noreferrer"
            >
              Substack
            </a>
            <a
              href={LINKS.mindsetCheck}
              target="_blank"
              rel="noopener noreferrer"
            >
              Mindset Check
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
