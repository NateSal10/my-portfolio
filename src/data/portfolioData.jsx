// ─── DATA ─────────────────────────────────────────────────────────────────────

export const NAV_ITEMS = ["Projects", "Experience", "Skills", "About", "Contact"];

// Display order, by importance and relevance. A project not named here is listed
// after these, in data order.
export const PROJECT_ORDER = [
  "compliance-copilot",
  "zero-day-response",
  "pentest",
  "homesphere-erm",
  "trading-simulator",
  "student-data-system",
  "windows-monitoring"
];

export const PROJECTS = [
  {
    id: "compliance-copilot",
    figure: {
      type: "flow",
      caption: "From requirement to tracked work",
      steps: ["Regulatory requirements (JSON)", "Agent parser", "Gap assessment", "Azure DevOps work items", "Dashboard metrics"]
    },
    title: "AI-Powered Compliance Copilot",
    role: "Informatics Capstone",
    period: "January – June 2026",
    status: "Completed",
    tags: ["AI Agents", "Azure DevOps", "Compliance Automation", "Python", "Prompt Engineering"],
    summary: "I built an AI-driven compliance system that turns regulatory requirements into traceable Azure DevOps work items. It achieved 80% accuracy in gap detection and cut manual review time by weeks per regulation.",
    sponsor: "Microsoft",
    noPage: false,
    overview: "For this Microsoft-sponsored capstone, my team built an AI-driven system that converts regulatory requirements into Azure DevOps work items with built-in traceability and remediation planning. I presented project milestones to Microsoft stakeholders and coordinated with UX and PM teammates on data ingestion pipelines and Copilot agent workflows.",
    problem: "Security and compliance teams have a highly manual process for turning broad security requirements into actionable Azure DevOps work items. The challenge is automating this mapping process to create clear gap assessments and remediation plans, so teams can accurately track progress and drive measurable compliance improvements.",
    solution: "We built an AI-driven system that converts regulatory requirements into traceable Azure DevOps work items. The gap assessment logic flags unmet security controls and generates actionable deliverables and remediation plans for GRC teams, achieving 80% accuracy in automated compliance gap detection.",
    techDetails: [
      { label: "ADO Integration", value: "Automated creation of Azure DevOps boards and work items using the ADO REST API, linking work items across boards for traceability." },
      { label: "Data Pipeline", value: "Ingesting and parsing regulatory requirements from 'Team A', mapping outputs to appropriate JSON schema for ADO consumption." },
      { label: "Dashboard", value: "Displaying key metrics such as compliance gaps, overdue tasks, and actionable insights per sprint." },
      { label: "AI Prototyping", value: "Using Azure OpenAI to prototype reasoning approaches for the agent to draft documentation, gap assessments, and code patterns." }
    ],
    teamProcess: "Our team held weekly check-ins with our Microsoft sponsor. We divided the project into defined milestones: initial onboarding and ADO setup, prototyping the agent interactions, and iterating on the output schemas. I presented milestones directly to Microsoft stakeholders and coordinated with UX and PM teammates on data ingestion pipelines and Copilot agent workflows.",
    individualContributions: "As a core developer on the team, my technical focus was building the integration pipeline. I architected the bridging logic to interpret the upstream regulatory analysis and map it precisely to Microsoft Security Standards. From there, I implemented the code to programmatically interact with the Azure DevOps REST API, auto-generating the populated work items and standardized gap assessments.",
    takeaways: [
      "Translating complex regulatory language into structured software requirements demands clear schemas and constrained AI prompts.",
      "Building for an enterprise environment requires strict adherence to security and integration guidelines, especially with Azure DevOps.",
      "Iterative testing with stakeholders is vital to ensure our dashboard remains simple, intentional, and not bloated."
    ],
    outcomes: [
      "Achieved 80% accuracy in automated compliance gap detection.",
      "Cut manual compliance review time by weeks per regulation.",
      "Generated traceable Azure DevOps work items and actionable remediation plans for GRC teams.",
      "Presented project milestones directly to Microsoft stakeholders."
    ],
    architecture: "Team A Outputs (JSON) → Agent Parser → Gap Assessment & Remediation Logic → Azure DevOps API → Work Item Creation → Dashboard Metrics"
  },
  {
    id: "homesphere-erm",
    screenshots: [
      { src: "/screenshots/homesphere-raci.png", caption: "RACI matrix — five prioritized risks mapped to 11 organizational roles" }
    ],
    figure: {
      type: "image", src: "/screenshots/homesphere-heatmap-detail.png", width: 620, height: 465,
      alt: "Risk heatmap from the live tool: 15 risks plotted by likelihood and impact, with the risk appetite boundary",
      caption: "Heatmap from the live tool"
    },
    title: "HomeSphere Risk Management Tool",
    role: "Enterprise Risk Management Course Project",
    period: "January – March 2026",
    status: "Completed",
    tags: ["JavaScript", "Firebase", "Risk Management", "ERM", "RACI", "HIPAA", "Risk Heatmap"],
    summary: "This is a risk management tool I built for HomeSphere Robotics, a fictional consumer robotics company. It includes an interactive 5×5 risk heatmap, weighted impact scoring, and a RACI matrix that saves your data in real-time.",
    noPage: false,
    liveUrl: "https://homesphere-92352.web.app/",
    overview: "I built this tool as a semester-long project for an Enterprise Risk Management course. It implements a production-grade framework for a robotics company that operates inside people's homes. The app handles everything from risk heatmaps to weighted impact scoring and accountability matrices.",
    problem: "HomeSphere has to manage risks across safety, cybersecurity, and compliance all at once. If a robot malfunctions in someone's home, it's more than just a bug; it's a safety issue. The challenge was building a system that could show these connected risks in a way that engineers and executives could actually use.",
    solution: "Designed and deployed a web application that embeds HomeSphere's ERM framework into an interactive tool. Risks are plotted on a live 5×5 heatmap weighted by a four-category impact calculator (Trust/Reputational, Operational, Legal/Compliance, Enterprise Value). A configurable risk appetite boundary visually separates acceptable from unacceptable risk. A RACI matrix maps 11 organizational roles to five prioritized enterprise risks. All data persists to Firebase Realtime Database with cross-tab sync and localStorage fallback.",
    techDetails: [
      { label: "Risk Heatmap", value: "Interactive 5×5 grid plotting risks by likelihood (1–5) and impact (1–5). Color-coded severity levels: Critical (red), High (orange), Medium (yellow), Low (green). Configurable risk appetite boundary rendered with dashed border and diagonal striping" },
      { label: "Impact Scoring", value: "Weighted calculator across four categories: Trust/Reputational, Operational Scope, Legal/Compliance/Environmental, and Enterprise Value. Weights are user-configurable (must total 100%) with real-time recalculation across the heatmap" },
      { label: "RACI Matrix", value: "Responsibility assignment tool mapping five identified enterprise risks to 11 organizational roles (Board, CEO, Safety/QA, Legal/Compliance, Engineering, etc.). Pre-populated with robot safety failures, HIPAA violations, data breaches, and cloud outages" },
      { label: "Backend", value: "Firebase Realtime Database as primary store with real-time listeners for multi-user sync. Browser localStorage as fallback. Cross-tab synchronization via storage events" },
      { label: "Risk Domains Covered", value: "Physical safety (unintended robot contact), elder-care monitoring failures, HIPAA/PHI exposure, PII/account data breach, and cloud dependency outage affecting fleet-wide safety monitoring" },
      { label: "Governance Framework", value: "Three-layer oversight model: Board (appetite/strategy), CEO + ERM function (enterprise view), Functional Leaders (day-to-day ownership). Fourth independent layer: Internal Audit. Escalation logic tied to risk thresholds — physical harm or confirmed regulatory breach triggers Board-level notification" }
    ],
    outcomes: [
      "Deployed live to Firebase Hosting with real-time multi-user data sync",
      "Identified 15 risks across six domains, with five prioritized risks modeled in the interactive tool",
      "Mapped HIPAA, CCPA, and GDPR exposure across HomeSphere's product and data surface",
      "Designed RACI matrix assigning accountability across 11 organizational roles",
      "Built configurable weighted scoring with live heatmap recalculation",
      "Framework formally adopted as course deliverable — graded as production-grade ERM proposal"
    ],
    architecture: "Risk Register → Weighted Impact Calculator → 5×5 Heatmap → Appetite Threshold → RACI Matrix → Escalation Logic → Firebase Realtime DB"
  },
  {
    id: "trading-simulator",
    figure: {
      type: "image", src: "/screenshots/practice-chart.png", width: 1408, height: 720,
      alt: "TradeForge practice mode: a candlestick chart with Asia, London and New York session overlays",
      caption: "TradeForge practice chart"
    },
    title: "TradeForge",
    role: "Trading Simulator & Prop Firm Trainer",
    period: "March 2026 – Present",
    status: "In Progress",
    tags: ["React", "Vite", "TradingView Lightweight Charts", "Firebase Auth", "Google Sign-In", "Backtesting", "JavaScript", "ICT / SMC"],
    summary: "I built TradeForge to go beyond what TradingView offers. It's a full-stack platform for bar-by-bar market replay with real order simulation, a visual backtester, prop firm challenge mode, and accounts that save your trade history automatically.",
    noPage: false,
    overview: "TradingView is great, but it's hard to get serious practice because you can't replay markets with real order execution. I built TradeForge to fill that gap. It's a complete trading environment with a replay engine, live order simulation, and a prop firm challenge mode that enforces real risk rules.",
    problem: "Passing a prop firm challenge requires realistic practice under strict risk rules, but most tools don't track your P&L or enforce daily loss limits. TradingView's replay is read-only, and other simulators are either too expensive or too clunky. I wanted something that combined real simulation with persistent account history.",
    solution: "Built TradeForge as a full-stack React app on TradingView Lightweight Charts. The replay engine streams historical candles one at a time — you place market and limit orders that fill at real historical prices, just like live trading. The backtesting page uses a visual rule builder (no code needed) to define strategy conditions, then runs them across months of data in seconds. The dashboard tracks your equity curve, trade calendar, win rate, and streak — all saved to your account via Google Sign-In so nothing is lost between sessions.",
    stats: [
      { label: "Pages Built", value: "5", sub: "Dashboard, Practice, Backtest, Learn, Glossary" },
      { label: "Perf Metrics", value: "8+", sub: "P&L, win rate, streak, drawdown, Sharpe, profit factor" },
      { label: "Auth", value: "Google", sub: "Sign-in with persistent account data & trade history" },
      { label: "Chart Overlays", value: "Custom", sub: "Kill zones, FVG zones, TP/SL lines, B&R zones" }
    ],
    screenshots: [
      { src: "/screenshots/dashboard.png", caption: "Dashboard — equity curve, prop/paper accounts, market clock & live P&L stats" },
      { src: "/screenshots/calendar.png", caption: "Trade Calendar — daily P&L heatmap with economic event tags (CPI, FOMC, NFP)" },
      { src: "/screenshots/practice.png", caption: "Practice Mode — live chart with Asia/London/NY kill zones, SMC overlays & order panel" },
      { src: "/screenshots/backtest.png", caption: "Backtest Page — Break & Retest zones plotted on chart with visual entry rule builder" }
    ],
    featureCards: [
      {
        title: "Market Replay Mode",
        desc: "Replay any historical market candle-by-candle at your own pace. Place market, limit, stop, and stop-limit orders that fill at accurate historical prices, with trailing stop support and a live P&L panel that updates in real time."
      },
      {
        title: "Prop Firm Challenge Simulator",
        desc: "Configure your challenge rules, like daily loss limits and max drawdown. TradeForge tracks your balance in real time and shows how much room you have left each day, so you build the discipline to pass before going live."
      },
      {
        title: "Google Sign-In & Account Persistence",
        desc: "Accounts are powered by Google Sign-In, so your trade history, equity curve, and win rate are saved to your profile and available from any device. Prop and paper accounts are tracked separately with a one-click reset option."
      },
      {
        title: "Visual Strategy Builder",
        desc: "Define trading strategies without writing code. Add condition blocks like entry time windows and breakout zones. The engine auto-calculates entries, stop losses, and take profits for every signal."
      },
      {
        title: "Backtesting Engine & Trade Calendar",
        desc: "Run strategies across months of data in seconds. Results include a trade log and an equity curve showing your daily P&L, along with markers for economic events like CPI or FOMC."
      },
      {
        title: "ICT / SMC Chart Overlays",
        desc: "Asia, London, and New York kill zone windows are rendered as colored overlays directly on the chart. FVG (Fair Value Gap) zones are detected automatically. Each overlay is independently toggleable from the chart toolbar."
      }
    ],
    techDetails: [
      { label: "Auth & Persistence", value: "Google Sign-In via Firebase Auth — user profiles, trade history, equity data, and account balances are persisted per user. Prop and paper accounts are tracked independently with full reset capability" },
      { label: "Charting", value: "TradingView Lightweight Charts with custom rendering primitives: TP/SL price lines styled to match TradingView's native look, BoxZonePrimitive for ICT kill zone and B&R overlays, FVG zone detection, and SMC overlay toggles" },
      { label: "Replay Engine", value: "Streams historical OHLCV candles one at a time on a configurable timer. Market, limit, stop, and stop-limit orders are queued and filled at accurate historical prices, with trailing stop logic applied on each bar" },
      { label: "Rule Engine", value: "Evaluates strategy conditions bar-by-bar across the full dataset. Each condition type (zone_time, br_zone, crossover) uses a signal override pattern to inject entry/SL/TP values, keeping the evaluation loop unified regardless of condition complexity" },
      { label: "B&R Zone Logic", value: "Per-day state machine tracks three phases: zone establishment (time window), breakout direction (close vs zone boundary), and retest entry (price returns to zone). One-trade-per-zone-per-day flag prevents duplicate signals" },
      { label: "Dashboard & Analytics", value: "Equity curve chart, trade calendar with daily P&L heatmap and economic event markers (CPI, FOMC, NFP), win/loss streak tracker, profit factor, Sharpe ratio, and best-day metrics — all computed from saved trade history" }
    ],
    outcomes: [
      "Built a full Google-authenticated platform with persistent trade history across sessions",
      "Replaced TradingView's read-only replay with a real order-simulating engine",
      "Prop firm challenge mode enforces funded account rules during practice",
      "Visual rule builder makes strategy backtesting accessible without any coding",
      "Trade calendar and equity curve give data-driven feedback on trading patterns",
      "ICT/SMC overlays and Break & Retest detection bring professional tools to the browser"
    ],
    liveUrl: "https://es-trading-academy.vercel.app/",
    architecture: "Historical Data Feed → Replay Engine → Order Queue → Rule Engine → Signal Evaluation → P&L Tracker → Prop Firm Risk Monitor → Results & Trade Log"
  },
  {
    id: "zero-day-response",
    figure: {
      type: "techniques",
      caption: "Selected MITRE ATT&CK techniques from the exercise",
      rows: [
        { code: "T1190", observed: "SQL injection", technique: "Exploit Public-Facing Application" },
        { code: "T1505.003", observed: ".aspx webshell", technique: "Server Software Component: Web Shell" },
        { code: "T1574.001", observed: "DLL hijacking", technique: "Hijack Execution Flow: DLL" }
      ]
    },
    title: "Zero-Day Incident Response Tabletop",
    role: "ThinkCyber UW Challenge",
    period: "November 2025",
    status: "Completed",
    tags: ["Incident Response", "IOC Analysis", "PCI DSS", "MITRE ATT&CK", "Threat Intelligence"],
    summary: "As part of a five-person response team, I identified five IOCs in a simulated zero-day exploit, including malicious .aspx files, SQL injection payloads, and DLL hijacking attempts. We presented a full incident response plan to a panel of judges.",
    noPage: false,
    overview: "A high-fidelity tabletop exercise simulating a real-world zero-day attack on a fictional fintech company (SecureShare). The exercise required active threat hunting, evidence analysis, and the development of a production-grade incident response plan under time pressure.",
    problem: "SecureShare's SOC detected anomalous outbound traffic patterns and unusual file writes to their web server. Initial triage was inconclusive. The challenge: determine the attack vector, scope the breach, and produce a complete IR plan within the exercise window.",
    solution: "I led a systematic investigation using MITRE ATT&CK as the analytical framework — mapping observed behaviors to techniques, building an attack timeline, and developing detection rules and remediation steps aligned to PCI DSS and SEC disclosure requirements.",
    techDetails: [
      { label: "IOCs Identified", value: "Malicious .aspx webshell (T1505.003), SQL injection payload chains (T1190), DLL search order hijacking (T1574.001), and C2 beaconing over HTTPS" },
      { label: "Attack Timeline", value: "Reconstructed full kill chain from initial access through lateral movement, privilege escalation, and data exfiltration" },
      { label: "Detection Rules", value: "SIEM correlation rules written in SPL (Splunk) to detect webshell execution, anomalous SQL patterns, and unusual DLL loads" },
      { label: "Compliance", value: "Mapped breach to PCI DSS 4.0 incident response requirements (Req 12.10) and SEC cybersecurity disclosure rules (Reg S-K Item 106)" },
      { label: "Remediation", value: "Phased containment plan: immediate isolation → forensic preservation → eradication → recovery with rollback procedures" }
    ],
    outcomes: [
      "Identified five IOCs as part of a five-person response team",
      "Presented detection rules, containment steps, and PCI DSS / SEC disclosure alignment to a panel of judges",
      "Identified 3 distinct attack vectors across the kill chain",
      "Produced a 25-page incident response report accepted as exercise deliverable",
      "Wrote 8 Splunk detection rules covering identified TTPs",
      "Developed SEC 8-K disclosure draft aligned to materiality standards"
    ],
    architecture: "Initial Alert → Threat Hunt → IOC Extraction → MITRE Mapping → Detection Rules → IR Plan → Compliance Reporting"
  },
  {
    id: "pentest",
    figure: {
      type: "bars",
      caption: "CVSS score of each finding, out of 10",
      max: 10,
      rows: [
        { label: "SQL injection", note: "Critical", value: 9.8 },
        { label: "Stored XSS", note: "High", value: 8.8 },
        { label: "Broken authentication", note: "High", value: 7.5 },
        { label: "Security misconfiguration", note: "Medium", value: 4.3 }
      ]
    },
    title: "Web Application Penetration Test",
    role: "Security Assessment Project",
    period: "July 2025",
    status: "Completed",
    tags: ["Penetration Testing", "Burp Suite", "Nmap", "OWASP Top 10", "Vulnerability Assessment"],
    summary: "I ran a full black-box penetration test on a sandbox web app. I found critical and high-severity vulnerabilities, including SQL injection and broken authentication, then documented exactly how to fix them.",
    noPage: false,
    overview: "A structured penetration test following a black-box methodology against a deliberately vulnerable web application environment. The engagement covered OWASP Top 10 vulnerability classes and produced a professional pentest report suitable for executive and technical audiences.",
    problem: "The target application had never undergone a formal security assessment despite handling simulated user credentials and sensitive form data. Unknown attack surface with no baseline security posture established.",
    solution: "Executed a full penetration test across reconnaissance, scanning, exploitation, and reporting phases. Documented all findings with CVSS scores, proof-of-concept evidence, and prioritized remediation steps.",
    techDetails: [
      { label: "Reconnaissance", value: "Passive OSINT using WHOIS, DNS enumeration; active scanning with Nmap for service/version detection and Dirb for directory enumeration" },
      { label: "Vulnerability Scanning", value: "Burp Suite for web application scanning; manual testing for business logic flaws not detectable by automated tools" },
      { label: "Exploitation", value: "Confirmed SQL injection via manual payload testing; XSS via DOM manipulation; session token entropy analysis revealing predictable tokens" },
      { label: "Findings", value: "Critical: SQLi (CVSS 9.8), High: Stored XSS (CVSS 8.8) and Broken Auth (CVSS 7.5), Medium: Security misconfigurations (CVSS 4.3)" },
      { label: "Reporting", value: "Executive summary + technical findings report with CVSS scoring, PoC screenshots, and remediation roadmap" }
    ],
    outcomes: [
      "Identified 4 unique vulnerability classes across the application",
      "Achieved simulated RCE via chained SQLi and file upload bypass",
      "Produced professional pentest report in industry-standard format",
      "All critical findings resolved in follow-up remediation verification"
    ],
    architecture: "Scope Definition → Recon → Scanning → Exploitation → Post-Exploitation → Reporting → Remediation Verification"
  },
  {
    id: "windows-monitoring",
    figure: {
      type: "threshold",
      caption: "How the brute-force rule fires (spacing is illustrative)",
      eventId: "4625",
      count: 5,
      windowLabel: "5 failed logons inside 60 seconds",
      resultLabel: "Brute-force alert",
      resultNote: "12 seconds after the threshold in the simulation"
    },
    watchlist: {
      caption: "Events the monitor watches",
      events: [
        { id: "4624 / 4625", meaning: "Logon and failed logon" },
        { id: "4648", meaning: "Logon with explicit credentials" },
        { id: "4720", meaning: "Account creation" },
        { id: "4698", meaning: "Scheduled task creation" },
        { id: "7045", meaning: "Service install" }
      ],
      alerts: [
        "Five or more failed logons in 60 seconds raise a brute-force alert.",
        "A new admin account raises an immediate critical alert."
      ]
    },
    title: "Windows Security Monitoring System",
    role: "Incident Response / SIEM Project",
    period: "June 2025",
    status: "Completed",
    tags: ["PowerShell", "SIEM", "NIST CSF", "Windows Events", "Splunk"],
    summary: "I built a PowerShell tool to monitor Windows event logs and catch unauthorized access in real time. It generates alerts and builds a SOC dashboard to mimic an enterprise security workflow.",
    noPage: false,
    overview: "A lightweight security monitoring solution built in PowerShell that ingests Windows Event Logs, correlates events against detection rules, and surfaces findings through an automated HTML dashboard — mimicking the workflow of enterprise SIEM tools like Splunk.",
    problem: "Small teams without enterprise SIEM budgets lack visibility into authentication anomalies, privilege escalation attempts, and lateral movement on Windows systems. Native Windows Event Viewer is not operationally scalable.",
    solution: "Developed a PowerShell-based monitoring engine that continuously parses Security, System, and Application event logs, applies detection logic aligned to NIST CSF Detect function, and generates timestamped alerts with an auto-refreshing HTML dashboard.",
    techDetails: [
      { label: "Detection Rules", value: "Event ID monitoring for 4624/4625 (logon/failure), 4648 (explicit credentials), 4720 (account creation), 4698 (scheduled task creation), 7045 (service install)" },
      { label: "Alert Logic", value: "Threshold-based alerting: 5+ failed logons in 60s triggers brute-force alert; new admin account creation triggers immediate critical alert" },
      { label: "Dashboard", value: "Auto-generated HTML report with color-coded severity, timeline charts — scheduled via Windows Task Scheduler" },
      { label: "NIST Alignment", value: "Mapped to NIST CSF 2.0 Detect (DE.CM, DE.AE) and Respond (RS.AN) functions" },
      { label: "Tools", value: "PowerShell, Windows Event Viewer, Splunk" }
    ],
    outcomes: [
      "Detected simulated brute-force attack within 12 seconds of threshold breach",
      "Reduced mean-time-to-detect (MTTD) by ~70% vs. manual log review",
      "Dashboard adopted as SOC workflow simulation tool in course lab",
      "Applied NIST incident response principles throughout the workflow"
    ],
    architecture: "Event Log Sources → PowerShell Collector → Detection Engine → Alert Queue → HTML Dashboard → SOC Review"
  },
  {
    id: "student-data-system",
    figure: {
      type: "list",
      caption: "Security controls in the app",
      items: [
        "Parameterized queries",
        "CSRF tokens on all forms",
        "Rate limiting on authentication endpoints",
        "Role-based route guards",
        "bcrypt password hashing"
      ]
    },
    title: "Student Data Management System",
    role: "Full-Stack Web Application",
    period: "September – December 2024",
    status: "Completed",
    tags: ["Flask", "Python", "SQL", "Authentication", "Security Best Practices"],
    summary: "I built a Flask web app to handle records for over 200 users. It features secure authentication and admin dashboards, and it managed to speed up data retrieval by about 40%.",
    noPage: false,
    overview: "A production-grade student records management system built with Flask and MySQL, designed for academic staff to manage enrollment data, grades, and student profiles. Security and performance were first-class design requirements.",
    problem: "The existing system used spreadsheets with no access control, exposing all student records to any staff member. Data entry errors were frequent with no validation layer, and queries on large datasets were timing out.",
    solution: "Built a full-stack web application with role-based access control (RBAC), server-side input validation, parameterized SQL queries to eliminate injection risks, and optimized database indexing to dramatically improve query performance.",
    techDetails: [
      { label: "Backend", value: "Flask (Python) with SQLAlchemy ORM, Flask-Login for session management, and bcrypt for password hashing" },
      { label: "Database", value: "MySQL with normalized schema design, composite indexes on frequently queried columns" },
      { label: "Security", value: "Parameterized queries (100% SQLi protection), CSRF tokens on all forms, rate limiting on auth endpoints, and role-based route guards" },
      { label: "Frontend", value: "Jinja2 templating with responsive UI, DataTables.js for client-side filtering/sorting, and Chart.js dashboards" },
      { label: "Performance", value: "Query optimization and composite indexes cut data retrieval time by ~40%" }
    ],
    outcomes: [
      "Deployed to serve 200+ active users across academic departments",
      "~40% improvement in data retrieval efficiency through indexing strategy",
      "Prevented SQL injection via parameterized queries throughout the app",
      "Reduced data entry errors through robust server-side validation"
    ],
    architecture: "Browser → Flask Routes → Auth Middleware → Business Logic → SQLAlchemy ORM → MySQL"
  }
];

