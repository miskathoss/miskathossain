"use client";

import React from "react";
import "./tokens.css";
import {
  ASSETS,
  BOOK_APPOINTMENT_URL,
  BOOK_WITH_TREATMENT_URL,
  HERO_CHIPS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  PRICE_LIST_URL,
  PROOF_STATS,
  TREATMENTS,
  WHATSAPP_BASE,
  WHY_POINTS,
  whatsappUrl,
} from "./data";

export default function RosieBarnesBeautyClient() {
  return (
    <div className="rbb-root">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
      />

      <header>
        <div className="wrap nav">
          <a
            className="brand"
            href="#top"
            aria-label="Rosie Barnes Beauty, back to top"
          >
            <span className="logowrap">
              <img
                src={ASSETS.logo}
                alt="Rosie Barnes Beauty floral rb logo"
              />
            </span>
            <span className="brandtext">
              <b>ROSIE BARNES</b>
              <small>Beauty &amp; Wellness</small>
            </span>
          </a>
          <nav className="links" aria-label="Page sections">
            <a href="#treatments">Treatments</a>
            <a href="#about">About Rosie</a>
            <a href="#book">Book</a>
          </nav>
          <a
            className="navcta"
            href={BOOK_APPOINTMENT_URL}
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
                <span className="kicker">
                  <i aria-hidden="true" /> Woodbridge &middot; Orwell Fitness
                  studio
                </span>
                <h1>
                  Beauty that
                  <br />
                  feels{" "}
                  <span className="circled-phrase">
                    <span className="circled">
                      personal
                      <svg
                        viewBox="0 0 320 96"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M8 52 C10 14 96 4 188 7 C278 10 314 26 312 52 C310 80 232 91 144 90 C62 89 6 79 8 48"
                          fill="none"
                          stroke="#c96a82"
                          strokeWidth={4}
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                    .
                  </span>
                </h1>
                <p className="desc">
                  I&rsquo;m Rosie, a beauty and skin therapist with over 11
                  years of experience. From results-led facials and skin
                  resurfacing to lash lifts, brows and nails, every treatment is
                  one-to-one, unhurried and tailored to you.
                </p>
                <div className="ctas">
                  <a
                    className="primary"
                    href={BOOK_APPOINTMENT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book on WhatsApp <span aria-hidden="true">&rarr;</span>
                  </a>
                  <a className="secondary" href="#treatments">
                    View treatments
                  </a>
                </div>
                <ul className="chips">
                  {HERO_CHIPS.map((chip) => (
                    <li key={chip} className="chip">
                      {chip}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="visual">
                <div className="arch" aria-hidden="true" />
                <img
                  className="photo"
                  src={ASSETS.heroRoom}
                  alt="Rosie Barnes Beauty treatment room with treatment bed and mirror"
                />
                <div className="meet">
                  <img src={ASSETS.portrait} alt="Portrait of Rosie Barnes" />
                  <div>
                    <small>Meet your therapist</small>
                    <h3>Rosie Barnes</h3>
                    <p>Personal beauty therapist, Woodbridge</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="proof">
              {PROOF_STATS.map((stat) => (
                <div key={stat.value} className="stat">
                  <b>
                    {stat.value}
                    {stat.accent ? <em>{stat.accent}</em> : null}
                    {stat.suffix ?? null}
                  </b>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 1. Treatments */}
        <section id="treatments">
          <div className="wrap">
            <div className="head-row">
              <div>
                <p className="eyebrow">Treatments</p>
                <h2>
                  Everything you need,
                  <br />
                  tailored to you.
                </h2>
              </div>
              <p className="lede">
                Skin, lashes, brows, nails and more, all with Rosie, one-to-one.
                Message for current prices and availability.
              </p>
            </div>

            <div className="grid">
              {TREATMENTS.map((item) => (
                <article key={item.num} className="card">
                  <span className="num">{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <a
                    href={whatsappUrl(item.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.ctaLabel} &rarr;
                  </a>
                </article>
              ))}
            </div>
            <p className="note">
              Prices and availability change, so they&rsquo;re confirmed by
              message.{" "}
              <a href={PRICE_LIST_URL} target="_blank" rel="noopener noreferrer">
                Ask for the current price list &rarr;
              </a>
            </p>
          </div>
        </section>

        {/* 2. About Rosie */}
        <section className="about" id="about">
          <div className="wrap about-grid">
            <figure className="about-photo">
              <div className="arch" aria-hidden="true" />
              <img
                className="main"
                src={ASSETS.aboutRoom}
                alt="Rosie Barnes Beauty treatment room with treatment bed and mirror"
              />
              <figcaption>
                One-to-one treatments, in a calm and private space.
              </figcaption>
            </figure>
            <div>
              <p className="eyebrow">About Rosie</p>
              <h2>
                A friend, a teacher,
                <br />
                and a perfectionist.
              </h2>
              <p className="lede">
                Rosie is a skilled, highly qualified beauty and skin therapist
                who has worked in the industry for over 11 years. Clients
                describe her as welcoming, professional, knowledgeable and
                gentle, and praise how personal every treatment feels.
              </p>
              <ul className="why">
                {WHY_POINTS.map((point) => (
                  <li key={point.lead}>
                    <span className="tick" aria-hidden="true">
                      &#10003;
                    </span>
                    <span>
                      <b>{point.lead}</b> {point.body}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 3. Booking and contact */}
        <section id="book">
          <div className="wrap">
            <div className="book-card">
              <div>
                <p className="eyebrow">Booking</p>
                <h2>
                  Ready for some
                  <br />
                  me-time?
                </h2>
                <p className="lede">
                  Booking is simple: send Rosie a WhatsApp message with the
                  treatment you&rsquo;d like and the days that suit you, and
                  she&rsquo;ll come back with availability. Gift vouchers are
                  available too.
                </p>
                <a
                  className="primary"
                  href={BOOK_WITH_TREATMENT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book on WhatsApp <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
              <ul className="contact-list">
                <li>
                  <div className="row">
                    <span>
                      <small>Studio</small>
                      <b>
                        Orwell Fitness, East Bank House,
                        <br />
                        Tide Mill Way, Woodbridge
                      </b>
                    </span>
                  </div>
                </li>
                <li>
                  <a href={PHONE_HREF}>
                    <span>
                      <small>Phone / WhatsApp</small>
                      <b>{PHONE_DISPLAY}</b>
                    </span>
                    <span className="arrow" aria-hidden="true">
                      &rarr;
                    </span>
                  </a>
                </li>
                <li>
                  <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                    <span>
                      <small>Instagram</small>
                      <b>{INSTAGRAM_HANDLE}</b>
                    </span>
                    <span className="arrow" aria-hidden="true">
                      &rarr;
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot">
          <span>Rosie Barnes Beauty &middot; Woodbridge, Suffolk</span>
          <span>
            <a href="#treatments">Treatments</a> &nbsp;&middot;&nbsp;{" "}
            <a href="#about">About</a> &nbsp;&middot;&nbsp;{" "}
            <a href={WHATSAPP_BASE} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>{" "}
            &nbsp;&middot;&nbsp;{" "}
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </span>
        </div>
      </footer>

      <a
        className="sticky-book"
        href={BOOK_APPOINTMENT_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Book on WhatsApp &rarr;
      </a>
    </div>
  );
}
