const SEV_COLOR = { critical: "#e8354a", high: "#f0832a", medium: "#e8c840", low: "#4db8c8" };
const RAIL_COLOR = {
  Wire: "#e8354a", SWIFT: "#c43060", ACH: "#f0832a",
  RTP: "#8b5cf6", Check: "#6b7280", Internal: "#4db8c8",
};
const TACTIC_NAME = {
  TA0001: "Initial Access", TA0002: "Execution", TA0003: "Persistence",
  TA0004: "Privilege Escalation", TA0005: "Defense Evasion", TA0006: "Credential Access",
  TA0007: "Discovery", TA0008: "Lateral Movement", TA0009: "Collection",
  TA0010: "Exfiltration", TA0011: "Command & Control", TA0040: "Impact",
};

export default function TTPDetail({ ttp, onClose }) {
  const sc = SEV_COLOR[ttp.severity];
  return (
    <div className="overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="detail-panel" style={{ "--sc": sc }}>

        <div className="detail-topbar">
          <div className="detail-id-row">
            <span className="detail-tech-id">{ttp.id}</span>
            <span className="detail-sev-badge" style={{ color: sc, borderColor: sc }}>{ttp.severity.toUpperCase()}</span>
            <span className="detail-tactic-tag">{ttp.tactic} · {TACTIC_NAME[ttp.tactic]}</span>
          </div>
          <button className="detail-close" onClick={onClose}>✕</button>
        </div>

        <h2 className="detail-name">{ttp.name}</h2>
        <div className="detail-accent-bar" />

        {/* Payment rails */}
        <div className="detail-section">
          <div className="detail-section-label">PAYMENT RAILS AT RISK</div>
          <div className="detail-rail-chips">
            {ttp.paymentRails.map(r => (
              <span key={r} className="detail-rail-chip" style={{ background: RAIL_COLOR[r] + "25", color: RAIL_COLOR[r], borderColor: RAIL_COLOR[r] + "60" }}>{r}</span>
            ))}
          </div>
        </div>

        {/* Financial impact */}
        <div className="detail-impact-box">
          <div className="impact-label">💸 FINANCIAL IMPACT</div>
          <div className="impact-value">{ttp.financialImpact}</div>
        </div>

        <div className="detail-section">
          <div className="detail-section-label">▸ DESCRIPTION</div>
          <p className="detail-text">{ttp.description}</p>
        </div>

        <div className="detail-section">
          <div className="detail-section-label">▸ BEHAVIORAL INDICATORS</div>
          <div className="detail-behavioral-box">
            <p className="detail-mono-text">{ttp.behavioralIndicators}</p>
          </div>
        </div>

        <div className="detail-section">
          <div className="detail-section-label">▸ EVIDENCE OBSERVED</div>
          <div className="detail-evidence-box">
            <p className="detail-mono-text">{ttp.evidence}</p>
          </div>
        </div>

        <div className="detail-section">
          <div className="detail-section-label">▸ DETECTION GUIDANCE</div>
          <p className="detail-text">{ttp.detection}</p>
        </div>

        {/* Compliance */}
        <div className="detail-section">
          <div className="detail-section-label">REGULATORY FRAMEWORKS</div>
          <div className="detail-compliance-chips">
            {ttp.compliance.map(c => (
              <span key={c} className="detail-compliance-chip">{c}</span>
            ))}
          </div>
        </div>

        <div className="detail-footer">
          <a
            href={`https://attack.mitre.org/techniques/${ttp.id.replace(".", "/")}`}
            target="_blank"
            rel="noreferrer"
            className="detail-mitre-link"
          >
            View on MITRE ATT&CK ↗
          </a>
        </div>
      </div>
    </div>
  );
}
