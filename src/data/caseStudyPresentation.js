// Visual summaries use the existing project and resume content.
// Covers without product screenshots are explicitly labeled as illustrations.
export const CASE_STUDY_PRESENTATION = {
  'compliance-copilot': {
    category: 'Microsoft-sponsored capstone',
    intro: 'An AI-assisted workflow that finds compliance gaps and turns them into traceable Azure DevOps work items.',
    cover: 'compliance',
    caption: 'Workflow illustration · regulatory requirement → control gap → remediation',
    highlight: { value: '80%', label: 'accuracy in automated compliance gap detection', note: 'Microsoft-sponsored capstone · January–June 2026' },
    phases: [
      { title: 'Regulatory input', text: 'Parse regulatory requirements into a structured format for the agent.' },
      { title: 'Gap assessment', text: 'Identify unmet security controls and map requirements to Microsoft Security Standards.' },
      { title: 'Actionable work', text: 'Create traceable Azure DevOps work items with remediation plans for GRC teams.' },
    ],
  },
  'trading-simulator': {
    category: 'Independent software project',
    intro: 'Historical market replay, simulated orders, and a visual strategy builder—all in one place.',
    cover: 'figure',
    caption: 'TradeForge · the practice workspace with chart overlays and order simulation',
    highlight: { value: '5', label: 'connected pages, from practice to performance review', note: 'Dashboard / Practice / Backtest / Learn / Glossary' },
  },
  'homesphere-erm': {
    category: 'Enterprise risk management',
    intro: 'An interactive risk framework for a fictional robotics company, connecting impact, accountability, and governance.',
    cover: 'figure',
    caption: 'Heatmap from the live tool · simulated company',
    coverImage: { type: 'image', src: '/screenshots/homesphere-heatmap.png', width: 1280, height: 900, alt: 'Risk heatmap from the live tool: 15 risks plotted by likelihood and impact, with the risk appetite boundary' },
    highlight: { value: '15', label: 'risks identified across six domains', note: 'HomeSphere Robotics · simulated company / course project' },
  },
  'zero-day-response': {
    category: 'ThinkCyber UW · incident response',
    intro: 'A five-person response team investigated a simulated zero-day exploit and presented its response plan to judges.',
    cover: 'figure',
    caption: 'Selected MITRE ATT&CK techniques from the tabletop exercise',
    highlight: { value: '5', label: 'indicators of compromise identified', note: 'Simulated zero-day incident · five-person response team' },
  },
  pentest: {
    category: 'Web application security assessment',
    intro: 'A black-box assessment of a deliberately vulnerable application, from reconnaissance to verified remediation.',
    cover: 'figure',
    caption: 'CVSS score of each finding, out of 10 · controlled test environment',
    highlight: { value: '4', label: 'vulnerability classes identified', note: 'Deliberately vulnerable application · controlled test environment' },
  },
  'windows-monitoring': {
    category: 'Security monitoring · PowerShell',
    intro: 'A PowerShell monitoring engine that turns Windows event logs into alerts and an HTML dashboard.',
    cover: 'monitoring',
    caption: 'Summary table · event IDs and alert rules from this project',
    highlight: { value: '12s', label: 'to detect the simulated brute-force attack after the threshold was breached', note: 'Course lab simulation · Windows Security Monitoring System' },
  },
  'student-data-system': {
    category: 'Full-stack application · Flask & MySQL',
    intro: 'Role-based access, validated data, and faster queries for an application serving academic staff.',
    cover: 'figure',
    caption: 'Security controls in the application',
    highlight: { value: '200+', label: 'users served by the application', note: 'Student Data Management System · September–December 2024' },
  },
};
