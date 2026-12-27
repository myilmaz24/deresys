---
title: "HOOKEDGE: BlueDelta's (APT28) New Backdoor — Technical Analysis and Purple Team Validation"
description: "An analysis of HOOKEDGE, the backdoor exposed by Recorded Future that uses Microsoft Edge and webhook.site for C2 and data exfiltration, and the record of how we validated the detection logic end to end in our own Caldera/Splunk lab."
pubDate: 2026-09-03
author: "DERESYS"
tags: ["Threat Intelligence", "Detection Engineering"]
image: "/blog/apt28-ttp-emulasyonu-caldera-splunk/cover.png"
imageAlt: "Orange attack chain graphic reaching outwards from an endpoint, marked with detection points"
tr: apt28-ttp-emulasyonu-caldera-splunk
---

In August 2026, Recorded Future's Insikt Group reported a previously undocumented backdoor attributed to the Russia-linked BlueDelta group (also publicly known as APT28, Fancy Bear and Forest Blizzard): HOOKEDGE. What makes it interesting to us is not just that it is a new backdoor — it uses webhook.site and Microsoft Edge for command-and-control and data exfiltration instead of a dedicated server, and Turkey is on its target list. Below we share a technical summary of the campaign, the recommended detection logic and the purple team round in which we verified whether that logic really works in our own lab.

## Summary

- HOOKEDGE is a lightweight Windows batch script backdoor actively used between late September 2025 and early April 2026.
- Insikt Group attributes it to BlueDelta (APT28) with “moderate confidence”, based on code and TTP overlap with the group's earlier backdoor HEADLACE (known since April 2023).
- Targets: government bodies, diplomatic missions and defence industry companies in Romania, Spain and Turkey.
- Distinguishing feature: webhook.site and hidden/headless Microsoft Edge processes are used instead of a classic C2 server — the malicious traffic looks like ordinary browser activity.
- In the second half of this article, we safely simulated the same behaviour chain in MITRE Caldera and confirmed that the recommended detection logic really produces alerts in Splunk: four techniques, four alerts.

## Who is this: BlueDelta (APT28)

BlueDelta is a group associated with the GRU, the military intelligence service of the Russian General Staff, which has for more than a decade conducted espionage against government, diplomatic, defence industry and policy-focused organisations. The name is Recorded Future's own designation; it is better known publicly as APT28, Fancy Bear or, in Microsoft's naming, Forest Blizzard.

Insikt Group's basis for attribution is this: significant code and TTP overlap (the same JavaScript payload architecture, variable naming patterns, base64 encoding scheme) was identified between HOOKEDGE and HEADLACE, the modular Windows backdoor the group has used in attacks on diplomats since April 2023. This is not a definitive but a “moderate” level of confidence — it is worth keeping that distinction in mind.

## What is HOOKEDGE

HOOKEDGE is a lightweight Windows batch script backdoor that, without needing a dedicated C2 server, receives commands through webhook.site and returns results through webhook.site. The campaign targeted government bodies, diplomatic missions and defence industry companies in Romania, Spain and Turkey. Turkey's presence on the target list puts it directly within the scope of regional SOC teams.

### Initial access

The attack starts with macro-laden Word documents distributed through spearphishing emails. The first observed samples were diplomatically themed lures imitating documents from Spain's Ministry of the Presidency, Justice and Relations with the Cortes; the timing was chosen to coincide with Spain–Moldova talks and the Moldovan elections. In later waves the lures were simplified to more generic “Enable Content” prompts — probably for scalability.

### Installation and persistence

When the macro is enabled, the document writes six files to the `%USERPROFILE%` directory (including the backdoor, a launcher, an installer and HTML templates prepared for exfiltration). An installer launcher runs and creates a scheduled task that re-triggers HOOKEDGE at regular intervals — every 30 minutes in the standard variant. In some variants the interval was raised to 61 minutes; this is most likely a deliberate sandbox evasion tactic — automated malware analysis systems usually observe samples in a one-hour window, and 61 minutes falls just outside it. After installation, the main component deletes itself, the launcher and the task definition file from the directory; a deliberate behaviour to reduce the forensic footprint.

In early variants, a hidden image reference (with a name such as `docopened.jpg`) pointed to a webhook.site URL to notify the operators as soon as the document was opened. In later waves this “document opened” canary was removed — probably to eliminate one more network-based indicator.

### Command and control: two webhooks, one browser

The most striking aspect of HOOKEDGE is its use of two separate webhook.site endpoints for C2:

- **Receiving commands:** A hidden (headless or off-screen window) Edge process connects to webhook.site, downloads the payload, assembles it and runs it as a batch script.
- **Data exfiltration:** Command output is written into a pre-prepared HTML file; a second hidden Edge process opens this file and sends the data to a separate webhook.site endpoint with an automatically triggered HTTP POST request.

The entire infrastructure relies on webhook.site's free tier, which is limited to 100 requests per endpoint. Insikt Group observed BlueDelta managing the endpoints from NordVPN IP addresses.

### Tiered operating model

