import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers | Swaniki",
  description: "Explore career opportunities at Swaniki.",
};

const roles = [
  {
    title: "Web & UI designers",
    type: "Creative",
    description:
      "Design clean, usable interfaces and website layouts that balance brand personality with clarity.",
  },
  {
    title: "Frontend developers",
    type: "Engineering",
    description:
      "Build fast, responsive web experiences and turn ideas into polished, reliable pages and products.",
  },
  {
    title: "Automation & operations",
    type: "Systems",
    description:
      "Help businesses run better by setting up CRMs, dashboards, and practical workflow automations.",
  },
];

export default function CareersPage() {
  return (
    <main className="page-wrap">
      <p className="eyebrow">Careers</p>
      <h1 className="page-title">Build useful things with Swaniki.</h1>
      <p className="page-lead">
        We like people who care about clarity, craft, and solving real business
        problems. If that sounds like you, we&apos;d love to hear from you.
      </p>

      <section className="section" aria-labelledby="open-roles">
        <div className="section-header">
          <h2 className="section-title" id="open-roles">
            Areas we hire for
          </h2>
          <p className="section-lead">
            Openings can be full-time, part-time, or project-based depending on the
            work.
          </p>
        </div>
        <div className="grid grid-3">
          {roles.map((role) => (
            <article className="card" key={role.title}>
              <p className="card-label">{role.type}</p>
              <h3>{role.title}</h3>
              <p>{role.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="apply">
        <div className="contact-panel">
          <p className="eyebrow">How to apply</p>
          <h2 className="section-title" id="apply">
            Send a short introduction
          </h2>
          <p>
            Share your portfolio, resume, or a few lines about what you do best at{" "}
            <a href="mailto:hello@swaniki.com">hello@swaniki.com</a>.
          </p>
          <p className="muted">Include the role or skill area in the subject line.</p>
        </div>
      </section>
    </main>
  );
}