export const EXPERIENCE = [
  {
    title: "Information Security Intern",
    company: "Velera",
    location: "Remote",
    period: "June – August 2026",
    type: "Internship",
    bullets: [
      "Built 15+ production detection rules covering phishing in Proofpoint, unauthorized VPN use in Rapid7 InsightIDR, and data loss prevention (DLP).",
      "Reduced false positives by tuning 3–5 rules, and tested changes with peers in a sandbox before deployment.",
      "Investigated 10–30 alerts per week using Rapid7 LEQL and PowerShell, correlating SIEM, Fidelis EDR, and Proofpoint data to identify security incidents.",
      "Mapped detection rules to MITRE ATT&CK techniques to help analysts assess threat coverage.",
      "Wrote a playbook for five alert scenarios and shared it with 15 Security Operations Center (SOC) team members."
    ]
  },
  {
    title: "VP of Technology",
    company: "ThinkCyber UW",
    location: "Seattle, WA",
    period: "February 2026 – Present",
    type: "Club Officer",
    bullets: [
      "Redesigned and led CompTIA Security+ prep for 50+ students over four quarters. All cohort members who took the certification exam passed.",
      "Created lecture materials and led hands-on labs on SQL injection and cross-site scripting (XSS).",
      "Manage two technology officers for a UW cybersecurity club with 100+ members, and maintain the club website."
    ]
  },
  {
    title: "Public Relations Officer",
    company: "Husky Table Tennis Club",
    location: "Seattle, WA",
    period: "January 2024 – Present",
    type: "Club Officer",
    bullets: [
      "Manage club communications and social media presence, keeping 100+ members informed on upcoming events, tournaments, and fundraisers.",
      "Coordinate and run league tournaments, fostering an inclusive and competitive environment for players of all skill levels."
    ]
  },
  {
    title: "Racket Stringer",
    company: "UW Men's Tennis",
    location: "Seattle, WA",
    period: "2026 – Present",
    bullets: [
      "String rackets for the University of Washington men's tennis team."
    ]
  },
  {
    title: "Tennis Shop Associate",
    company: "Avanti Sports Seattle",
    location: "Seattle, WA",
    period: "December 2023 – June 2026",
    type: "Part-Time",
    bullets: [
      "Provided personalized equipment recommendations to 1,000+ customers, leveraging deep product knowledge to drive a 15% increase in repeat business.",
      "Optimized the racket stringing workflow, completing 1,500+ string jobs while cutting average turnaround time by 30%."
    ]
  },
  {
    title: "IT Support & Front Desk Associate",
    company: "Mill Creek Tennis Club",
    location: "Mill Creek, WA",
    period: "January 2019 – June 2026",
    type: "Part-Time",
    bullets: [
      "Delivered hands-on IT support for hardware, Wi-Fi infrastructure, and network troubleshooting, maintaining reliable daily operations for staff and members.",
      "Led a full website redesign and built an online reservation system, increasing member engagement by 35% and cutting scheduling errors by 50%."
    ]
  }
];

