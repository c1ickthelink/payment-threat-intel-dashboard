import { useState } from "react";
import { TACTICS } from "../data/breachReports";

const SEV = { critical: 0, high: 1, medium: 2, low: 3 };
const SEV_COLOR = { critical: "#e8354a", high: "#f0832a", medium: "#e8c840", low: "#4db8c8" };

const RAIL_COLOR = {
  Wire: "#e8354a", SWIFT: "#c43060", ACH: "#f0832a",
  RTP: "#8b5cf6", Check: "#6b7280", Internal: "#4db8c8",
};

export default function Dashboard({ report, selectedTTP, onSelectTTP }) {
  const [hoveredTactic, setHoveredTactic] = useState(null);

  const byTactic = {};
  TACTICS.forEach(t => { byTactic[t.id] = []; });
  report.ttps.forEach(t => { if (byTactic[t.tactic]) byTactic[t.tactic].push(t); });

  const criticalCount = report.ttps.filter(t => t.severity === "critical").length;
  const tacticsCovered = TACTICS.filter(t => byTactic[t.id].length > 0).length;

  // Aggregate all payment rails mentioned
  const allRails = [...new Set(report.ttps.flatMap(t => t.paymentRails))];
  // Aggregate all compliance frameworks
  const allCompliance = [...new Set(report.ttps.flatMap(t => t.compliance))];

  return (
    <div className="dashboard">

      {/* Top stat strip */}
      <div className="stat-strip">
        <div className="stat-item">
          <span className="stat-num">{report.ttps.length}</span>
          <span className="stat-lbl">TTPs Mapped</span>
        </div>
        <div className="stat-divider" />
        <div className="stat-item critical">
          <span className="stat-num">{criticalCount}</span>
          <span className="stat-lbl">Critical Severity</span>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <span className="stat-num">{tacticsCovered}</span>
          <span className="stat-lbl">Tactics Observed</span>
        </div>
        <div className="stat-divider" />
        <div className="stat-item loss">
          <span className="stat-num loss-num">{report.totalLoss}</span>
          <span className="stat-lbl">Estimated Loss</span>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <div className="rail-chips">
            {allRails.map(r => (
              <span key={r} className="rail-chip" style={{ background: RAIL_COLOR[r] + "22", color: RAIL_COLOR[r], borderColor: RAIL_COLOR[r] + "55" }}>{r}</span>
            ))}
          </div>
          <span className="stat-lbl">Payment Rails at Risk</span>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <div className="compliance-chips">
            {allCompliance.map(c => (
              <span key={c} className="compliance-chip">{c}</span>
            ))}
          </div>
          <span className="stat-lbl">Compliance Impact</span>
        </div>
      </div>

      {/* ATT&CK Matrix */}
      <div className="matrix-card">
        <div className="card-header">
          <span className="card-title">MITRE ATT&CK® NAVIGATOR</span>
          <span className="card-hint">Select any technique for full intelligence</span>
        </div>
        <div className="attack-matrix">
          {TACTICS.map(tactic => {
            const ttps = byTactic[tactic.id];
            const active = ttps.length > 0;
            const hovered = hoveredTactic === tactic.id;
            return (
              <div
                key={tactic.id}
                className={`tactic-col ${active ? "has-ttps" : "empty"} ${hovered ? "hovered" : ""}`}
                onMouseEnter={() => setHoveredTactic(tactic.id)}
                onMouseLeave={() => setHoveredTactic(null)}
              >
                <div className="tactic-head">
                  <span className="tactic-id-badge">{tactic.id}</span>
                  <span className="tactic-nm">{tactic.name}</span>
                  {active && <span className="tactic-count-badge">{ttps.length}</span>}
                </div>
                <div className="tactic-body">
                  {active ? (
                    [...ttps].sort((a, b) => SEV[a.severity] - SEV[b.severity]).map(ttp => (
                      <button
                        key={ttp.id}
                        className={`ttp-cell sev-${ttp.severity} ${selectedTTP?.id === ttp.id ? "selected" : ""}`}
                        style={{ "--sc": SEV_COLOR[ttp.severity] }}
                        onClick={() => onSelectTTP(ttp)}
                      >
                        <span className="ttp-cell-id">{ttp.id}</span>
                        <span className="ttp-cell-name">{ttp.name}</span>
                        <div className="ttp-cell-rails">
                          {ttp.paymentRails.slice(0, 3).map(r => (
                            <span key={r} className="ttp-rail-dot" style={{ background: RAIL_COLOR[r] }} title={r} />
                          ))}
                        </div>
                        <span className="ttp-cell-sev">{ttp.severity.toUpperCase()}</span>
                      </button>
                    ))
                  ) : (
                    <div className="tactic-empty-cell">No techniques observed</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom panels */}
      <div className="bottom-grid">

        {/* Severity dist */}
        <div className="b-card">
          <div className="b-card-title">SEVERITY DISTRIBUTION</div>
          {["critical","high","medium","low"].map(s => {
            const count = report.ttps.filter(t => t.severity === s).length;
            return (
              <div key={s} className="sev-row">
                <span className="sev-row-label">{s.toUpperCase()}</span>
                <div className="sev-bar-track">
                  <div className="sev-bar-fill" style={{ width: `${(count / report.ttps.length) * 100}%`, background: SEV_COLOR[s] }} />
                </div>
                <span className="sev-row-count" style={{ color: SEV_COLOR[s] }}>{count}</span>
              </div>
            );
          })}
        </div>

        {/* Rail exposure */}
        <div className="b-card">
          <div className="b-card-title">PAYMENT RAIL EXPOSURE</div>
          <div className="rail-exposure-grid">
            {allRails.map(rail => {
              const count = report.ttps.filter(t => t.paymentRails.includes(rail)).length;
              return (
                <div key={rail} className="rail-exp-item" style={{ "--rc": RAIL_COLOR[rail] }}>
                  <div className="rail-exp-bar">
                    <div className="rail-exp-fill" style={{ height: `${(count / report.ttps.length) * 100}%` }} />
                  </div>
                  <span className="rail-exp-name">{rail}</span>
                  <span className="rail-exp-count">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Kill chain */}
        <div className="b-card kill-chain-card">
          <div className="b-card-title">KILL CHAIN COVERAGE</div>
          <div className="kill-chain">
            {TACTICS.map((t, i) => {
              const ttps = byTactic[t.id];
              const covered = ttps.length > 0;
              const topSev = covered
                ? [...ttps].sort((a, b) => SEV[a.severity] - SEV[b.severity])[0].severity
                : null;
              return (
                <div key={t.id} className="kc-step">
                  <div className={`kc-node ${covered ? "covered" : ""}`}
                    style={covered ? { background: SEV_COLOR[topSev], boxShadow: `0 0 12px ${SEV_COLOR[topSev]}66` } : {}}>
                    {covered ? ttps.length : ""}
                  </div>
                  {i < TACTICS.length - 1 && <div className={`kc-line ${covered ? "lit" : ""}`} />}
                  <span className="kc-label">{t.short}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Compliance impact */}
        <div className="b-card">
          <div className="b-card-title">REGULATORY EXPOSURE</div>
          <div className="compliance-list">
            {allCompliance.map(c => {
              const ttpCount = report.ttps.filter(t => t.compliance.includes(c)).length;
              return (
                <div key={c} className="compliance-row">
                  <span className="compliance-name">{c}</span>
                  <div className="compliance-track">
                    <div className="compliance-fill" style={{ width: `${(ttpCount / report.ttps.length) * 100}%` }} />
                  </div>
                  <span className="compliance-count">{ttpCount} TTPs</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
