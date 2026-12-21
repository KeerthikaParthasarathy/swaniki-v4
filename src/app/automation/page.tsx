import type { Metadata } from "next";
import WorkflowMatrix from "@/components/WorkflowMatrix";

export const metadata: Metadata = {
  title: "Automation | Swaniki",
  description:
    "Automation services by Swaniki including CRMs, dashboards, biometric and payroll systems.",
};

const systems = [
  {
    title: "CRM setups",
    description:
      "Organize leads, follow-ups, and customer conversations in one place so nothing slips through the cracks.",
    points: ["Lead tracking", "Follow-up workflows", "Team visibility"],
  },
  {
    title: "Dashboards",
    description:
      "See the numbers that matter with simple dashboards that turn daily operations into clear decisions.",
    points: ["Business reporting", "Performance views", "Custom metrics"],
  },
  {
    title: "Biometric & payroll",
    description:
      "Connect attendance and payroll processes to reduce manual work and improve accuracy.",
    points: ["Attendance tracking", "Payroll support", "Process consistency"],
  },
];

export default function AutomationPage() {
  return (
    <main className="page-wrap">
      <p className="eyebrow">Automation</p>
      <h1 className="page-title">Automation that makes work feel lighter.</h1>
      <p className="page-lead">
        We connect the tools you already use and build practical systems that reduce
        manual work, improve follow-ups, and keep your operations running smoothly.
      </p>

      <WorkflowMatrix />

      <section className="section" aria-labelledby="automation-systems">
        <div className="section-header">
          <h2 className="section-title" id="automation-systems">
            Systems we can set up
          </h2>
          <p className="section-lead">
            Built around the way your business actually runs, with room to scale.
          </p>
        </div>
        <div className="grid grid-3">
          {systems.map((system) => (
            <article className="card" key={system.title}>
              <h3>{system.title}</h3>
              <p>{system.description}</p>
              <ul className="list">
                {system.points.map((point) => (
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
