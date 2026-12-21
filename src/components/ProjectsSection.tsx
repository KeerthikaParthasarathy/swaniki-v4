"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import FadeIn from "./FadeIn";
import LiveProjectButton from "./LiveProjectButton";

type ProjectImage = {
  label: string;
  src: string;
  fallbackSrc?: string;
  alt: string;
  aspect: "stack" | "tall";
};

type Project = {
  num: string;
  category: string;
  title: string;
  href: string;
  external?: boolean;
  status?: string;
  images: ProjectImage[];
};

const projects: Project[] = [
  {
    num: "01",
    category: "Live / Beauty & Local Business",
    title: "Hairport by Santino",
    href: "https://hairport-by-santinoo.vercel.app/",
    external: true,
    images: [
      {
        label: "Homepage",
        src: "/media/websites/hairport.jpg",
        fallbackSrc: "/media/websites/hairport-website.jpeg",
        alt: "Hairport by Santino website homepage screenshot",
        aspect: "stack",
      },
      {
        label: "Salon view",
        src: "/media/websites/hairport-website.jpeg",
        fallbackSrc: "/media/websites/hairport%20santino-website.jpeg",
        alt: "Hairport salon website screenshot",
        aspect: "stack",
      },
      {
        label: "Full page",
        src: "/media/websites/hairport%20santino-website.jpeg",
        fallbackSrc: "/media/websites/hairport.jpg",
        alt: "Hairport website full page screenshot",
        aspect: "tall",
      },
    ],
  },
  {
    num: "02",
    category: "Live / Automotive Business",
    title: "Yash Honda",
    href: "https://yash-honda-2.vercel.app/",
    external: true,
    images: [
      {
        label: "Homepage",
        src: "/media/websites/yash-honda.jpg",
        fallbackSrc: "/media/websites/honda-wesbite.jpeg",
        alt: "Yash Honda website homepage screenshot",
        aspect: "stack",
      },
      {
        label: "Showroom view",
        src: "/media/websites/honda-wesbite.jpeg",
        fallbackSrc: "/media/websites/yash-honda.jpg",
        alt: "Yash Honda website showroom screenshot",
        aspect: "stack",
      },
      {
        label: "Brand view",
        src: "/media/websites/yash-honda.jpg",
        fallbackSrc: "/media/websites/honda-wesbite.jpeg",
        alt: "Yash Honda website brand view screenshot",
        aspect: "tall",
      },
    ],
  },
  {
    num: "03",
    category: "In Progress / Corporate Web",
    title: "Vanguard CA Associates",
    href: "/websites",
    status: "Work in progress - live link coming soon",
    images: [
      {
        label: "Executive profile",
        src: "/media/websites/executive-portfolio.jpg",
        fallbackSrc: "/media/websites/executive-portfolio.png",
        alt: "Executive portfolio website screenshot",
        aspect: "stack",
      },
      {
        label: "Founder profile",
        src: "/media/websites/founder-website.jpeg",
        fallbackSrc: "/media/websites/executive-portfolio.jpg",
        alt: "Founder website screenshot",
        aspect: "stack",
      },
      {
        label: "Consulting layout",
        src: "/media/websites/gs%20consultant-website.jpeg",
        fallbackSrc: "/media/websites/executive-portfolio.jpg",
        alt: "Consulting website layout screenshot",
        aspect: "tall",
      },
    ],
  },
];

function ProjectImageCard({
  image,
  href,
  external,
}: {
  image: ProjectImage;
  href: string;
  external?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const [fallbackFailed, setFallbackFailed] = useState(false);
  const activeSrc = failed && image.fallbackSrc && !fallbackFailed ? image.fallbackSrc : image.src;
  const showFallbackPanel = failed && (!image.fallbackSrc || fallbackFailed);

  return (
    <Link
      href={href}
      className={`project-image ${image.aspect === "tall" ? "project-image-tall" : "project-image-stack"}`}
      aria-label={`Open ${image.label} preview`}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer noopener" : undefined}
    >
      {!showFallbackPanel ? (
        <Image
          src={activeSrc}
          alt={image.alt}
          width={900}
          height={image.aspect === "tall" ? 1200 : 700}
          className="project-art"
          sizes="(max-width: 900px) 100vw, 50vw"
          onError={() => {
            if (!failed) {
              setFailed(true);
              return;
            }
            setFallbackFailed(true);
          }}
        />
      ) : (
        <div className="project-art project-art-fallback" aria-hidden="true">
          <span className="project-art-fallback-label">{image.label}</span>
        </div>
      )}
      {!showFallbackPanel ? (
        <span className="project-preview-play" aria-hidden="true">
          <span className="project-preview-play-icon">
            <Play size={13} fill="currentColor" />
          </span>
          <span>{external ? "Open site" : "View details"}</span>
        </span>
      ) : null}
    </Link>
  );
}

function ProjectCard({
  project,
  index,
  total,
  scrollYProgress,
}: {
  project: Project;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}) {
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const rangeStart = index / total;
  const scale = useTransform(scrollYProgress, [rangeStart, 1], [1, targetScale]);

  return (
    <div className="project-card-wrap" style={{ top: `calc(96px + ${index * 28}px)` }}>
      <motion.article className="project-card" style={{ scale }}>
        <div className="project-card-top">
          <div className="project-card-meta">
            <span className="project-num">{project.num}</span>
            <div className="project-title-block">
              <p className="project-category">{project.category}</p>
              <h3 className="project-title">{project.title}</h3>
              {project.status ? <p className="project-status">{project.status}</p> : null}
            </div>
          </div>
          <LiveProjectButton
            href={project.href}
            external={project.external}
            label={project.external ? "Visit live site" : "View websites"}
          />
        </div>

        <div className="project-card-grid">
          <div className="project-col-left">
            <ProjectImageCard image={project.images[0]} href={project.href} external={project.external} />
            <ProjectImageCard image={project.images[1]} href={project.href} external={project.external} />
          </div>
          <div className="project-col-right">
            <ProjectImageCard image={project.images[2]} href={project.href} external={project.external} />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section className="projects-section dark-section" aria-labelledby="work-title">
      <div className="projects-inner">
        <FadeIn>
          <p className="eyebrow projects-eyebrow">Selected work</p>
        </FadeIn>
        <FadeIn delay={0.05}>
          <h2 id="work-title" className="hero-heading projects-heading">
            Work
          </h2>
        </FadeIn>

        <div className="projects-stack" ref={containerRef}>
          {projects.map((project, index) => (
            <ProjectCard
              key={project.num}
              project={project}
              index={index}
              total={projects.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

