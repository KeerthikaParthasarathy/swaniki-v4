import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Products | Swaniki",
  description: "Swaniki products and labs focused on practical business tools.",
};

type Product = {
  name: string;
  tag: string;
  note: string;
  image: string;
  alt: string;
  href?: string;
  cta?: string;
};

const products: Product[] = [
  {
    name: "FounderSignal",
    tag: "Signal board",
    note: "A focused view for founder priorities, follow-ups, and next moves, built to keep daily decisions clear.",
    image: "/media/products/foundersignal.jpg",
    alt: "FounderSignal product interface",
  },
  {
    name: "Swatrack",
    tag: "Tracking",
    note: "Simple day-to-day tracking built around clear workflows, so teams can see progress without extra noise.",
    image: "/media/products/swatrack.jpg",
    alt: "Swatrack product interface",
  },
  {
    name: "Lead Intelligence",
    tag: "Leads",
    note: "A structured workspace for reviewing enquiries and actions, helping teams respond with context.",
    image: "/media/products/lead-intelligence.jpg",
    alt: "Lead intelligence product interface",
  },
  {
    name: "Invoicer",
    tag: "Billing",
    note: "A calm billing view for records, status, and business basics, designed for everyday clarity.",
    image: "/media/products/invoicer.jpg",
    alt: "Invoicer product interface",
  },
  {
    name: "Kontentos",
    tag: "Content ops",
    note: "Plan content, keep ideas organised, and move work forward with a practical content workflow.",
    image: "/media/products/kontentos.jpg",
    alt: "Kontentos product interface",
  },
  {
    name: "Website Doctor",
    tag: "Labs preview",
    note: "A review concept for clear website checks and practical fixes, focused on what to improve next.",
    image: "/media/products/website-doctor.jpg",
    alt: "Website Doctor product interface",
  },
];

const stackLayers = [
  {
    label: "Interface",
    title: "Clear screens people actually use",
    note: "Web, mobile, and internal tools with simple flows.",
  },
  {
    label: "Logic",
    title: "Business rules that fit your process",
    note: "Approvals, statuses, and automation where it matters.",
  },
  {
    label: "Data",
    title: "Reliable records and reporting",
    note: "Clean data capture that feeds dashboards and decisions.",
  },
];

