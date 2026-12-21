"use client";

import { useState } from "react";

type Tile = {
  id: string;
  label: string;
  title: string;
  summary: string;
  points: string[];
  outcome: string;
  art: "crm" | "dashboard" | "biometric" | "booking" | "api";
};

const tiles: Tile[] = [
  {
    id: "crm",
    label: "CRM pipeline",
    title: "Track every enquiry",
    summary: "See new leads, follow-ups, and closures in one clear pipeline so the team knows what to do next.",
    points: ["Lead stages that match your process", "Follow-up reminders and ownership", "WhatsApp/call context in one place"],
    outcome: "Fewer missed enquiries and faster follow-ups.",
    art: "crm",
  },
  {
    id: "dashboards",
    label: "Dashboards",
    title: "Numbers you can act on",
    summary: "A simple live view of sales, operations, and team performance without digging through spreadsheets.",
    points: ["Daily/weekly business snapshots", "Branch or team-wise views", "Clean reports for owners"],
    outcome: "Clear decisions based on current numbers.",
    art: "dashboard",
  },
  {
    id: "biometric",
    label: "Biometric & payroll",
    title: "Attendance to payout",
    summary: "Connect attendance data to payroll rules so monthly processing is accurate and less manual.",
    points: ["Attendance capture and regularisation", "Shift and leave rules", "Payroll-ready summaries"],
    outcome: "Accurate payouts with less back-and-forth.",
    art: "biometric",
  },
  {
    id: "booking",
    label: "Booking sync",
    title: "Bookings in sync",
    summary: "Keep appointments, schedules, and confirmations aligned across the tools your team already uses.",
    points: ["Calendar and slot coordination", "Confirmation and reminder flows", "Status updates your team can trust"],
    outcome: "Fewer scheduling mistakes and no-shows.",
    art: "booking",
  },
  {
    id: "api",
    label: "API workflows",
    title: "Systems that talk",
    summary: "Connect your website, CRM, billing, and internal tools so information moves without re-entry.",
    points: ["Safe data handoffs between tools", "Trigger-based actions and alerts", "Built around your existing stack"],
    outcome: "Less manual work between systems.",
    art: "api",
  },
];

function TileArt({ kind }: { kind: Tile["art"] }) {
  const common = { stroke: "currentColor", strokeWidth: 1.6, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg className="workflow-art" width={64} height={64} viewBox="0 0 64 64" aria-hidden="true">
      {kind === "crm" && (
        <g {...common}>
          <rect x="10" y="14" width="12" height="36" rx="3" />
          <rect x="26" y="20" width="12" height="30" rx="3" />
          <rect x="42" y="10" width="12" height="40" rx="3" />
          <path d="M16 32h0M32 30h0M48 24h0" strokeWidth="2.4" />
        </g>
      )}
      {kind === "dashboard" && (
        <g {...common}>
          <rect x="10" y="12" width="44" height="40" rx="6" />
          <path d="M10 24h44M28 24v28" />
          <path d="M35 42l5-6 5 3 4-8" />
          <circle cx="19" cy="37" r="5" />
        </g>
      )}
      {kind === "biometric" && (
        <g {...common}>
          <rect x="18" y="10" width="28" height="44" rx="6" />
          <circle cx="32" cy="28" r="7" />
          <path d="M24 46c0-4.4 3.6-8 8-8s8 3.6 8 8" />
          <path d="M46 20h4M46 28h4M46 36h4" />
        </g>
      )}
      {kind === "booking" && (
        <g {...common}>
          <rect x="12" y="14" width="40" height="38" rx="6" />
          <path d="M12 24h40M24 10v8M40 10v8" />
          <path d="M27 35l4 4 7-8" />
        </g>
      )}
      {kind === "api" && (
        <g {...common}>
          <circle cx="16" cy="32" r="5" />
          <circle cx="48" cy="18" r="5" />
          <circle cx="48" cy="46" r="5" />
          <path d="M21 30l22-10M21 34l22 10M44 22l0 20" />
        </g>
      )}
    </svg>
  );
}

export default function WorkflowMatrix() {
  const [activeId, setActiveId] = useState<string>(tiles[0].id);
  const active = tiles.find((t) => t.id === activeId) ?? tiles[0];
  const renderTile = (tile: Tile, decorative = false) => {
    const selected = tile.id === activeId;
    const content = (
      <>
        <span className="workflow-tile-icon">
          <TileArt kind={tile.art} />
        </span>
        <span className="workflow-tile-text">
          <span className="workflow-tile-label">{tile.label}</span>
          <span className="workflow-tile-title">{tile.title}</span>
        </span>
      </>
    );

    if (decorative) {
      return (
        <div key={`duplicate-${tile.id}`} className="workflow-tile" aria-hidden="true">
          {content}
        </div>
      );
    }

    return (
      <button
        key={tile.id}
        type="button"
        role="option"
        aria-selected={selected}
        className={`workflow-tile ${selected && !decorative ? "is-active" : ""}`}
        onMouseEnter={() => setActiveId(tile.id)}
        onFocus={() => setActiveId(tile.id)}
        onClick={() => setActiveId(tile.id)}
      >
        {content}
      </button>
    );
  };

  return (
    <section className="section automation-flow-section" aria-labelledby="automation-flow-title">
      <div className="workflow-matrix">
        <div className="automation-flow-copy">
          <p className="card-label">How it connects</p>
          <h2 className="section-title" id="automation-flow-title">
            A clear workflow, built around your team.
          </h2>
          <p className="section-lead">
            Pick a workflow to see how Swaniki connects the tools you already use.
            Practical setups for Indian businesses, without messy handoffs.
          </p>
          <div className="workflow-tiles">
            <div className="workflow-tiles-track">
              <div className="workflow-tile-group" role="listbox" aria-label="Workflow areas">
                {tiles.map((tile) => renderTile(tile))}
              </div>
              <div className="workflow-tile-group workflow-tile-group-clone" aria-hidden="true">
                {tiles.map((tile) => renderTile(tile, true))}
              </div>
            </div>
          </div>
        </div>

        <div className="workflow-inspector" aria-live="polite">
          <div className="workflow-inspector-inner">
            <div className="workflow-inspector-top">
              <span className="workflow-inspector-icon">
                <TileArt kind={active.art} />
              </span>
              <div>
                <p className="workflow-inspector-label">{active.label}</p>
                <h3 className="workflow-inspector-title">{active.title}</h3>
              </div>
            </div>
            <p className="workflow-inspector-summary">{active.summary}</p>
            <ul className="list workflow-inspector-list">
              {active.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="workflow-inspector-outcome">
              <span className="workflow-outcome-label">Outcome</span>
              <span>{active.outcome}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
