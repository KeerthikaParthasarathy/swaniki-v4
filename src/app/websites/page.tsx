import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Websites | Swaniki",
  description: "Website design and development services by Swaniki.",
};

const offerings = [
  {
    title: "Business websites",
    description:
      "Clear, credible websites that explain what you do and make it easy for customers to reach you.",
  },
  {
    title: "Landing pages",
    description:
      "Focused pages for campaigns, offers, and launches designed to turn attention into action.",
  },
  {
    title: "Care & support",
    description:
      "Ongoing updates, content changes, and performance-minded maintenance to keep your site fresh.",
  },
];

const liveProjects = [
  {
    name: "Hairport by Santino",
    category: "Beauty & local business",
    href: "https://hairport-by-santinoo.vercel.app/",
    image: "/media/websites/hairport%20santino-website.jpeg",
    alt: "Hairport by Santino website screenshot",
  },
  {
    name: "Yash Honda",
    category: "Automotive business",
    href: "https://yash-honda-2.vercel.app/",
    image: "/media/websites/yash-honda.jpg",
    alt: "Yash Honda website screenshot",
  },
  {
    name: "Aetheria",
    category: "Brand website",
    href: "https://mailjaiswal.github.io/Aetheria/",
    image: "/media/websites/aetheria-website.webp",
    alt: "Aetheria website screenshot",
  },
  {
    name: "Between Your Buns",
    category: "Food & hospitality",
    href: "https://betweenyourbuns.vercel.app/",
    image: "/media/websites/between-your-buns.jpg",
    alt: "Between Your Buns website screenshot",
  },
  {
    name: "The Coffee Factory",
    category: "Cafe website",
    href: "https://the-coffee-shop-1.vercel.app/",
    image: "/media/websites/coffee-factory.jpg",
    alt: "The Coffee Factory website screenshot",
  },
  {
    name: "Myra Studio",
    category: "Studio website",
    href: "https://myra-studio.vercel.app/",
    image: "/media/websites/myra-studio.jpg",
    alt: "Myra Studio website screenshot",
  },
  {
    name: "Boutique Hotel",
    category: "Hospitality",
    href: "https://restaurant-boutique-website.vercel.app/",
    image: "/media/websites/boutique-hotel.jpg",
    alt: "Boutique hotel website screenshot",
  },
  {
    name: "NovoExim",
    category: "Business website",
    href: "https://spring-shadow-8cdd.dsubhasmita413.workers.dev/",
    image: "/media/websites/novoexim.jpg",
    alt: "NovoExim website screenshot",
  },
  {
    name: "GS Consultants",
    category: "Professional services",
    href: "https://www.gsconsultantss.com/",
    image: "/media/websites/gs%20consultant-website.jpeg",
    alt: "GS Consultants website screenshot",
  },
  {
    name: "Wayfarer",
    category: "Brand website",
    href: "https://mailjaiswal.github.io/Wayfarer/",
    image: "/media/websites/wayfarer-website.webp",
    alt: "Wayfarer website screenshot",
  },
  {
    name: "Executive Portfolio",
    category: "Personal brand",
    href: "https://mailjaiswal.github.io/Executive-Portfolio-/",
    image: "/media/websites/executive-portfolio.jpg",
    alt: "Executive portfolio website screenshot",
  },
  {
    name: "Bombon Pune",
    category: "Food & local brand",
    href: "https://bombon-pune.vercel.app/",
    image: "/media/websites/bombon-website.jpeg",
    alt: "Bombon Pune website screenshot",
  },
];

export default function WebsitesPage() {
  return (
    <main className="page-wrap">
      <p className="eyebrow">Websites / Technology</p>
      <h1 className="page-title">Websites that make a strong first impression.</h1>
      <p className="page-lead">
        Swaniki builds fast, mobile-friendly websites with clear structure and
        thoughtful designâ€”so your business looks professional from the first click.
      </p>

      <section className="banner" aria-labelledby="website-offer">
        <div>
          <p className="eyebrow">Featured plan</p>
          <h2 id="website-offer">Website plan for growing businesses</h2>
          <p>
            A simple monthly plan for businesses that want a modern website without a
            heavy upfront build. Includes a clean layout, essential pages, and room to
            expand as you grow.
          </p>
        </div>
        <div className="price-pill">â‚¹1,500 / month</div>
      </section>

      <section className="section" aria-labelledby="web-services">
        <div className="section-header">
          <h2 className="section-title" id="web-services">
            What you get
          </h2>
          <p className="section-lead">
            Practical website services built around clarity, speed, and ease of use.
          </p>
        </div>
        <div className="grid grid-3">
          {offerings.map((item) => (
            <article className="card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="website-work">
        <div className="section-header">
          <h2 className="section-title" id="website-work">
            Live website work
          </h2>
          <p className="section-lead">
            Real project screenshots from live builds. Missing-URL projects are kept out until they are ready.
          </p>
        </div>
        <div className="grid grid-3 website-work-grid">
          {liveProjects.map((project) => (
            <Link
              key={project.name}
              href={project.href}
              className="card website-work-card"
              target="_blank"
              rel="noreferrer noopener"
            >
              <div className="website-work-media">
                <Image
                  src={project.image}
                  alt={project.alt}
                  width={1200}
                  height={760}
                  className="website-work-image"
                  sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                />
              </div>
              <div className="website-work-meta">
                <p className="card-label">{project.category}</p>
                <h3>{project.name}</h3>
                <p className="website-work-link">Visit live site</p>
              </div>
            </Link>
          ))}
        </div>
        <p className="section-note">
          Note: Vanguard CA and Ribbon are in progress, so they are not listed as live links here. Dhuan restaurant and Tadka-bar are also excluded until live URLs are confirmed.
        </p>
      </section>
    </main>
  );
}

