export const TACTICS = [
  { id: "TA0001", name: "Initial Access", short: "INIT" },
  { id: "TA0002", name: "Execution", short: "EXEC" },
  { id: "TA0003", name: "Persistence", short: "PERS" },
  { id: "TA0004", name: "Privilege Escalation", short: "PRIV" },
  { id: "TA0005", name: "Defense Evasion", short: "EVAD" },
  { id: "TA0006", name: "Credential Access", short: "CRED" },
  { id: "TA0007", name: "Discovery", short: "DISC" },
  { id: "TA0008", name: "Lateral Movement", short: "LATM" },
  { id: "TA0009", name: "Collection", short: "COLL" },
  { id: "TA0010", name: "Exfiltration", short: "EXFL" },
  { id: "TA0011", name: "Command & Control", short: "C2" },
  { id: "TA0040", name: "Impact", short: "IMPT" },
];

export const PAYMENT_RAILS = ["ACH", "Wire", "SWIFT", "RTP", "Check", "Internal"];
export const COMPLIANCE_FRAMEWORKS = ["GLBA", "PCI-DSS", "Nacha 2026", "BSA/AML", "HIPAA", "SOX"];

export const breachReports = [
  {
    id: "bec-wire-fraud",
    name: "BEC Wire Fraud Campaign",
    threatActor: "Scattered Spider / UNC3944",
    nation: "Criminal (International)",
    year: 2024,
    sector: "Financial Institutions / Corporate Banking",
    source: "FBI IC3 2024 Report / CISA Alert AA23-208A",
    totalLoss: "$2.8B industry-wide (2024)",
    summary:
      "A sophisticated Business Email Compromise campaign targeting corporate treasury and accounts payable departments. Attackers used social engineering, SIM swapping, and help desk impersonation to compromise email accounts and redirect high-value wire transfers. FBI IC3 ranked BEC as the #2 cybercrime by financial loss in 2024, jumping from 7th place the prior year. Financial institutions processing wire transfers on behalf of corporate clients were primary targets.",
    ttps: [
      {
        id: "T1566.002",
        name: "Spear Phishing via Service",
        tactic: "TA0001",
        severity: "critical",
        paymentRails: ["Wire", "ACH"],
        financialImpact: "$50K–$5M per incident",
        compliance: ["GLBA", "Nacha 2026"],
        description:
          "Attackers sent highly targeted phishing messages via Microsoft 365 and Google Workspace impersonating CFOs, controllers, or bank representatives. Emails requested urgent wire transfers to new vendor accounts, often timed around month-end close or M&A activity.",
        behavioralIndicators:
          "Unusual login from new device/geography immediately followed by email rule creation. Out-of-pattern wire request volume from finance user accounts. Emails containing payment instruction changes referencing urgency or executive pressure.",
        evidence:
          "Email headers showed legitimate sending infrastructure with lookalike domains (e.g., acme-corp.com vs acme.corp.com). OAuth app consent granted to attacker-controlled apps allowing persistent mailbox access post-password reset.",
        detection:
          "Deploy DMARC/DKIM/SPF enforcement. Alert on email rules forwarding to external addresses. Flag wire requests initiated within 24 hours of password reset or MFA change. Behavioral baseline on finance user email patterns.",
        references: ["https://www.ic3.gov/Media/PDF/AnnualReport/2024_IC3Report.pdf"],
      },
      {
        id: "T1621",
        name: "Multi-Factor Authentication Request Generation",
        tactic: "TA0006",
        severity: "critical",
        paymentRails: ["Wire", "ACH", "SWIFT"],
        financialImpact: "Enables full account takeover",
        compliance: ["GLBA", "PCI-DSS"],
        description:
          "Attackers bombarded victims with MFA push notifications (MFA fatigue/push bombing) or called help desks impersonating employees to reset MFA. Once MFA was bypassed, full access to banking portals and payment initiation systems was achieved.",
        behavioralIndicators:
          "Burst of failed MFA attempts from new IP within short window. Help desk ticket for MFA reset followed immediately by login from unfamiliar geography. Login at unusual hours for user's established behavioral pattern.",
        evidence:
          "Azure AD sign-in logs showed 47 MFA push requests in 8 minutes before victim approved. Subsequent session originated from residential proxy in Eastern Europe vs. corporate HQ IP range.",
        detection:
          "Alert on MFA push floods (>5 requests/minute). Require number matching or phishing-resistant FIDO2 keys for payment portal access. Flag help desk MFA resets followed by immediate login from new device.",
        references: [],
      },
      {
        id: "T1036.005",
        name: "Match Legitimate Name or Location",
        tactic: "TA0005",
        severity: "high",
        paymentRails: ["Wire", "ACH"],
        financialImpact: "$200K–$2M per diverted payment",
        compliance: ["BSA/AML", "GLBA"],
        description:
          "Fraudulent payment instructions used beneficiary names and account details that closely resembled legitimate vendors. Attackers researched payment relationships via compromised email and crafted instructions that passed manual review.",
        behavioralIndicators:
          "New beneficiary account added to existing vendor record. Payment to familiar vendor name but new routing/account number. Account number change request arriving via email rather than through authenticated portal.",
        evidence:
          "Fraudulent ACH entries used vendor names matching approved payee lists but routed to mule accounts at neobanks. Changes submitted <48 hours before scheduled payment run.",
        detection:
          "Require out-of-band verification for any beneficiary bank detail changes. Compare new account numbers against consortium fraud databases. Flag same-day additions followed by immediate payment initiation.",
        references: [],
      },
      {
        id: "T1078.004",
        name: "Cloud Accounts",
        tactic: "TA0001",
        severity: "high",
        paymentRails: ["Wire", "ACH", "RTP"],
        financialImpact: "Full payment portal access",
        compliance: ["GLBA", "PCI-DSS", "SOX"],
        description:
          "Compromised Microsoft 365 or Google Workspace credentials gave attackers persistent access to email, internal file shares, and SSO-connected payment portals without triggering additional authentication challenges.",
        behavioralIndicators:
          "New OAuth application granted broad mailbox permissions. Login from Tor exit node or known residential proxy. Access to payment portal from IP not seen in 90-day user baseline.",
        evidence:
          "Attacker maintained access for 23 days via OAuth token before detection. During this period, 14 payment runs were monitored to understand approval workflows and dual-control bypass opportunities.",
        detection:
          "Audit OAuth app consents weekly. Implement Conditional Access policies blocking payment portal access from non-managed devices. Alert on payment system access from IPs flagged in threat intel feeds.",
        references: [],
      },
      {
        id: "T1657",
        name: "Financial Theft",
        tactic: "TA0040",
        severity: "critical",
        paymentRails: ["Wire", "ACH", "SWIFT", "RTP"],
        financialImpact: "$137,000 average per BEC incident",
        compliance: ["BSA/AML", "GLBA", "Nacha 2026"],
        description:
          "Final stage of BEC: fraudulent payment instructions executed, funds transferred to attacker-controlled mule accounts and rapidly layered through cryptocurrency or international wires to frustrate recovery.",
        behavioralIndicators:
          "Wire or ACH to new beneficiary immediately following email rule change. Payment amount just under dual-control approval threshold. Transaction initiated outside normal business hours for user's behavioral pattern.",
        evidence:
          "Funds moved through 3–4 domestic mule accounts within hours, converted to USDT via crypto exchange. Average recovery window: 72 hours before funds became unrecoverable.",
        detection:
          "Real-time transaction scoring against behavioral baseline. Velocity rules on new beneficiary payments. Out-of-band confirmation for first payment to any new account. Cross-channel correlation between email events and payment initiation.",
        references: [],
      },
    ],
  },
  {
    id: "insider-threat-payroll",
    name: "Insider Payroll & AP Fraud",
    threatActor: "Malicious Insider (Finance Staff)",
    nation: "Internal Threat",
    year: 2023,
    sector: "Corporate / Enterprise Banking Clients",
    source: "PwC Global Economic Crime Survey 2024 / Ponemon Insider Threat Report",
    totalLoss: "$4.7M average per insider incident >90 days",
    summary:
      "A pattern of insider-driven payment fraud across corporate banking clients, where finance employees with ACH and payroll system access manipulated beneficiary records, created ghost employees, or altered payment files to divert funds. Insiders account for more than 50% of all corporate fraud cases. The median time to detection exceeded 18 months, compounding losses significantly. Behavioral drift — subtle changes to established work patterns — was the primary early indicator.",
    ttps: [
      {
        id: "T1078.002",
        name: "Domain Accounts — Privilege Abuse",
        tactic: "TA0004",
        severity: "critical",
        paymentRails: ["ACH", "Wire", "Check", "Internal"],
        financialImpact: "$2M+ over 18-month average dwell time",
        compliance: ["SOX", "GLBA", "BSA/AML"],
        description:
          "Insiders with legitimate elevated access to payroll, ERP, or payment systems abused their privileges to create ghost employees, alter beneficiary records, or approve their own payment transactions by bypassing dual-control requirements.",
        behavioralIndicators:
          "Accessing payment records outside normal working hours. Approving transactions the same user initiated (dual-control bypass). Accessing other employees' payroll records without business justification. Running batch payment jobs from personal workstation vs. shared system.",
        evidence:
          "Session replay audit showed controller accessing payroll system at 11:45 PM on weekdays over 6-month period. Ghost employee accounts shared address and bank details with real employee's spouse.",
        detection:
          "Enforce strict separation of duties — initiation and approval by different users. Alert on self-approval of transactions. Session replay and behavioral profiling for all users with payment write access. Monthly reconciliation of payroll headcount vs. HR records.",
        references: [],
      },
      {
        id: "T1565.001",
        name: "Stored Data Manipulation",
        tactic: "TA0040",
        severity: "critical",
        paymentRails: ["ACH", "Check", "Internal"],
        financialImpact: "$50K–$500K per manipulation event",
        compliance: ["SOX", "Nacha 2026", "GLBA"],
        description:
          "Insiders with database or file-level access to payment files modified ACH NACHA files, check print queues, or ERP vendor master records to alter account numbers before payment processing, diverting funds to personal or mule accounts.",
        behavioralIndicators:
          "Direct database queries against payment tables from non-DBA user. File modification timestamps on ACH output files between generation and transmission. Vendor master changes without corresponding procurement approval workflow.",
        evidence:
          "Hash comparison of ACH file at generation vs. transmission revealed 3 modified account numbers in a $1.2M payroll batch. Modification occurred during a 4-minute window when the batch job was paused for 'validation.'",
        detection:
          "Implement file integrity monitoring on all payment output files. Hash ACH files at generation; verify hash pre-transmission. Alert on any direct database access to payment tables outside application context.",
        references: [],
      },
      {
        id: "T1119",
        name: "Automated Collection — Payment Record Exfiltration",
        tactic: "TA0009",
        severity: "high",
        paymentRails: ["ACH", "Wire", "Check"],
        financialImpact: "Enables targeted follow-on fraud",
        compliance: ["GLBA", "PCI-DSS", "SOX"],
        description:
          "Insiders exported vendor master data, employee banking details, or customer payment records to personal storage or external email. Data was used for direct fraud or sold to external criminal actors for BEC targeting.",
        behavioralIndicators:
          "Large data exports from ERP or HR system by individual user. Emailing spreadsheets containing bank account data to personal email address. USB device usage by finance users on payment workstations.",
        evidence:
          "DLP alert triggered on email containing 2,400-row spreadsheet with vendor ACH details sent to Gmail. Employee had submitted resignation 2 days prior.",
        detection:
          "DLP controls on payment and HR data — block external email of files containing routing/account numbers. Disable USB on finance workstations. Alert on bulk data exports >500 records by non-IT users. Heightened monitoring for employees under notice.",
        references: [],
      },
      {
        id: "T1070.006",
        name: "Timestomping — Audit Log Tampering",
        tactic: "TA0005",
        severity: "high",
        paymentRails: ["Internal"],
        financialImpact: "Extends dwell time, complicates forensics",
        compliance: ["SOX", "GLBA", "BSA/AML"],
        description:
          "Sophisticated insiders deleted or modified audit logs in payment systems or ERP platforms to cover evidence of unauthorized transactions, beneficiary changes, or access to sensitive records.",
        behavioralIndicators:
          "Gap in audit log continuity for specific user or time period. Log entries for payment approvals missing but payment records present. Admin-level log access by non-IT finance user.",
        evidence:
          "Forensic review revealed 14-day gap in ERP audit trail coinciding with a $340K vendor payment to a fraudulent account. System administrator account (shared) used to clear logs.",
        detection:
          "Forward all audit logs to immutable SIEM in real time — no local-only logging for payment systems. Alert on audit log access or modification. Prohibit shared administrator accounts on payment platforms.",
        references: [],
      },
    ],
  },
  {
    id: "swift-nation-state",
    name: "SWIFT Financial Messaging Attack",
    threatActor: "Lazarus Group (APT38)",
    nation: "North Korea",
    year: 2022,
    sector: "Banking / SWIFT Network Participants",
    source: "BAE Systems / SWIFT ISAC / US Treasury OFAC",
    totalLoss: "$1.3B+ attributed to APT38 SWIFT operations",
    summary:
      "APT38, a North Korean state-sponsored group, conducted a multi-year campaign targeting SWIFT member financial institutions to execute fraudulent cross-border wire transfers. The group demonstrated deep knowledge of SWIFT messaging formats, interbank reconciliation windows, and correspondent banking relationships. Attacks exploited the gap between transaction initiation and settlement confirmation to maximize the fraud window before detection and recall.",
    ttps: [
      {
        id: "T1195.002",
        name: "Compromise Software Supply Chain",
        tactic: "TA0001",
        severity: "critical",
        paymentRails: ["SWIFT", "Wire"],
        financialImpact: "$81M (Bangladesh Bank) / $1.3B total campaign",
        compliance: ["SWIFT CSCF", "BSA/AML", "GLBA"],
        description:
          "APT38 compromised SWIFT Alliance Access software and custom payment middleware at targeted banks, allowing manipulation of outgoing SWIFT MT103/MT202 messages before transmission to the SWIFT network.",
        behavioralIndicators:
          "Unexpected processes accessing SWIFT Alliance software files. SWIFT message files modified after generation. Alliance Access database queries from non-standard service accounts.",
        evidence:
          "Malware (EVTDIAG, MSOUTC, FIMLIS) found on SWIFT workstations designed to delete SWIFT local database records of fraudulent transfers and suppress incoming MT910 confirmation messages.",
        detection:
          "Implement SWIFT Customer Security Programme (CSP) mandatory controls. File integrity monitoring on all SWIFT software directories. Reconcile SWIFT local database against network confirmations in real time.",
        references: ["https://www.swift.com/myswift/customer-security-programme-csp"],
      },
      {
        id: "T1485",
        name: "Data Destruction — Evidence Suppression",
        tactic: "TA0040",
        severity: "critical",
        paymentRails: ["SWIFT"],
        financialImpact: "Extends fraud window; delays recall",
        compliance: ["SWIFT CSCF", "BSA/AML"],
        description:
          "After initiating fraudulent SWIFT transfers, APT38 destroyed or corrupted local evidence including SWIFT printer logs, PDF confirmations, and database records to prevent bank staff from detecting the fraud before the settlement window closed.",
        behavioralIndicators:
          "SWIFT local printer/log file deletion after business hours. Suppressed incoming MT910/MT940 account statement messages. Database table truncation on SWIFT-connected systems.",
        evidence:
          "Bangladesh Bank attack: incoming MT910 confirmations suppressed for 5 hours, allowing fraudulent MT103s to settle before morning reconciliation. Printer taken offline remotely to suppress paper trail.",
        detection:
          "Real-time SWIFT message reconciliation — alert on any gap between outgoing MT103 count and incoming MT910 confirmations. Immutable off-system logging of all SWIFT traffic. Out-of-band notification to senior staff for any large-value outgoing transfers.",
        references: [],
      },
      {
        id: "T1078",
        name: "Valid Accounts — SWIFT Operator Credentials",
        tactic: "TA0001",
        severity: "critical",
        paymentRails: ["SWIFT", "Wire"],
        financialImpact: "Full SWIFT transmission capability",
        compliance: ["SWIFT CSCF", "GLBA", "BSA/AML"],
        description:
          "APT38 obtained valid SWIFT operator credentials through keylogging and credential harvesting from compromised workstations, allowing them to authenticate to SWIFT Alliance Access and initiate fraudulent messages as legitimate operators.",
        behavioralIndicators:
          "SWIFT operator login outside business hours or from unusual workstation. Multiple large-value MT103 messages initiated in a short window. SWIFT session initiated by operator with no pending transaction queue.",
        evidence:
          "Operator credentials captured via custom keylogger deployed 6 weeks prior to fraudulent transfer initiation. Attackers monitored real operator sessions to understand approval workflows before executing fraud.",
        detection:
          "Enforce hardware token MFA for all SWIFT operator accounts. Behavioral baseline on SWIFT operator activity — alert on after-hours access. Velocity limits on MT103 value per session.",
        references: [],
      },
      {
        id: "T1071.001",
        name: "Web Protocols — C2 over HTTPS",
        tactic: "TA0011",
        severity: "high",
        paymentRails: ["Internal"],
        financialImpact: "Enables sustained access for precise timing",
        compliance: ["GLBA", "PCI-DSS"],
        description:
          "APT38 maintained long-term C2 access to compromised SWIFT workstations via HTTPS beaconing to attacker-controlled infrastructure, enabling them to time the attack to maximize settlement before detection.",
        behavioralIndicators:
          "Regular low-volume HTTPS beaconing to non-business domains from SWIFT network segment. DNS queries to recently registered domains from payment infrastructure. Outbound connections from air-gapped payment systems.",
        evidence:
          "Implant beaconed every 60 seconds to a compromised legitimate website used as a proxy. C2 traffic indistinguishable from normal HTTPS without deep packet inspection and domain reputation analysis.",
        detection:
          "Network segmentation — SWIFT workstations should have no direct internet access. Whitelist-only egress for SWIFT network segment. DNS monitoring for anomalous queries from payment infrastructure.",
        references: [],
      },
      {
        id: "T1059.003",
        name: "Windows Command Shell Execution",
        tactic: "TA0002",
        severity: "high",
        paymentRails: ["Internal"],
        financialImpact: "Enables lateral movement to SWIFT systems",
        compliance: ["PCI-DSS", "GLBA"],
        description:
          "Attackers used Windows command shell and PowerShell to execute reconnaissance, move laterally toward SWIFT workstations, and deploy malware components targeting SWIFT Alliance Access software.",
        behavioralIndicators:
          "cmd.exe or PowerShell spawned from unusual parent process on SWIFT workstation. Encoded PowerShell commands (Base64). Network reconnaissance commands (net user, net view, ipconfig) from payment servers.",
        evidence:
          "PowerShell execution policy bypassed via -EncodedCommand flag. Lateral movement to SWIFT workstation via PsExec using previously harvested credentials.",
        detection:
          "PowerShell Script Block Logging (Event 4104). Alert on encoded PowerShell execution. Application whitelisting on SWIFT workstations — only approved executables should run.",
        references: [],
      },
    ],
  },
];
