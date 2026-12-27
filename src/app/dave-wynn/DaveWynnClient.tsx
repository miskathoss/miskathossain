"use client";

import React, { useState } from "react";
import "./tokens.css";
import {
  ASSETS,
  FOR_YOU_IF,
  LINKS,
  MUSIC_MAPPING_STEPS,
  NAV_ITEMS,
  PROOF_ITEMS,
  SHIFT_CARDS,
  STORIES,
} from "./data";

export default function DaveWynnClient() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="dw-root">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400;1,6..72,500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
      />

      <header className="dw-header">
        <div className="dw-wrap dw-nav">
          <a href="#top" className="dw-brand">
            <b>Dave Wynn</b>
            <small>Growth Partner</small>
          </a>

          <nav className="dw-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a href="#conversation" className="dw-btn dw-btn-primary dw-btn-sm dw-nav-cta">
            Book a conversation
          </a>

          <button
            type="button"
            className="dw-menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="dw-mobile-menu"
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
          id="dw-mobile-menu"
          className="dw-mobile-nav"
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
          <a href="#conversation" onClick={() => setMenuOpen(false)}>
            Book a conversation &rarr;
          </a>
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="dw-hero">
          <div className="dw-wrap">
            <div className="dw-hero-grid">
              <div className="dw-hero-copy">
                <span className="dw-kicker">
                  Growth Partner &middot; Aberdeen, Scotland
                </span>
                <h1 className="dw-h1">
                  From managing the business to <em>leading it.</em>
                </h1>
                <p className="dw-body" style={{ maxWidth: 560 }}>
                  For 7-figure founders and 2nd-generation family-business
                  successors who have proven they can run the operation&mdash;and
                  are ready to step up into clear, calm, lasting leadership.
                </p>
                <div className="dw-hero-ctas">
                  <a href="#conversation" className="dw-btn dw-btn-primary">
                    Book a conversation <span aria-hidden="true">&rarr;</span>
                  </a>
                  <a href="#music-mapping" className="dw-btn dw-btn-outline">
                    See how Music Mapping works
                  </a>
                </div>
              </div>

              <div className="dw-portrait-wrap">
                <div className="dw-portrait-box">
                  <img
                    src={ASSETS.heroPortrait}
                    alt="Dave Wynn in a white shirt looking out across the water"
                  />
                </div>
              </div>
            </div>

            <div className="dw-proof-strip" aria-label="Credentials and reach">
              {PROOF_ITEMS.map((item) => (
                <div key={item.value} className="dw-proof-item">
                  <b>{item.value}</b>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* This is for you if */}
        <section id="for-you" className="dw-sec dw-tint" aria-labelledby="dw-for-h">
          <div className="dw-wrap">
            <div className="dw-sec-head">
              <span className="dw-kicker">Is This Your Stage?</span>
              <h2 id="dw-for-h" className="dw-h2">
                This is for you <em>if&hellip;</em>
              </h2>
            </div>
            <div className="dw-for-grid">
              {FOR_YOU_IF.map((line, i) => (
                <div key={line} className="dw-for-card">
                  <span className="dw-for-idx">0{i + 1}</span>
                  <p className="dw-body" style={{ color: "var(--navy)" }}>
                    {line}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The Shift */}
        <section id="shift" className="dw-sec" aria-labelledby="dw-shift-h">
          <div className="dw-wrap">
            <div className="dw-sec-head">
              <span className="dw-kicker">Managing to Leading</span>
              <h2 id="dw-shift-h" className="dw-h2">
                Three shifts that change how the whole business{" "}
                <em>feels.</em>
              </h2>
              <p className="dw-body">
                What got you to a 7-figure business won&rsquo;t carry the next
                chapter. Real leverage starts when you shift from doing
                everything yourself to leading with intention.
              </p>
            </div>
            <div className="dw-grid-3">
              {SHIFT_CARDS.map((card) => (
                <article key={card.num} className="dw-card">
                  <span className="dw-num">{card.num}</span>
                  <h3>{card.title}</h3>
                  <p className="dw-body">{card.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Music Mapping */}
        <section
          id="music-mapping"
          className="dw-sec dw-dark"
          aria-labelledby="dw-mm-h"
        >
          <div className="dw-wrap dw-mm-grid">
            <div>
              <div className="dw-sec-head" style={{ marginBottom: 32 }}>
                <span className="dw-kicker">Signature Experience</span>
                <h2 id="dw-mm-h" className="dw-h2">
                  Music Mapping&trade;: depth without the{" "}
                  <em>small talk.</em>
                </h2>
                <p className="dw-body">
                  Born from over 20 years behind the decks and grounded in
                  coaching and neuroscience, Music Mapping&trade; uses the songs
                  of your life to surface patterns and clarity faster than
                  ordinary conversation&mdash;then carries those insights into
                  ongoing 1:1 leadership coaching.
                </p>
              </div>
              <div className="dw-mm-steps">
                {MUSIC_MAPPING_STEPS.map((step) => (
                  <div key={step.num} className="dw-mm-step">
                    <span>{step.num}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p className="dw-body">{step.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="dw-mm-photo">
              <img
                src={ASSETS.djStage}
                alt="Dave Wynn behind the DJ decks celebrating music"
              />
              <p className="dw-mm-caption">
                Over 20 years as a DJ taught Dave how directly music unlocks
                memory, emotion, and honest reflection.
              </p>
            </div>
          </div>
        </section>

        {/* Stories */}
        <section id="stories" className="dw-sec dw-tint" aria-labelledby="dw-stories-h">
          <div className="dw-wrap">
            <div className="dw-sec-head">
              <span className="dw-kicker">Client Stories</span>
              <h2 id="dw-stories-h" className="dw-h2">
                In their own <em>words.</em>
              </h2>
            </div>
            <div className="dw-story-grid">
              {STORIES.map((story) => (
                <article key={story.id} className="dw-story-card">
                  <span className="dw-story-tag">{story.tag}</span>
                  <h3 className="dw-story-hl">{story.highlight}</h3>
                  <blockquote>&ldquo;{story.quote}&rdquo;</blockquote>
                  {story.note && <p className="dw-story-note">{story.note}</p>}
                  <div className="dw-story-meta">
                    <b>{story.name}</b>
                    <span>{story.role}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="dw-sec" aria-labelledby="dw-about-h">
          <div className="dw-wrap dw-about-grid">
            <div className="dw-about-img">
              <img
                src={ASSETS.djOrigin}
                alt="Dave Wynn wearing DJ headphones smiling directly at the camera"
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <span className="dw-kicker">About Dave</span>
              <h2 id="dw-about-h" className="dw-h2">
                Aberdeen roots. 20+ years behind the decks.{" "}
                <em>All in as your coach.</em>
              </h2>
              <p className="dw-body">
                Based in Aberdeen, Scotland, Dave grew up moving regularly as an
                RAF kid&mdash;learning adaptability, resilience, and instant
                rapport long before becoming a coach.
              </p>
              <p className="dw-body">
                For more than two decades, music has been central to his life as
                a DJ. By combining deep listening, mindfulness, and
                neuroscience-informed coaching with Music Mapping&trade;, he
                created a distinct space where accomplished founders drop the
                armour and find honest clarity about who they are and how they
                want to lead.
              </p>
              <div className="dw-ac-badge">
                <img
                  src={ASSETS.acLogo}
                  alt="Association for Coaching logo"
                />
                <span>AC Accredited Advanced Coach Practitioner</span>
              </div>
            </div>
          </div>
        </section>

        {/* Podcast strip */}
        <section className="dw-pod" aria-label="Podcast">
          <div className="dw-wrap dw-pod-inner">
            <div>
              <span className="dw-kicker">Podcast</span>
              <h2
                style={{
                  fontSize: 26,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  marginTop: 6,
                }}
              >
                Deeper Than Disco
              </h2>
              <p className="dw-body" style={{ marginTop: 4 }}>
                Conversations on leadership, identity, music, and the stories
                beneath success.
              </p>
            </div>
            <a
              href={LINKS.podcast}
              target="_blank"
              rel="noopener noreferrer"
              className="dw-btn dw-btn-outline dw-btn-sm"
            >
              Listen on Spotify &rarr;
            </a>
          </div>
        </section>

        {/* Final CTA */}
        <section id="conversation" className="dw-cta-band">
          <div className="dw-wrap">
            <span className="dw-kicker" style={{ color: "var(--accent-light)", marginBottom: 16 }}>
              Start the conversation
            </span>
            <h2>Ready to move from managing the business to leading it?</h2>
            <p>
              A conversation with Dave is simply a straight talk about where you
              are right now, what feels stuck as the business grows, and whether
              Music Mapping&trade; and 1:1 leadership coaching are the right fit
              for your next chapter.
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
                className="dw-btn dw-btn-light"
              >
                Connect on LinkedIn &rarr;
              </a>
              <a
                href={LINKS.raves}
                target="_blank"
                rel="noopener noreferrer"
                className="dw-btn dw-btn-ghost-light"
              >
                Read more client stories
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="dw-footer">
        <div className="dw-wrap dw-footer-inner">
          <div>
            <b style={{ color: "#ffffff", letterSpacing: "0.14em" }}>
              DAVE WYNN
            </b>
            <p style={{ fontSize: 12.5, marginTop: 4 }}>
              Growth Partner &amp; Leadership Coach &middot; Aberdeen, Scotland
            </p>
          </div>
          <nav className="dw-footer-links" aria-label="Footer links">
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a href={LINKS.podcast} target="_blank" rel="noopener noreferrer">
              Deeper Than Disco
            </a>
            <a href={LINKS.raves} target="_blank" rel="noopener noreferrer">
              Client Raves
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
