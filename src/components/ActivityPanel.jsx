import React from "react";

const activities = [
  {
    id: 1,
    tone: "green",
    boldPrefix: "Admin User",
    text: "logged in from trusted IP.",
    time: "2 MINS AGO",
  },
  {
    id: 2,
    tone: "gray",
    boldPrefix: "",
    text: "Automated routine backup completed successfully.",
    time: "1 HOUR AGO",
  },
  {
    id: 3,
    tone: "orange",
    boldPrefix: "",
    text: "Minor anomaly detected on Node Alpha-7. Automatically mitigated.",
    time: "3 HOURS AGO",
  },
  {
    id: 4,
    tone: "navy",
    boldPrefix: "",
    text: "System patch v2.4.1 deployed across all nodes.",
    time: "YESTERDAY",
  },
];

function ActivityBadgeIcon({ tone }) {
  switch (tone) {
    case "green":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
          <polyline points="10 17 15 12 10 7" />
          <line x1="15" y1="12" x2="3" y2="12" />
        </svg>
      );
    case "gray":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <polyline points="23 4 23 10 17 10" />
          <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
        </svg>
      );
    case "orange":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
          <line x1="12" y1="7" x2="12" y2="13" />
          <circle cx="12" cy="17" r="1.1" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      );
  }
}

export default function ActivityPanel({ searchValue, onViewAllLogs }) {
  const normalizedQuery = searchValue.trim().toLowerCase();
  const filteredActivities = normalizedQuery
    ? activities.filter((item) =>
        `${item.boldPrefix} ${item.text} ${item.time}`.toLowerCase().includes(normalizedQuery)
      )
    : activities;

  return (
    <aside className="surface-card activity-card anim-enter anim-delay-4" aria-label="Recent Activity">
      <h2>Recent Activity</h2>

      <ul className="activity-list">
        {filteredActivities.length > 0 ? (
          filteredActivities.map((item) => (
            <li key={item.id} className="activity-item">
              <span className={`activity-badge ${item.tone}`} aria-hidden="true">
                <ActivityBadgeIcon tone={item.tone} />
              </span>
              <div className="activity-copy">
                <p className="activity-text">
                  {item.boldPrefix && <strong>{item.boldPrefix} </strong>}
                  {item.text}
                </p>
                <span className="activity-time">{item.time}</span>
              </div>
            </li>
          ))
        ) : (
          <li className="activity-item">
            <p className="activity-text">No recent events match "{searchValue}".</p>
          </li>
        )}
      </ul>

      <button type="button" className="view-all-btn" onClick={onViewAllLogs}>
        VIEW ALL LOGS
      </button>
    </aside>
  );
}