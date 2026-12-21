"use client";

import Image from "next/image";
import FadeIn from "./FadeIn";
import AnimatedText from "./AnimatedText";
import ContactButton from "./ContactButton";

const storyText =
  "Swaniki builds high-impact digital experiences for ambitious Indian brands - combining motion-led websites, practical automation, and growth systems that stand out and drive real results.";

type CornerCard = {
  className: string;
  label: string;
  src: string;
  alt: string;
};

const corners: CornerCard[] = [
  {
    className: "about-corner-tl",
    label: "Brand",
    src: "/media/about/about-brand.png",
    alt: "Swaniki brand visual",
  },
  {
    className: "about-corner-tr",
    label: "Websites",
    src: "/media/about/about-web.png",
    alt: "Swaniki website work visual",
  },
  {
    className: "about-corner-bl",
    label: "Products",
    src: "/media/about/about-product.png",
    alt: "Swaniki product visual",
  },
  {
    className: "about-corner-br",
    label: "Automation",
    src: "/media/about/about-automation.png",
    alt: "Swaniki automation visual",
  },
];

function CornerVisual({ card }: { card: CornerCard }) {
  return (
    <div className={`about-corner ${card.className}`} aria-hidden="true">
      <div className="about-corner-card">
        <div className="about-corner-media">
          <Image
            src={card.src}
            alt={card.alt}
            fill
            className="about-corner-image"
            sizes="(max-width: 700px) 96px, (max-width: 1100px) 150px, 190px"
          />
        </div>
        <span className="about-corner-label">{card.label}</span>
      </div>
    </div>
  );
}

export default function AboutSection() {
  return (
    <section className="about-section dark-section" aria-labelledby="about-title">
      <div className="about-inner">
        <FadeIn className="about-corner-wrap about-corner-wrap-tl" x={-30} y={0} delay={0.05}>
          <CornerVisual card={corners[0]} />
        </FadeIn>
        <FadeIn className="about-corner-wrap about-corner-wrap-tr" x={30} y={0} delay={0.05}>
          <CornerVisual card={corners[1]} />
        </FadeIn>
        <FadeIn className="about-corner-wrap about-corner-wrap-bl" x={-30} y={0} delay={0.1}>
          <CornerVisual card={corners[2]} />
        </FadeIn>
        <FadeIn className="about-corner-wrap about-corner-wrap-br" x={30} y={0} delay={0.1}>
          <CornerVisual card={corners[3]} />
        </FadeIn>

        <div className="about-center">
          <FadeIn>
            <p className="eyebrow about-eyebrow">The Swaniki story</p>
          </FadeIn>
          <FadeIn delay={0.05}>
            <h2 id="about-title" className="hero-heading about-heading">
              About Swaniki
            </h2>
          </FadeIn>
          <div className="about-text-wrap">
            <AnimatedText text={storyText} className="about-text" />
          </div>
          <FadeIn delay={0.1} y={16}>
            <div className="about-cta">
              <ContactButton href="/about" label="Contact us" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