For high-value targets the group deploys a second-stage HOOKEDGE payload that communicates every five minutes. The structure is low frequency (30–61 minutes) for general access and high frequency (5 minutes) for selected victims of intelligence value — a split that also protects webhook.site's limited request quota from exhausting the initial access infrastructure.

## Detection methods

### Behavioural indicators

| # | Indicator | Explanation |
|---|---|---|
| 1 | Office processes launching `cmd.exe` / `wscript.exe` / `schtasks.exe` | It is not normal for `WINWORD.EXE` to create a scheduled task through a child process |
| 2 | `msedge.exe` started with a hidden/invisible window | `--headless`, off-screen window position or minimise arguments |
| 3 | Regular-interval connections from `msedge.exe` to the webhook.site domain | Beaconing — periodicity anomaly (30, 61 or 5 minutes) |
| 4 | `.bat`/`.cmd`/`.html` files created under `%USERPROFILE%` and deleted shortly afterwards | Post-installation clean-up |
| 5 | Task definition file deleted right after a scheduled task is created | Persistence + anti-forensics combination |
| 6 | Automatic POST request triggered from an HTML file | Exfiltration disguised as browser traffic |

### Sample detection logic (Sigma-like)

```yaml
title: Suspicious Office -> Scheduled Task -> Hidden Edge Chain
logsource:
  category: process_creation
  product: windows
detection:
  office_parent:
    ParentImage|endswith: '\WINWORD.EXE'
  suspicious_child:
    Image|endswith: ['\cmd.exe', '\schtasks.exe']
  hidden_edge:
    Image|endswith: '\msedge.exe'
    CommandLine|contains: ['--headless', '--window-position=-32000']
  condition: (office_parent and suspicious_child) or hidden_edge
level: high
```

The rule can fire in two ways: Office directly spawning a task scheduler/shell process, or a hidden-window Edge process on its own. The latter alone has lower fidelity — headless browser automation is also used for legitimate purposes (testing, scraping); it is therefore recommended to assess it together with network-based indicators.

### Network-based detection

- Watch for traffic to the webhook.site domain from workstations that do not match your corporate inventory; on its own it is not an indicator of compromise (IOC) but a signal to be assessed in context.
- Regular-interval requests to webhook.site paths from the `msedge.exe` process tree in proxy/DNS logs.
- Scanning at the email gateway for `.docm`/`.doc` attachments whose body contains a hidden image (tracking pixel) referencing webhook.site.

### Known indicator examples (IOC — defanged)

| Type | Indicator | Purpose |
|---|---|---|
| Webhook URL | `hxxp://webhook[.]site/1e72b758-79e4-4c1c-90ed-7a8dc118f105` | C2 / staging |
| Document-opened canary | `hxxp://webhook[.]site/62114596-33f5-47fb-9012-0223529e5a13/docopened[.]jpg` | Document open tracking |

These indicators are campaign-specific examples and change over time; the lasting value lies in the behavioural detection logic above.

## Recommendations

**Prevention:** Block macros by default in Office documents downloaded from the internet (ASR rules: block Office from creating child processes / making Win32 API calls). Block webhook.site and similar public webhook services at the corporate proxy/DNS layer, or put them in alert mode, for endpoints with no business need. Define additional inspection rules at the email gateway for externally sourced `.docm` attachments with diplomatic/official themes.

**Detection and monitoring:** Keep EDR rules active that restrict and alert on Office processes creating child processes. Add a correlation rule that monitors `msedge.exe` command line arguments (headless, off-screen window position). Write a use case that detects the combination of scheduled task creation followed shortly by deletion of the task definition file.

**Response and hardening:** Apply a log forwarding/retention policy that collects Task Scheduler Operational and Prefetch data before files are deleted. Consider removing the ability to run macros entirely for high-risk staff. Update your existing APT28/HEADLACE detection rules to cover HOOKEDGE behaviour patterns as well.

**Intelligence sharing:** Because this campaign targets Turkey directly, report observed indicators to sector ISAC/CERT sharing channels.

## Purple team validation

A detection rule being written in a document and it actually firing in the field are not the same thing. The only way we know to see this is to produce the behaviour and send it to the rule. The section below is the lab exercise in which we simulated HOOKEDGE's behaviour chain (persistence → pulling C2 with hidden Edge → exfiltration with hidden Edge → clean-up) through adversary emulation on MITRE Caldera, without using real malicious code, and verified end to end that the detection logic above really produces alerts in Splunk.

### Monitoring through webhook.site

For the test we created two separate webhook.site endpoints (for the command and exfiltration roles) and watched requests from the target machine live. The Microsoft Edge signature (Chromium/Edge) in the incoming request's `user-agent` and `sec-ch-ua` headers confirms that the request really came from the simulated browser process. (In the image below, our lab machine's public IP address and the inbox panel listing requests have been cropped out so as not to disclose our real infrastructure.)

![Webhook.site request details: the Microsoft Edge signature is visible in the User-Agent and sec-ch-ua headers](/blog/apt28-ttp-emulasyonu-caldera-splunk/webhook-site-izleme.png)