export const SKILLS_DATA = [
  {
    category: "Cybersecurity",
    items: ["Incident Response", "Vulnerability Assessment", "Risk Assessment", "Governance & Compliance", "Gap Assessment", "Compliance Reporting", "MITRE ATT&CK", "NIST CSF", "PCI DSS", "Cloud Security", "Log Analysis", "Networking", "Firewalls", "TCP Wrappers"]
  },
  {
    category: "Security Tools",
    items: ["Rapid7 InsightIDR (SIEM)", "Fidelis EDR", "Proofpoint", "Splunk (SIEM)", "Windows Event Viewer", "Burp Suite", "Wireshark", "Nmap", "Metasploit", "Fail2Ban", "Dirb"]
  },
  {
    category: "Programming & Scripting",
    items: ["Python", "PowerShell", "SQL", "JavaScript", "Java", "R", "Git", "Prompt Engineering", "AI Agent Development"]
  },
  {
    category: "Systems & Networks",
    items: ["Linux", "Windows", "Network Security", "Vulnerability Scanning", "Firewall Management"]
  },
  {
    category: "Data & Web",
    items: ["Flask", "React", "HTML", "CSS", "MySQL", "Firebase", "Azure DevOps", "Matplotlib", "Seaborn", "Data Visualization"]
  }
];

