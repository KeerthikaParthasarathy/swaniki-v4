"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import FadeIn from "./FadeIn";

type Category = "All" | "Products" | "Websites" | "Automation";

type ShowcaseItem = {
  title: string;
  category: Exclude<Category, "All">;
  note: string;
  href: string;
  image: string;
  alt: string;
};

const filters: Category[] = ["All", "Products", "Websites", "Automation"];

const items: ShowcaseItem[] = [
  {
    title: "FounderSignal",
    category: "Products",
    note: "A product concept for tracking signals that matter to founders.",
    href: "/products",
    image: "/media/products/foundersignal.jpg",
    alt: "FounderSignal product screenshot",
  },
  {
    title: "Aetheria Website",
    category: "Websites",
    note: "A polished brand website built to make a strong first impression.",
    href: "/websites",
    image: "/media/websites/aetheria-website.webp",
    alt: "Aetheria website screenshot",
  },
  {
    title: "Lead Intelligence",
    category: "Automation",
    note: "A workflow view for turning incoming leads into clear next actions.",
    href: "/automation",
    image: "/media/products/lead-intelligence.jpg",
    alt: "Lead intelligence product screenshot",
  },
  {
    title: "Yash Honda",
    category: "Websites",
    note: "A business website designed for clarity, trust, and enquiries.",
    href: "/websites",
    image: "/media/websites/yash-honda.jpg",
    alt: "Yash Honda website screenshot",
  },
  {
    title: "Swatrack",
    category: "Products",
    note: "A practical tracking product built around simple day-to-day use.",
    href: "/products",
    image: "/media/products/swatrack.jpg",
    alt: "Swatrack product screenshot",
  },
  {
    title: "Kontentos",
    category: "Automation",
    note: "A content operations view for planning and keeping work moving.",
    href: "/automation",
    image: "/media/products/kontentos.jpg",
    alt: "Kontentos product screenshot",
  },
];

export default function HomeShowcaseSection() {
  const [active, setActive] = useState<Category>("All");

  const visible = useMemo(
    () => (active === "All" ? items : items.filter((item) => item.category === active)),
    [active],
  );

  return (
    <section className="home-showcase-section" aria-labelledby="home-showcase-title">
      <div className="home-showcase-inner">
        <FadeIn>
          <p className="eyebrow">Showcase</p>
        </FadeIn>
        <div className="home-showcase-head">
          <FadeIn delay={0.04}>
            <h2 id="home-showcase-title" className="section-title home-showcase-title">
              Built for products, websites, and automation.
            </h2>
          </FadeIn>
          <FadeIn delay={0.08}>
            <p className="section-lead home-showcase-lead">
              Browse real work and product builds. Clean visuals, practical systems, and no clutter.
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.1}>
          <div className="filter-tabs" role="tablist" aria-label="Showcase filters">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active === filter}
                className={`filter-tab${active === filter ? " is-active" : ""}`}
                onClick={() => setActive(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </FadeIn>

        <div className="home-showcase-grid">
          {visible.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.05} y={18}>
              <Link href={item.href} className="home-showcase-card">
                <div className="home-showcase-media">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={1200}
                    height={900}
                    className="home-showcase-art"
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  />
                </div>
                <div className="home-showcase-meta">
                  <p className="home-showcase-category">{item.category}</p>
                  <h3 className="home-showcase-card-title">{item.title}</h3>
                  <p className="home-showcase-note">{item.note}</p>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
