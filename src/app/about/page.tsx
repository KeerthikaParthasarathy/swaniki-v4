import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About & Contact | Swaniki",
  description: "Learn about Swaniki and get in touch.",
};

const values = [
  {
    title: "Clarity first",
    description:
      "We keep messaging, design, and systems simple so people understand what to do next.",
  },
  {
    title: "Practical builds",
    description:
      "We focus on tools and websites that solve real problems instead of adding unnecessary complexity.",
  },
  {
    title: "Ready to grow",
    description:
      "Every project is set up with a clean foundation that can evolve as the business grows.",
  },
];

const clientWork = [
  { name: "Hairport Santino", logoText: "Hairport Santino" },
  { name: "Yash Honda", logoText: "Yash Honda" },
  { name: "Aetheria", logoText: "Aetheria" },
  { name: "NovoExim", logoText: "NovoExim" },
];

export default function AboutPage() {
  return (
    <main className="page-wrap">
      <div className="about-brand-lockup">
        <Image
          src="/media/logos/swaniki-logo.png"
          alt="Swaniki"
          width={180}
          height={52}
          className="about-brand-logo"
          priority
        />
      </div>
      <p className="eyebrow">About & Contact</p>
      <h1 className="page-title">A small team with a practical mindset.</h1>
      <p className="page-lead">
        Swaniki works at the intersection of design, technology, and operations. We
        help businesses show up well online and run more smoothly behind the scenes.
      </p>

      <section className="section" aria-labelledby="client-work">
        <div className="section-header">
          <h2 className="section-title" id="client-work">
            Selected client work
          </h2>
          <p className="section-lead">
            A few of the businesses and brands we&apos;ve built for.
          </p>
        </div>
        <div className="about-client-strip" aria-label="Client names">
          {clientWork.map((client) => (
            <span className="about-client-pill" key={client.name}>
              {client.logoText}
            </span>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="about-values">
        <div className="section-header">
          <h2 className="section-title" id="about-values">
            How we work
          </h2>
          <p className="section-lead">
            The goal is simple: make digital work feel clear, useful, and easy to
            manage.
          </p>
        </div>
        <div className="grid grid-3">
          {values.map((value) => (
            <article className="card" key={value.title}>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="contact">
        <div className="grid grid-2">
          <div className="contact-panel">
            <p className="eyebrow">Contact</p>
            <h2 className="section-title" id="contact">
              Let&apos;s build something useful
            </h2>
            <p>
              Email: <a href="mailto:hello@swaniki.com">hello@swaniki.com</a>
            </p>
            <p>
              Phone / WhatsApp: <span className="muted">+91 00000 00000</span>
            </p>
            <p className="muted">
              Replace the contact placeholders with your official details before
              launch.
            </p>
          </div>
          <div className="contact-panel">
            <p className="eyebrow">What to include</p>
            <h2 className="section-title">A quick project note</h2>
            <ul className="list">
              <li>What you need (website, automation, or support)</li>
              <li>Your business name and location</li>
              <li>Any timeline or reference you have in mind</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
