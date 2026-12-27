// services.mjs dosyasının İngilizce karşılığı. Görseller Türkçe dosyadan alınır.
import * as tr from './services.mjs';

const make = (base, eyebrow, metaTitle, description, title, lead, imageAlt, components, extra = {}) => ({
  ...base,
  eyebrow, metaTitle, description, title, lead, imageAlt,
  componentsTitle: 'Service scope',
  components: components.map(([code, t, body]) => ({ code, title: t, body })),
  ...extra,
});
const ops = 'OPERATIONAL SERVICES';

export const siem = make(tr.siem, ops,
  'SIEM Deployment, Operations and Rule Development',
  'On-premises deployment, ongoing operations and MITRE ATT&CK based rule consulting for enterprise SIEM platforms.',
  'SIEM deployment, operations and rule development',
  'Deployment and operation of your enterprise SIEM platform, and development of its detection rules. The three components can be purchased separately.',
  'A security operations room in orange tones with large screens, where log streams converge into a central data store',
  [
    ['Component A', 'Deployment', 'Designing, installing and commissioning an on-premises SIEM environment with its first log sources. Architecture, sizing, data model, parsing, acceptance testing and handover. The scope is on-premises deployment.'],
    ['Component B', 'Operations', 'Keeping the platform healthy and current: health checks, updates, capacity and licence tracking, monitoring for log source outages, monthly report.'],
    ['Component C', 'Rule consulting', 'Assessment of existing rules and alerts against MITRE ATT&CK coverage, with a prioritised improvement report. Optionally, Deresys implements the rules.'],
  ]);

export const edrNdr = make(tr.edrNdr, ops,
  'EDR / NDR Deployment and Operations',
  'Rollout, policy management, coverage tracking and detection tuning for endpoint (EDR) and network (NDR) detection platforms.',
  'EDR / NDR deployment and operations',
  'Rollout and management of your endpoint and network detection platforms, and tuning of detection quality. The three components can be purchased separately.',
  'Endpoints, servers and alert markers connected across a world map, with radar and monitoring panels',
  [
    ['Component A', 'Deployment', 'Rollout plan for the EDR agent and NDR sensor, pilot group, policy design, phased rollout and SIEM integration.'],
    ['Component B', 'Operations', 'Policy and exception management, agent and sensor health, protection coverage monitoring, version tracking and monthly report.'],
    ['Component C', 'Detection tuning and integration', 'False positive analysis, rule and exception tuning, MITRE ATT&CK coverage assessment, connecting alerts to SIEM and automation workflows.'],
  ], { note: 'For a detected incident, see our Incident Response service.' });

export const av = make(tr.av, ops,
  'Endpoint Protection (AV) Deployment, Maintenance and Operations',
  'Deployment, version and update maintenance, and policy and coverage operations for enterprise antivirus and endpoint protection platforms.',
  'Endpoint protection deployment, maintenance and operations',
  'Deployment, maintenance and operation of your enterprise antivirus and endpoint protection platform. Deployment is a project; maintenance and operations are monthly services.',
  'A laptop, monitor and desktop protected under an orange honeycomb shield, with malware symbols hitting the shield',
  [
    ['Component A', 'Deployment', 'Discovery, design, console installation, pilot and phased client rollout. Version upgrades within the same vendor follow the same flow as a separate project.'],
    ['Component B', 'Maintenance', 'Console and server health checks, update verification, patch and version tracking, backup and restore testing, licence and certificate expiry calendar.'],
    ['Component C', 'Operations', 'Policy and coverage management, identification of unprotected or outdated devices, review of console alerts, monthly report.'],
  ]);

export const soar = make(tr.soar, ops,
  'SOAR and Security Automation',
  'Deployment, playbook development and operations for security orchestration and automation (SOAR) platforms.',
  'SOAR and security automation',
  'Turning repetitive security operations work into playbooks, and deploying and operating your SOAR platform. The three components can be purchased separately.',
  'A shield icon among interlocking gears, with data sources on the left and automated actions on the right',
  [
    ['Component A', 'Deployment and integration', 'Platform installation and integrations with sources such as SIEM, EDR, ticketing and email. Acceptance testing and handover.'],
    ['Component B', 'Playbook development', 'Designing, developing and testing playbooks for the most time-consuming tasks (such as phishing analysis, IOC enrichment, account lockout and ticket management). Critical actions require human approval.'],
    ['Component C', 'Operations', 'Platform and integration health, tracking of playbook success and failure, updates, adapting to changes in source systems and monthly report.'],
  ]);

export const tehdit = make(tr.tehdit, 'CONSULTING SERVICES',
  'Threat Hunting and Compromise Assessment',
  'Threat hunting and compromise assessment engagements that look for active or past breaches; deployment and operation of a forensic collection platform.',
  'Threat hunting and compromise assessment',
  'Engagements that look for traces of an active or past breach that existing controls have not caught.',
  'A magnifying glass over network nodes revealing warning flags',
  [
    ['Model A', 'Compromise Assessment', 'Forensic data collection from agreed systems, searching for traces of persistence, lateral movement and data exfiltration. The result is an evidence-based report on whether there are signs of a breach in the environment.'],
    ['Model B', 'Threat Hunting', 'Systematic search of log and endpoint data using hypotheses based on MITRE ATT&CK and current threat intelligence. Every engagement produces new rule recommendations.'],
    ['Model C', 'Forensic collection platform', 'Deployment, maintenance and operation of a remote forensic collection platform, so your team can run its own collection during an incident.'],
  ], {
    figure: { src: tr.tehdit.figure.src, alt: 'Forensic data collection flow with fingerprint, file and disk icons; file fragments flowing into a laptop' },
    note: 'Data collected during an engagement may include personal data. Scope, retention period and destruction are defined before work starts, in the contract and under the Turkish Personal Data Protection Law (KVKK).',
  });

const alt = (base, imageAlt) => ({ ...base, imageAlt });
export const banners = {
  olayMudahalesi: alt(tr.banners.olayMudahalesi, 'A security analyst at a computer; malware with warning icons hitting a honeycomb shield, next to a lit alarm lamp'),
  vciso: alt(tr.banners.vciso, 'Silhouette of an executive in an office overlooking the city, in front of radar, shield and alert map panels, with chess pieces on the desk'),
  olgunluk: alt(tr.banners.olgunluk, 'An arrow and node network rising along steps, with a glowing shield at the top'),
  socDanismanligi: alt(tr.banners.socDanismanligi, 'Two people pointing at a screen in a security operations centre with a wide display, with people, process and data icons around a shield'),
};
export const groupBanners = {
  danismanlik: alt(tr.groupBanners.danismanlik, 'Two business people shaking hands, with a road to a target, charts, a globe and a magnifying glass behind them'),
  operasyonel: alt(tr.groupBanners.operasyonel, 'Interlocking gears, a flow chart, a dashboard and a robot arm working on a conveyor'),
  akademi: alt(tr.groupBanners.akademi, 'A shield with a lock, a graduation cap and a calendar surrounded by a glowing node network'),
};
