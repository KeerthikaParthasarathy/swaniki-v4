"use client";

import FadeIn from "./FadeIn";

const services = [
  {
    num: "01",
    title: "Products (Labs)",
    description:
      "Interactive product prototypes, AI-powered tools, and experimental digital builds crafted for rapid launch.",
  },
  {
    num: "02",
    title: "Websites (Technology)",
    description:
      "High-impact, motion-led websites tailored for Indian brands ? including our ?1,500/month managed website plan.",
  },
  {
    num: "03",
    title: "Automation",
    description:
      "Custom CRMs, live dashboards, and workflow automations that eliminate manual work.",
  },
  {
    num: "04",
    title: "Biometrics & Payroll",
    description:
      "Integrated attendance, biometric, and payroll solutions built for growing teams.",
  },
  {
    num: "05",
    title: "Others (Growth)",
    description:
      "Google My Business optimization, social media management, and promotional video reels.",
  },
];

export default function ServicesSection() {
  return (
    <section className="services-section" aria-labelledby="services-title">
      <div className="services-inner">
        <FadeIn>
          <p className="eyebrow services-eyebrow">What we do</p>
        </FadeIn>
        <FadeIn delay={0.05}>
          <h2 id="services-title" className="services-heading">
            Services
          </h2>
        </FadeIn>

        <div className="services-list">
          {services.map((service, index) => (
            <FadeIn key={service.num} delay={index * 0.08} y={20}>
              <div className="service-row">
                <div className="service-index">{service.num}</div>
                <div className="service-content">
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-desc">{service.description}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
