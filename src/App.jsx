import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import DashboardView from "./views/DashboardView";

export default function App() {
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [activeTab, setActiveTab] = useState("overview");
  const [searchValue, setSearchValue] = useState("");

  const handleViewAllLogs = () => {
    setActiveMenu("logs");
  };

  const handleLockdownClick = () => {
    setActiveMenu("alerts");
  };

  const handleUpgradeClick = () => {
    setActiveMenu("status");
  };

  return (
    <div className="app-shell">
      <Sidebar
        activeMenu={activeMenu}
        onSelectMenu={setActiveMenu}
        onUpgradeClick={handleUpgradeClick}
      />

      <div className="main-column">
        <Topbar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          searchValue={searchValue}
          onSearchChange={setSearchValue}
          onLockdownClick={handleLockdownClick}
        />

        <main className="dashboard-main">
          <DashboardView
            activeTab={activeTab}
            searchValue={searchValue}
            onViewAllLogs={handleViewAllLogs}
          />
        </main>
      </div>
    </div>
  );
}