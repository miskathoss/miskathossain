"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

function isPortfolioRoute(pathname: string | null): boolean {
  if (!pathname) return true;
  return (
    pathname === "/" ||
    pathname.startsWith("/work") ||
    pathname.startsWith("/pricing") ||
    pathname.startsWith("/investment") ||
    pathname.startsWith("/hero-3d")
  );
}

/**
 * Obsidian Studio Hover System
 *
 * Calibrated for Miskat Hossain's dark architectural palette (#111111, #F5F3EF, #E0284F):
 * 1. Global studio rim-light spotlight gliding smoothly behind glass surfaces
 * 2. Delegated local specular sheen (--cx, --cy) across all glass cards & project frames
 * 3. Subtle spring magnetic attraction on standalone pill CTAs
 * 4. Velocity-aware obsidian reticle cursor morphing cleanly into contextual badges
 *
 * Scoped to Miskat's own portfolio routes so light-themed client showcases remain unaffected.
 */
export function ObsidianHoverSystem() {
  const pathname = usePathname();
  const isPortfolio = isPortfolioRoute(pathname);

  const ambientRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  const [enabled, setEnabled] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const trackedCardsRef = useRef<Set<HTMLElement>>(new Set());
  const activeMagneticRef = useRef<{
    el: HTMLElement | null;
    tx: number;
    ty: number;
    cx: number;
    cy: number;
  }>({ el: null, tx: 0, ty: 0, cx: 0, cy: 0 });

  useEffect(() => {
    if (!isPortfolio) {
      setEnabled(false);
      setIsInteractive(false);
      setCursorText("");
      setIsPressed(false);
      return;
    }
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isCoarse || reducedMotion) return;

    setEnabled(true);

    let mouseX = window.innerWidth * 0.5;
    let mouseY = window.innerHeight * 0.45;
    let ringX = mouseX;
    let ringY = mouseY;
    let ambX = mouseX;
    let ambY = mouseY;
    let prevRingX = mouseX;
    let prevRingY = mouseY;
    let currentCard: HTMLElement | null = null;
    let visible = false;

    const cardSelector = [
      ".backdrop-blur-2xl",
      ".backdrop-blur-xl",
      "a.group.relative.block",
      "[data-glass-card]",
      "section#services .grid > div",
      "section#process .grid > div",
      "section#what-i-do .grid > div",
    ].join(", ");

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        if (dotRef.current) dotRef.current.style.opacity = "1";
        if (ringRef.current) ringRef.current.style.opacity = "1";
        if (ambientRef.current) ambientRef.current.style.opacity = "1";
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // 1. Contextual cursor label & pointer state
      const clickable = target.closest(
        "a, button, [role='button'], [data-cursor]"
      ) as HTMLElement | null;

      if (clickable) {
        setIsInteractive(true);
        const label = clickable.getAttribute("data-cursor-text") || "";
        setCursorText(label);

        if (isPortfolio) {
          const rect = clickable.getBoundingClientRect();
          const isCompactButton =
            rect.width > 40 &&
            rect.width < 340 &&
            rect.height > 28 &&
            rect.height < 84 &&
            !clickable.closest(".project-visual");

          if (isCompactButton) {
            const relX =
              (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
            const relY =
              (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
            if (activeMagneticRef.current.el !== clickable) {
              if (activeMagneticRef.current.el) {
                activeMagneticRef.current.el.style.translate = "";
              }
              activeMagneticRef.current.el = clickable;
              activeMagneticRef.current.cx = 0;
              activeMagneticRef.current.cy = 0;
            }
            activeMagneticRef.current.tx = Math.max(-7, Math.min(7, relX * 6));
            activeMagneticRef.current.ty = Math.max(-5, Math.min(5, relY * 4.5));
          } else if (activeMagneticRef.current.el) {
            activeMagneticRef.current.tx = 0;
            activeMagneticRef.current.ty = 0;
          }
        }
      } else {
        setIsInteractive(false);
        setCursorText("");
        if (activeMagneticRef.current.el) {
          activeMagneticRef.current.tx = 0;
          activeMagneticRef.current.ty = 0;
        }
      }

      if (!isPortfolio) return;

      // 2. Delegated Liquid-Glass Card Specular Spotlight
      const matchedCard = target.closest(cardSelector) as HTMLElement | null;
      if (matchedCard !== currentCard) {
        if (currentCard) {
          currentCard.style.setProperty("--obsidian-hover", "0");
        }
        currentCard = matchedCard;
      }

      if (matchedCard && !matchedCard.closest("nav")) {
        const rect = matchedCard.getBoundingClientRect();
        const lx = e.clientX - rect.left;
        const ly = e.clientY - rect.top;
        matchedCard.classList.add("obsidian-sheen-card");
        matchedCard.style.setProperty("--cx", `${lx.toFixed(1)}px`);
        matchedCard.style.setProperty("--cy", `${ly.toFixed(1)}px`);
        matchedCard.style.setProperty("--obsidian-hover", "1");
        trackedCardsRef.current.add(matchedCard);
      }
    };

    const onPointerDown = () => setIsPressed(true);
    const onPointerUp = () => setIsPressed(false);
    const onMouseLeave = () => {
      visible = false;
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
      if (ambientRef.current) ambientRef.current.style.opacity = "0";
      if (currentCard) {
        currentCard.style.setProperty("--obsidian-hover", "0");
        currentCard = null;
      }
      if (activeMagneticRef.current.el) {
        activeMagneticRef.current.el.style.translate = "";
        activeMagneticRef.current.el = null;
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    let rafId = 0;
    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ambX += (mouseX - ambX) * 0.09;
      ambY += (mouseY - ambY) * 0.09;

      const vx = ringX - prevRingX;
      const vy = ringY - prevRingY;
      prevRingX = ringX;
      prevRingY = ringY;

      const speed = Math.min(Math.hypot(vx, vy), 36);
      const angle = (Math.atan2(vy, vx) * 180) / Math.PI;
      const stretch = 1 + speed * 0.012;
      const squash = 1 - speed * 0.006;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      if (ringRef.current) {
        const hasLabel = ringRef.current.dataset.hasLabel === "true";
        if (hasLabel || !isPortfolio) {
          ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
        } else {
          ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) rotate(${angle.toFixed(
            1
          )}deg) scale(${stretch.toFixed(3)}, ${squash.toFixed(3)})`;
        }
      }

      if (ambientRef.current && isPortfolio) {
        ambientRef.current.style.transform = `translate3d(${ambX}px, ${ambY}px, 0) translate(-50%, -50%)`;
      }

      const mag = activeMagneticRef.current;
      if (mag.el) {
        mag.cx += (mag.tx - mag.cx) * 0.2;
        mag.cy += (mag.ty - mag.cy) * 0.2;
        if (Math.abs(mag.cx) > 0.05 || Math.abs(mag.cy) > 0.05) {
          mag.el.style.translate = `${mag.cx.toFixed(2)}px ${mag.cy.toFixed(
            2
          )}px`;
        } else if (mag.tx === 0 && mag.ty === 0) {
          mag.el.style.translate = "";
          mag.el = null;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const trackedCardsSnapshot = trackedCardsRef.current;

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      trackedCardsSnapshot.forEach((c) => {
        c.classList.remove("obsidian-sheen-card");
        c.style.removeProperty("--cx");
        c.style.removeProperty("--cy");
        c.style.removeProperty("--obsidian-hover");
      });
      trackedCardsSnapshot.clear();
      if (activeMagneticRef.current.el) {
        activeMagneticRef.current.el.style.translate = "";
        activeMagneticRef.current.el = null;
      }
    };
  }, [isPortfolio]);

  return (
    <>
      {isPortfolio && (
        <style jsx global>{`
          .obsidian-sheen-card {
            position: relative;
          }
          .obsidian-sheen-card::after {
            content: "";
            position: absolute;
            inset: 0;
            border-radius: inherit;
            pointer-events: none;
            opacity: var(--obsidian-hover, 0);
            transition: opacity 420ms cubic-bezier(0.22, 1, 0.36, 1);
            background: radial-gradient(
              520px circle at var(--cx, 50%) var(--cy, 50%),
              rgba(224, 40, 79, 0.14) 0%,
              rgba(245, 243, 239, 0.055) 32%,
              transparent 68%
            );
            z-index: 2;
          }
          .obsidian-sheen-card:hover {
            border-color: rgba(255, 255, 255, 0.24);
          }
          .obsidian-hover-scope h1,
          .obsidian-hover-scope h2,
          .obsidian-hover-scope .philosophy-line {
            transition: text-shadow 350ms ease;
          }
          .obsidian-hover-scope h1:hover,
          .obsidian-hover-scope h2:hover,
          .obsidian-hover-scope .philosophy-line:hover {
            text-shadow: 0 0 36px rgba(245, 243, 239, 0.14);
          }
        `}</style>
      )}

      {enabled && isPortfolio && (
        <>
          {/* 1. Ambient Studio Rim-Light Aura (Portfolio Routes Only) */}
          {isPortfolio && (
            <div
              ref={ambientRef}
              aria-hidden="true"
              className="fixed top-0 left-0 pointer-events-none z-[15] w-[680px] h-[680px] rounded-full transition-opacity duration-500 will-change-transform"
              style={{
                opacity: 0,
                background:
                  "radial-gradient(circle, rgba(224,40,79,0.065) 0%, rgba(245,243,239,0.025) 38%, transparent 70%)",
              }}
            />
          )}

          {/* 2. Pinpoint Ivory/Rose Anchor Dot */}
          <div
            ref={dotRef}
            aria-hidden="true"
            className="fixed top-0 left-0 pointer-events-none z-[9999] transition-opacity duration-200 will-change-transform"
            style={{ opacity: 0 }}
          >
            <div
              className={`rounded-full transition-all duration-200 ${
                cursorText
                  ? "w-0 h-0 opacity-0"
                  : isPressed
                  ? "w-2 h-2 bg-rose shadow-[0_0_12px_rgba(224,40,79,0.9)]"
                  : isInteractive
                  ? "w-1.5 h-1.5 bg-rose"
                  : "w-1.5 h-1.5 bg-cream/90"
              }`}
            />
          </div>

          {/* 3. Morphing Editorial Obsidian Ring / Contextual Smoked-Glass Pill */}
          <div
            ref={ringRef}
            data-has-label={cursorText ? "true" : "false"}
            aria-hidden="true"
            className="fixed top-0 left-0 pointer-events-none z-[9998] transition-opacity duration-200 will-change-transform"
            style={{ opacity: 0 }}
          >
            <div
              className={`flex items-center justify-center rounded-full transition-all duration-300 ease-out ${
                cursorText
                  ? "gap-2 px-4 py-1.5 bg-[#141416]/92 border border-rose/55 text-[10px] tracking-[0.22em] uppercase font-semibold text-cream shadow-[0_10px_30px_rgba(0,0,0,0.65),0_0_20px_rgba(224,40,79,0.2)] backdrop-blur-xl"
                  : isInteractive
                  ? `w-11 h-11 border border-rose/70 bg-rose/[0.08] shadow-[0_0_22px_rgba(224,40,79,0.22)] ${
                      isPressed ? "scale-90" : "scale-100"
                    }`
                  : `w-8 h-8 border border-white/[0.22] bg-transparent ${
                      isPressed ? "scale-75 border-rose/60" : "scale-100"
                    }`
              }`}
            >
              {cursorText && (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-rose animate-pulse" />
                  <span>{cursorText}</span>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
