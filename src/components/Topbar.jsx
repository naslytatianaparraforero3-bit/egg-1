import React from "react";

const topTabs = [
  { id: "overview", label: "Overview" },
  { id: "deployments", label: "Deployments" },
  { id: "analytics", label: "Analytics" },
];

export default function Topbar({
  activeTab,
  onSelectTab,
  searchValue,
  onSearchChange,
  onLockdownClick,
}) {
  return (
    <header className="topbar">
      <div className="topbar-tabs" role="tablist" aria-label="Secciones superiores">
        {topTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => onSelectTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="topbar-actions">
        <label className="search-box">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search systems..."
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </label>

        <button type="button" className="btn-lockdown" onClick={onLockdownClick}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <span>Emergency Lockdown</span>
        </button>

        <button type="button" className="icon-btn" title="Notificaciones" aria-label="Notificaciones">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
        </button>

        <button type="button" className="icon-btn" title="Perfil de usuario" aria-label="Perfil de usuario">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
            <circle cx="12" cy="12" r="9.5" />
            <circle cx="12" cy="9.5" r="3" />
            <path d="M6.5 19.2a7 7 0 0 1 11 0" />
          </svg>
        </button>
      </div>
    </header>
  );
}