function ProductStackVisual() {
  return (
    <svg
      className="product-stack-svg"
      viewBox="0 0 720 420"
      role="img"
      aria-label="Product architecture stack showing interface, logic, and data layers"
    >
      <defs>
        <linearGradient id="stackCard" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F2EBE2" />
        </linearGradient>
      </defs>
      <rect width="720" height="420" rx="24" fill="#FBF7F2" />
      <circle cx="590" cy="72" r="130" fill="#ECDCCA" fillOpacity="0.55" />
      <circle cx="110" cy="350" r="140" fill="#ECDCCA" fillOpacity="0.4" />

      <g stroke="#CDBAA6" strokeWidth="2" strokeDasharray="6 8">
        <line className="stack-connector" x1="360" y1="132" x2="360" y2="176" />
        <line className="stack-connector stack-connector-b" x1="360" y1="252" x2="360" y2="296" />
      </g>
      <g fill="#B46A3A">
        <circle r="4" className="stack-pulse">
          <animateMotion dur="2.8s" repeatCount="indefinite" path="M360 132 L360 176" />
        </circle>
        <circle r="4" className="stack-pulse">
          <animateMotion dur="2.8s" begin="1.2s" repeatCount="indefinite" path="M360 252 L360 296" />
        </circle>
      </g>

      <g>
        <rect x="140" y="52" width="440" height="80" rx="16" fill="url(#stackCard)" stroke="#DCCAB6" />
        <circle className="stack-node-glow" cx="182" cy="92" r="18" fill="none" stroke="#D7A77F" />
        <circle cx="182" cy="92" r="10" fill="#F3E3D8" stroke="#C98D67" />
        <text x="220" y="84" fontFamily="Arial, Helvetica, sans-serif" fontSize="12" letterSpacing="2" fill="#7A3F1D">INTERFACE</text>
        <text x="220" y="110" fontFamily="Arial, Helvetica, sans-serif" fontSize="24" fill="#1F1A17">Apps &amp; web screens</text>
        <text x="548" y="98" textAnchor="end" fontFamily="Arial, Helvetica, sans-serif" fontSize="12" fill="#655D56">Fast, clear UI</text>
      </g>

      <g>
        <rect x="110" y="176" width="500" height="80" rx="16" fill="url(#stackCard)" stroke="#CFAF90" />
        <circle className="stack-node-glow stack-node-glow-b" cx="152" cy="216" r="18" fill="none" stroke="#D7A77F" />
        <circle cx="152" cy="216" r="10" fill="#F3E3D8" stroke="#C98D67" />
        <text x="190" y="208" fontFamily="Arial, Helvetica, sans-serif" fontSize="12" letterSpacing="2" fill="#7A3F1D">LOGIC</text>
        <text x="190" y="234" fontFamily="Arial, Helvetica, sans-serif" fontSize="24" fill="#1F1A17">Workflows &amp; automations</text>
        <text x="578" y="222" textAnchor="end" fontFamily="Arial, Helvetica, sans-serif" fontSize="12" fill="#655D56">Rules that fit</text>
      </g>

      <g>
        <rect x="80" y="296" width="560" height="84" rx="16" fill="url(#stackCard)" stroke="#DCCAB6" />
        <circle className="stack-node-glow stack-node-glow-c" cx="122" cy="338" r="18" fill="none" stroke="#D7A77F" />
        <circle cx="122" cy="338" r="10" fill="#F3E3D8" stroke="#C98D67" />
        <text x="160" y="330" fontFamily="Arial, Helvetica, sans-serif" fontSize="12" letterSpacing="2" fill="#7A3F1D">DATA</text>
        <text x="160" y="356" fontFamily="Arial, Helvetica, sans-serif" fontSize="24" fill="#1F1A17">Records, reports, integrations</text>
        <text x="608" y="344" textAnchor="end" fontFamily="Arial, Helvetica, sans-serif" fontSize="12" fill="#655D56">Ready to scale</text>
      </g>

      <text x="360" y="400" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="12" letterSpacing="3" fill="#8A7B6B">A PRACTICAL STACK FOR REAL BUSINESS USE</text>
    </svg>
  );
}

export default function ProductsPage() {
  return (
    <main className="page-wrap">
      <p className="eyebrow">Products / Labs</p>
      <h1 className="page-title">Useful products, built with purpose.</h1>
      <p className="page-lead">
        From focused business tools to experiments in the lab, this space showcases
        what Swaniki is building and what can be tailored for your needs.
      </p>

      <section className="section" aria-labelledby="products-grid-title">
        <div className="section-header">
          <h2 className="section-title" id="products-grid-title">
            Inside the lab
          </h2>
          <p className="section-lead">
            Practical tools and experiments built around real workflows. Some are ready to use,
            and others can be shaped around how your business works.
          </p>
        </div>

        <div className="grid grid-3">
          {products.map((product) => (
            <article className="card product-card-item" key={product.name}>
              <div className="product-media">
                <Image
                  src={product.image}
                  alt={product.alt}
                  width={1200}
                  height={900}
                  className="product-media-image"
                  sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw"
                />
              </div>
              <p className="card-label">{product.tag}</p>
              <h3>{product.name}</h3>
              <p>{product.note}</p>
              {product.href ? (
                <p className="website-work-link">
                  <Link href={product.href}>{product.cta ?? "Learn more"}</Link>
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="section product-architecture-section" aria-labelledby="product-architecture-title">
        <div className="product-architecture-layout">
          <div className="product-architecture-visual">
            <ProductStackVisual />
          </div>
          <div className="product-architecture-copy">
            <p className="card-label">Architecture</p>
            <h2 className="section-title" id="product-architecture-title">
              A simple stack behind every product.
            </h2>
            <p className="section-lead">
              We build in layers so the experience stays clear for users and easy for
              your team to grow over time.
            </p>
            <div className="product-stack-list">
              {stackLayers.map((layer) => (
                <div className="product-stack-item" key={layer.label}>
                  <p className="product-stack-label">{layer.label}</p>
                  <div>
                    <h3 className="product-stack-title">{layer.title}</h3>
                    <p className="product-stack-note">{layer.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
