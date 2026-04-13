import { TACTICS } from "../data/breachReports";

const SEV_COLOR = { critical: "#e8354a", high: "#f0832a", medium: "#e8c840", low: "#4db8c8" };
const SEV_ORDER = { critical: 0, high: 1, medium: 2, low: 3 };
const TACTIC_NAME = Object.fromEntries(TACTICS.map(t => [t.id, t.name]));
const RAIL_COLOR = {
  Wire: "#e8354a", SWIFT: "#c43060", ACH: "#f0832a",
  RTP: "#8b5cf6", Check: "#6b7280", Internal: "#4db8c8",
};

export default function ReportView({ report, onSelectTTP }) {
  const sorted = [...report.ttps].sort((a, b) => SEV_ORDER[a.severity] - SEV_ORDER[b.severity]);

  return (
    <div className="report-view">

      {/* Report hero */}
      <div className="report-hero">
        <div className="report-hero-inner">
          <div className="report-classification">THREAT INTELLIGENCE REPORT · PAYMENT FRAUD ANALYSIS</div>
          <h1 className="report-title">{report.name}</h1>
          <div className="report-meta-row">
            <div className="report-meta-item">
              <span className="meta-key">THREAT ACTOR</span>
              <span className="meta-val">{report.threatActor}</span>
            </div>
            <div className="report-meta-item">
              <span className="meta-key">ORIGIN</span>
              <span className={`meta-val nation-tag ${report.nation === "Internal Threat" ? "internal" : report.nation.includes("Criminal") ? "criminal" : "nation-state"}`}>
                {report.nation}
              </span>
            </div>
            <div className="report-meta-item">
              <span className="meta-key">YEAR</span>
              <span className="meta-val">{report.year}</span>
            </div>
            <div className="report-meta-item">
              <span className="meta-key">SECTOR</span>
              <span className="meta-val">{report.sector}</span>
            </div>
            <div className="report-meta-item">
              <span className="meta-key">FINANCIAL LOSS</span>
              <span className="meta-val loss-highlight">{report.totalLoss}</span>
            </div>
          </div>
          <p className="report-summary">{report.summary}</p>
          <div className="report-source">Source: {report.source}</div>
        </div>
      </div>

      {/* TTP list */}
      <div className="report-ttp-section">
        <div className="report-ttp-header">
          TECHNIQUE ANALYSIS — {report.ttps.length} TTPs IDENTIFIED
        </div>

        {sorted.map((ttp, i) => (
          <div key={ttp.id} className="report-row" style={{ "--sc": SEV_COLOR[ttp.severity] }}>
            <div className="report-row-accent" />
            <div className="report-row-num">{String(i + 1).padStart(2, "0")}</div>

            <div className="report-row-left">
              <div className="report-row-header">
                <span className="report-tech-id">{ttp.id}</span>
                <span className="report-sev" style={{ color: SEV_COLOR[ttp.severity] }}>{ttp.severity.toUpperCase()}</span>
                <span className="report-tactic-tag">{TACTIC_NAME[ttp.tactic]}</span>
              </div>
              <div className="report-tech-name">{ttp.name}</div>
              <p className="report-desc">{ttp.description}</p>
              <div className="report-row-rails">
                {ttp.paymentRails.map(r => (
                  <span key={r} className="report-rail-chip" style={{ background: RAIL_COLOR[r] + "20", color: RAIL_COLOR[r], borderColor: RAIL_COLOR[r] + "50" }}>{r}</span>
                ))}
                {ttp.compliance.map(c => (
                  <span key={c} className="report-compliance-chip">{c}</span>
                ))}
              </div>
            </div>

            <div className="report-row-right">
              <div className="report-impact-pill">
                <span className="impact-pill-label">FINANCIAL IMPACT</span>
                <span className="impact-pill-val">{ttp.financialImpact}</span>
              </div>

              <div className="report-field">
                <div className="report-field-label">BEHAVIORAL INDICATORS</div>
                <p className="report-field-mono">{ttp.behavioralIndicators}</p>
              </div>

              <div className="report-field">
                <div className="report-field-label">EVIDENCE</div>
                <p className="report-field-mono evidence">{ttp.evidence}</p>
              </div>

              <div className="report-field">
                <div className="report-field-label">DETECTION</div>
                <p className="report-field-text">{ttp.detection}</p>
              </div>

              <button className="report-nav-btn" onClick={() => onSelectTTP(ttp)}>
                View in Navigator →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
