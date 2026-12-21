import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Others | Swaniki",
  description: "Google Business Profile and social media management services by Swaniki.",
};

const services = [
  {
    label: "Visibility",
    title: "Google Business Profile (GMB)",
    description:
      "Set up and improve your Google presence so nearby customers can find accurate information and trust your business.",
    points: [
      "Profile setup and cleanup",
      "Business info and service details",
      "Photo and update guidance",
    ],
  },
  {
    label: "Growth",
    title: "Social Media Management",
    description:
      "Consistent, on-brand social content that keeps your business active and helps the right people remember you.",
    points: [
      "Content planning",
      "Post and reel coordination",
      "Brand-consistent messaging",
    ],
  },
];

export default function OthersPage() {
  return (
    <main className="page-wrap">
      <p className="eyebrow">Others</p>
      <h1 className="page-title">Extra support where it matters.</h1>
      <p className="page-lead">
        Beyond products and websites, Swaniki helps businesses stay visible and
        consistent with local presence and social media support.
      </p>

      <section className="section" aria-labelledby="other-services">
        <div className="section-header">
          <h2 className="section-title" id="other-services">
            Services
          </h2>
          <p className="section-lead">
            Simple add-on services that strengthen your brand across channels.
          </p>
        </div>
        <div className="grid grid-2">
          {services.map((service) => (
            <article className="card" key={service.title}>
              <p className="card-label">{service.label}</p>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="list">
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
