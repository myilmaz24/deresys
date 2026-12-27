// menu.mjs dosyasının İngilizce karşılığı. Menüde değişiklik yapınca ikisini birlikte güncelleyin.
const s = (slug) => `/en/solutions/${slug}`;
const hunting = s('threat-hunting-compromise-assessment');
const tech = (title, id, sub, points, extra = {}) => ({ title, id, sub, href: `/en/solutions#${id}`, points, ...extra });

export const solutions = [
  {
    id: 'danismanlik',
    title: 'Consulting Services',
    items: [
      { title: 'Incident Response Readiness Program', sub: 'Preparation and exercises', href: `${s('incident-readiness')}#om-2`, more: [{ label: 'Incident Response Training', href: s('incident-response-training') }] },
      { title: 'Cyber Security Strategy and Roadmap Program', sub: 'Maturity assessment and plan', href: s('maturity-program') },
      { title: 'SOC Consulting', sub: 'Build, audit, health check', href: s('soc-consulting') },
      { title: 'vCISO', sub: 'Information security governance', href: s('vciso') },
      { title: 'AI Security Consulting', sub: 'ML and LLM systems', href: s('ai-security-consulting') },
      { title: 'AI SOC Consulting', sub: 'Readiness and transformation', href: s('ai-soc-consulting') },
    ],
  },
  {
    id: 'muhendislik',
    title: 'Engineering Services',
    items: [
      { title: 'SIEM / SOAR Configuration and Operations', sub: 'Deployment, operations, automation', href: s('siem'), more: [{ label: 'SOAR', href: s('soar-automation') }, { label: 'MSS', href: s('mss') }] },
      { title: 'Cyber Detection', sub: 'Detection Engineering', href: s('detection-engineering') },
      { title: 'SOC Deployment and Integration', sub: 'AI SOC onboarding', href: s('soc-deployment-integration'), more: [{ label: 'Deresys AI SOC', href: s('ai-soc') }] },
      { title: 'Detection and Response Services', sub: 'EDR / NDR operations', href: s('edr-ndr'), more: [{ label: 'Endpoint Protection', href: s('endpoint-protection') }] },
    ],
  },
  {
    id: 'ozel',
    title: 'Specialized Security Services',
    items: [
      { title: 'Compromise Assessment', sub: 'Looking for signs of a breach', href: hunting },
      { title: 'Incident Response', sub: 'Handling security incidents', href: s('incident-response'), more: [{ label: '24/7 Incident Response Line', href: '/en/hotline' }] },
      { title: 'Threat Hunting', sub: 'Hypothesis-driven hunting', href: hunting },
    ],
  },
  {
    id: 'teknoloji',
    title: 'Technology Solutions',
    items: [
      tech('Apire', 'apire', 'AI security gateway', ['Runs in front of AI providers with no application code changes', 'Prompt injection and jailbreak inspection, sensitive data masking', 'Cloud, on-premises or air-gapped deployment'], { site: 'apire.io' }),
      tech('Binalyze AIR', 'binalyze-air', 'DFIR platform', ['Remote forensic evidence collection from endpoints in a single console', 'Automated triage with YARA, Sigma and MITRE ATT&CK', 'SIEM, EDR, XDR and SOAR integration'], { site: 'binalyze.com', detail: { label: 'Threat hunting service', href: hunting } }),
      tech('CyberFortress', 'cyberfortress', 'Malware detection', ['Sandbox and static analysis', 'Zero-day detection without waiting for signatures', 'MITRE ATT&CK mapping and REST API'], { site: 'cyber-fortress.com' }),
      tech('ICS Fusion', 'ics-fusion', 'OT / IoT visibility and risk', ['Asset visibility in industrial and IoT environments', 'Risk intelligence and compliance management'], { detail: { label: 'Product details', href: s('ics-fusion') } }),
      tech('OctoXLabs', 'octoxlabs', 'Cyber asset management', ['Up-to-date inventory of devices, software, identities and certificates', 'Visibility into shadow IT and agentless devices', 'Context-based prioritisation of exposures'], { site: 'octoxlabs.com' }),
      tech('OSM', 'osm', 'Offensive Security Manager · CTEM', ['Network, cloud, code and identity findings in one exposure view', 'Prioritisation by business impact, with an owner and due date for every finding', 'NIST and ISO 27001 mapping, management report'], { site: 'ofsecman.io' }),
      tech('Priam AVA', 'priam-ava', 'AI SOC analyst', ['Investigates every alert with evidence and produces a reasoned verdict and report', 'Works with your existing SIEM and EDR'], { site: 'priam.ai', detail: { label: 'Deresys AI SOC', href: s('ai-soc') } }),
    ],
  },
];
