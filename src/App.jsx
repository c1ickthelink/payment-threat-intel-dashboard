import { useState } from "react";
import Dashboard from "./components/Dashboard";
import ReportView from "./components/ReportView";
import TTPDetail from "./components/TTPDetail";
import { breachReports } from "./data/breachReports";

export default function App() {
  const [activeReport, setActiveReport] = useState(breachReports[0]);
  const [selectedTTP, setSelectedTTP] = useState(null);
  const [view, setView] = useState("dashboard");

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <div className="logo-lockup">
            <div className="logo-icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <rect x="1" y="1" width="26" height="26" rx="3" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M7 14h14M14 7v14M7 9l7-2 7 2M7 19l7 2 7-2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <div className="logo-name">PAYMENT THREAT INTEL</div>
              <div className="logo-sub">MITRE ATT&CK® · Financial Fraud Edition</div>
            </div>
          </div>
        </div>
        <nav className="header-nav">
          <button className={`nav-btn ${view === "dashboard" ? "active" : ""}`} onClick={() => setView("dashboard")}>
            Navigator
          </button>
          <button className={`nav-btn ${view === "report" ? "active" : ""}`} onClick={() => setView("report")}>
            Analyst Report
          </button>
        </nav>
      </header>

      <div className="incident-bar">
        <span className="incident-label">INCIDENT</span>
        {breachReports.map((r) => (
          <button
            key={r.id}
            className={`incident-tab ${activeReport.id === r.id ? "active" : ""}`}
            onClick={() => { setActiveReport(r); setSelectedTTP(null); }}
          >
            <div className="incident-tab-top">
              <span className="incident-actor">{r.threatActor}</span>
              <span className={`incident-nation ${r.nation === "Internal Threat" ? "internal" : r.nation.includes("Criminal") ? "criminal" : "nation-state"}`}>
                {r.nation === "Internal Threat" ? "INSIDER" : r.nation.includes("Criminal") ? "CRIMINAL" : "NATION-STATE"}
              </span>
            </div>
            <span className="incident-name">{r.name}</span>
          </button>
        ))}
      </div>

      <main className="app-main">
        {view === "dashboard"
          ? <Dashboard report={activeReport} selectedTTP={selectedTTP} onSelectTTP={setSelectedTTP} />
          : <ReportView report={activeReport} onSelectTTP={(t) => { setSelectedTTP(t); setView("dashboard"); }} />
        }
      </main>

      {selectedTTP && <TTPDetail ttp={selectedTTP} onClose={() => setSelectedTTP(null)} />}
    </div>
  );
}
