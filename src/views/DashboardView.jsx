import React from "react";
import ActivityPanel from "../components/ActivityPanel";

const kpiCards = [
  {
    id: "threats",
    label: "ACTIVE THREATS",
    value: "0",
    note: "No detected issues",
    delayClass: "anim-delay-1",
    iconType: "warning",
  },
  {
    id: "integrity",
    label: "NODE INTEGRITY",
    value: "99.9%",
    note: "Across 142 clusters",
    delayClass: "anim-delay-2",
    iconType: "server",
  },
  {
    id: "blocked",
    label: "BLOCKED ACCESS ATTEMPTS",
    value: "1,204",
    note: "Last 24 hours",
    delayClass: "anim-delay-3",
    iconType: "block",
  },
];

function KpiIcon({ type }) {
  switch (type) {
    case "warning":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <circle cx="12" cy="17" r="0.9" fill="currentColor" />
        </svg>
      );
    case "server":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <rect x="4" y="3" width="16" height="8" rx="1.5" />
          <rect x="4" y="13" width="16" height="8" rx="1.5" />
          <line x1="8" y1="7" x2="12" y2="7" />
          <line x1="8" y1="17" x2="12" y2="17" />
        </svg>
      );
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <circle cx="12" cy="12" r="9" />
          <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
        </svg>
      );
  }
}

export default function DashboardView({ activeTab, searchValue, onViewAllLogs }) {
  return (
    <div className="dashboard-container">
      <div className="overview-header anim-enter">
        <div>
          <h1>Global Overview</h1>
          <p>System status is nominal. All primary security nodes are active.</p>
        </div>

        <span className="badge-secure">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <polyline points="9 12 11 14 15 10" />
          </svg>
          <span>Secure</span>
        </span>
      </div>

      <section className="kpi-grid" aria-label="Indicadores principales">
        {kpiCards.map((card) => (
          <article key={card.id} className={`surface-card kpi-card anim-enter ${card.delayClass}`}>
            <div className="kpi-card-top">
              <span className="kpi-title">{card.label}</span>
              <span className="kpi-icon" aria-hidden="true">
                <KpiIcon type={card.iconType} />
              </span>
            </div>

            <div className="kpi-value-group">
              <strong className="kpi-number">{card.value}</strong>
              <span className="kpi-note">{card.note}</span>
            </div>
          </article>
        ))}
      </section>

      <section className="content-split" aria-label="Distribución y actividad">
        <div className="surface-card map-card anim-enter anim-delay-3">
          <div className="card-header-row">
            <h2>Geographic Node Distribution</h2>
            <button type="button" className="more-options-btn" title="Más opciones" aria-label="Más opciones">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="5" r="2" />
                <circle cx="12" cy="12" r="2" />
                <circle cx="12" cy="19" r="2" />
              </svg>
            </button>
          </div>

          <div className="map-placeholder">
            <div className="map-placeholder-icon" aria-hidden="true">
              <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
                <line x1="8" y1="2" x2="8" y2="18" />
                <line x1="16" y1="6" x2="16" y2="22" />
              </svg>
            </div>
            <p>Interactive Threat Map Visualization</p>
            {activeTab !== "overview" && (
              <span className="search-chip">Vista activa: {activeTab}</span>
            )}
            {searchValue.trim() !== "" && (
              <span className="search-chip">Filtro: "{searchValue}"</span>
            )}
          </div>
        </div>

        <ActivityPanel searchValue={searchValue} onViewAllLogs={onViewAllLogs} />
      </section>
    </div>
  );
}