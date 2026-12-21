"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

type Tile = {
  label: string;
  image: string;
  alt: string;
};

const tiles: Tile[] = [
  { label: "Aetheria", image: "/media/websites/aetheria-website.webp", alt: "Aetheria website screenshot" },
  { label: "Yash Honda", image: "/media/websites/yash-honda.jpg", alt: "Yash Honda website screenshot" },
  { label: "Hairport", image: "/media/websites/hairport.jpg", alt: "Hairport website screenshot" },
  { label: "Between Your Buns", image: "/media/websites/between-your-buns.jpg", alt: "Between Your Buns website screenshot" },
  { label: "Wayfarer", image: "/media/websites/wayfarer-website.webp", alt: "Wayfarer website screenshot" },
  { label: "Myra Studio", image: "/media/websites/myra-studio.jpg", alt: "Myra Studio website screenshot" },
  { label: "Coffee Factory", image: "/media/websites/coffee-factory.jpg", alt: "Coffee Factory website screenshot" },
  { label: "NovoExim", image: "/media/websites/novoexim.jpg", alt: "NovoExim website screenshot" },
  { label: "Executive Portfolio", image: "/media/websites/executive-portfolio.jpg", alt: "Executive portfolio website screenshot" },
  { label: "Boutique Hotel", image: "/media/websites/boutique-hotel.jpg", alt: "Boutique hotel website screenshot" },
];

function Row({
  items,
  direction,
  rowRef,
}: {
  items: Tile[];
  direction: "left" | "right";
  rowRef: (el: HTMLDivElement | null) => void;
}) {
  return (
    <div className="marquee-row">
      <div className="marquee-track" ref={rowRef} data-direction={direction}>
        {items.map((tile, i) => (
          <Link
            key={`${tile.label}-${i}`}
            href="/websites"
            className="marquee-tile"
            aria-label={`Open websites page: ${tile.alt}`}
          >
            <div className="marquee-media">
              <Image
                src={tile.image}
                alt={tile.alt}
                width={840}
                height={540}
                className="marquee-art"
                sizes="420px"
              />
            </div>
            <span className="marquee-tile-label">{tile.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function MarqueeSection() {
  const trackA = useRef<HTMLDivElement | null>(null);
  const trackB = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let raf = 0;
    let sectionVisible = false;

    const update = () => {
      raf = 0;
      const section = sectionRef.current;
      if (!section || !sectionVisible) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.min(Math.max((vh - rect.top) / (vh + rect.height), 0), 1);
      const offset = (progress - 0.5) * 220;

      if (trackA.current) {
        trackA.current.style.transform = `translate3d(${-offset}px, 0, 0)`;
      }
      if (trackB.current) {
        trackB.current.style.transform = `translate3d(${offset}px, 0, 0)`;
      }
    };

    const onScroll = () => {
      if (!sectionVisible || raf) return;
      raf = window.requestAnimationFrame(update);
    };

    const section = sectionRef.current;
    const observer =
      section && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([entry]) => {
            sectionVisible = entry.isIntersecting;
            if (sectionVisible) onScroll();
            else if (raf) {
              window.cancelAnimationFrame(raf);
              raf = 0;
            }
          }, { rootMargin: "80px" })
        : null;

    if (section && observer) {
      observer.observe(section);
    } else {
      sectionVisible = true;
      update();
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer?.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const rowA = [...tiles, ...tiles, ...tiles];
  const rowB = [...tiles.slice().reverse(), ...tiles.slice().reverse(), ...tiles.slice().reverse()];

  return (
    <section className="marquee-section dark-section" aria-label="Showcase wall" ref={sectionRef}>
      <div className="marquee-inner">
        <p className="eyebrow marquee-eyebrow">Showcase wall</p>
        <h2 className="hero-heading marquee-heading">Made to be seen.</h2>
        <p className="marquee-lead">
          A moving look at real website work built for brands that want to stand out.
        </p>
      </div>
      <div className="marquee-rows">
        <Row items={rowA} direction="left" rowRef={(el) => { trackA.current = el; }} />
        <Row items={rowB} direction="right" rowRef={(el) => { trackB.current = el; }} />
      </div>
    </section>
  );
}