### Ability definitions in Caldera

We defined HOOKEDGE's four behavioural steps as Caldera “abilities”, mapped to ATT&CK techniques: Scheduled Task Persistence (T1053.005), Hidden Edge C2 Pull (T1071.001), Hidden Edge Exfil POST (T1567) and Cleanup Traces (T1070.004).

![Caldera Abilities screen: four abilities and their descriptions under HOOKEDGE-Sim](/blog/apt28-ttp-emulasyonu-caldera-splunk/abilities-katalogu.png)

### Adversary profile

We combined the four abilities into a single adversary profile in the order of the real attack chain (persistence → command-and-control → exfiltration → defense-evasion).

![Caldera Adversaries screen: the HOOKEDGE behaviour chain defined in the correct order](/blog/apt28-ttp-emulasyonu-caldera-splunk/01-adversary-profili.png)

### Running the operation

We ran the adversary profile in autonomous mode on the agent on the target Windows endpoint. All four abilities triggered in order and all four completed successfully.

![Caldera Operations screen: all four abilities completed with success status](/blog/apt28-ttp-emulasyonu-caldera-splunk/02-operasyon-sonuclari.png)

### Validating the Splunk detection queries

During the operation, we ran a separate SPL query for each of the behavioural indicators described above and confirmed that the related events were really generated.

**Scheduled task creation.** Event 106 (new task registration) in the Windows Task Scheduler operational log caught 1 event:

![Splunk search showing the scheduled task registration via EventCode=106](/blog/apt28-ttp-emulasyonu-caldera-splunk/03-zamanlanmis-gorev-aramasi.png)

**Hidden (headless) Edge process.** A query on Sysmon event 1 (process creation) looking for `msedge.exe` started with `--headless` or an off-screen window position caught 8 events:

![Splunk query on Sysmon EventCode=1 looking for msedge.exe started with headless/hidden window flags](/blog/apt28-ttp-emulasyonu-caldera-splunk/04-headless-edge-aramasi.png)

**Webhook.site connection.** A query filtering the same process's network connection (Sysmon EventCode 3) to the destination name `webhook.site` caught 3 events in 2 distinct groups — two separate endpoints corresponding to the command retrieval and data exfiltration requests:

![Splunk query on Sysmon EventCode=3 looking for the connection from msedge.exe to webhook.site](/blog/apt28-ttp-emulasyonu-caldera-splunk/05-webhook-baglanti-aramasi.png)

**Chained correlation.** By combining the three separately validated indicators (the headless Edge process + two webhook.site connection groups) per host in a single query with `tstats` and `append`, we also confirmed that the full attack chain can be detected in one search:

![Chained APT28 correlation query combining tstats and a Sysmon search per host](/blog/apt28-ttp-emulasyonu-caldera-splunk/06-korelasyon-aramasi.png)

### Result: four techniques, four alerts

After saving the queries above as scheduled alerts, we ran the operation again. All four alerts fired within the same operation window: Scheduled Task Created (High), Headless Edge (High), Webhook Connection (High) and the chained APT28 discovery correlation (Critical).

![Four alert records triggered in Splunk: Scheduled Task Created, Headless Edge, Webhook Connection, APT28 discovery](/blog/apt28-ttp-emulasyonu-caldera-splunk/07-tetiklenen-alarmlar.png)

This result shows that the logic described in the detection methods section is not theoretical but a control that works in a real environment: each of the four behavioural steps is tied to its own alert, and the correlation query combines them into a single high-fidelity finding.

## Conclusion

HOOKEDGE is an interesting case for detection, using webhook.site and browser traffic instead of dedicated infrastructure for C2 and exfiltration — but the behaviours it shows (suspicious child process from Office, headless browser, periodic webhook traffic, the persistence plus clean-up combination) are long-known patterns. We ran and validated the detection logic recommended by Recorded Future in our own environment; the same method can be repeated at regular intervals to monitor whether detection rules degrade over time (detection drift). Since Turkey is on the target list, we recommend checking the relevant behavioural indicators in your own environment as well.

## Sources

- [Recorded Future / Insikt Group — "BlueDelta Targets Defense and Diplomacy with HOOKEDGE"](https://www.recordedfuture.com/research/bluedelta-targets-with-hookedge)
- [The Hacker News — "APT28-Linked HOOKEDGE Backdoor Targets European Government and Diplomatic Organizations"](https://thehackernews.com/2026/08/apt28-linked-hookedge-backdoor-targets.html)
- [Security Affairs — "Russian APT BlueDelta Uses HOOKEDGE to Target Defense and Diplomatic Organizations"](https://securityaffairs.com/197996/apt/russian-apt-bluedelta-uses-hookedge-to-target-defense-and-diplomatic-organizations.html)
- [Cyber Press — "APT28 HOOKEDGE Backdoor Abuses Microsoft Edge and webhook.site for C2 and Data Exfiltration"](https://cyberpress.org/apt28-hookedge-exploits-edge-webhooks/)
- [MITRE ATT&CK — APT28 (G0007)](https://attack.mitre.org/groups/G0007/)
