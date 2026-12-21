"use client";

import Link from "next/link";
import { useEffect } from "react";
import HeroConvergingBackdrop from "@/components/HeroConvergingBackdrop";

const FEATURES = [
  { id: "f1", label: "Products that ship" },
  { id: "f2", label: "Websites that convert" },
  { id: "f3", label: "Automation that saves time" },
  { id: "f4", label: "Real delivery, real support" },
] as const;

export default function HomeHero() {
  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("is-entered")) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) {
      root.classList.add("is-entered");
      return;
    }

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      root.classList.add("is-entered");
    };

    const foot = document.getElementById("foot2");
    const onEnd = (event: AnimationEvent) => {
      if (event.animationName !== "en-lift") return;
      finish();
      foot?.removeEventListener("animationend", onEnd);
    };

    foot?.addEventListener("animationend", onEnd);
    const safety = window.setTimeout(finish, 4000);

    return () => {
      foot?.removeEventListener("animationend", onEnd);
      window.clearTimeout(safety);
    };
  }, []);

  return (
    <section className="swaniki-hero" aria-label="Swaniki introduction">
      <HeroConvergingBackdrop />
      <div className="veil" aria-hidden="true" />

      <header className="bar" aria-label="Hero navigation">
        <Link className="brand" href="/" aria-label="Swaniki home">
          <svg className="brand-mark" viewBox="0 0 46 34" aria-hidden="true" focusable="false">
            <path d="M31.8 3.5H17.2a9.7 9.7 0 0 0 0 19.4h11.6a3.8 3.8 0 0 1 0 7.6H12.4" />
            <path d="M14.2 3.5h-2.4a9.7 9.7 0 0 0 0 19.4h11.6" />
          </svg>
          <span id="word">SWANIKI</span>
        </Link>

        <input className="navtoggle" type="checkbox" id="nav-open" aria-label="Open menu" />
        <label className="scrim" htmlFor="nav-open" aria-hidden="true" />
        <label className="burger" htmlFor="nav-open" aria-hidden="true">
          <svg viewBox="0 0 22 14" width="22" height="14" aria-hidden="true" focusable="false">
            <path className="b1" d="M1 1 H21" />
            <path className="b2" d="M1 7 H21" />
            <path className="b3" d="M1 13 H21" />
          </svg>
        </label>

        <nav className="navpanel" aria-label="Primary">
          <Link className="navlink" id="about" href="/about">
            <span>About</span>
          </Link>

          <Link className="navlink" id="product" href="/products">
            <span>Products</span>
          </Link>

          <Link className="navlink" id="solutions" href="/automation">
            <span>Automation</span>
            <svg className="caret" viewBox="0 0 10 6" aria-hidden="true" focusable="false">
              <path d="M1 1 L5 5 L9 1" />
            </svg>
          </Link>

          <Link className="navlink" id="login-link" href="/websites">
            <span id="login">Websites</span>
            <svg className="navarrow" viewBox="0 0 10 9" aria-hidden="true" focusable="false">
              <path d="M1 8 L8.5 1 M3 1 H8.5 V6.5" />
            </svg>
          </Link>

          <Link className="navlink" id="careers-link" href="/careers">
            <span id="careers">Careers</span>
          </Link>

          <Link className="navlink" id="others-link" href="/others">
            <span id="others">Others</span>
          </Link>

          <Link className="pill" href="/about#contact" aria-label="Contact Swaniki">
            <span id="contact">Contact</span>
          </Link>
        </nav>
      </header>

      <main className="hero" aria-label="Hero content">
        <h1 className="title">
          <span id="h1a">Digital work that looks</span>
          <span id="h1b">
            <span className="title-accent">sharp</span> and works hard.
          </span>
        </h1>

        <p className="sub">
          <span id="sub1">Swaniki helps businesses present clearly online,</span>
          <span id="sub2">sell confidently, and run smoother with practical systems.</span>
        </p>

        <Link className="cta" href="/websites" aria-label="Explore websites">
          <span id="cta">Explore websites</span>
          <svg className="arrow" viewBox="0 0 16 11" aria-hidden="true" focusable="false">
            <path d="M0 5.5 H14.6 M10.3 1.2 L14.9 5.5 L10.3 9.8" />
          </svg>
        </Link>

        <ul className="feats" aria-label="Swaniki strengths">
          {FEATURES.map((feature) => (
            <li key={feature.id}>
              <svg className="chev" viewBox="0 0 11 20" aria-hidden="true" focusable="false">
                <path d="M1.15 1.15 L9.6 10 L1.15 18.85" />
              </svg>
              <span id={feature.id}>{feature.label}</span>
            </li>
          ))}
        </ul>

        <span className="rule" aria-hidden="true" />
      </main>

      <footer className="foot" aria-label="Swaniki trust line">
        <p id="foot1">Built for clarity, speed, and real business growth.</p>
        <p id="foot2">2026</p>
      </footer>
    </section>
  );
}
