---
title: "Agentic Offensive Frameworks"
description: "In light of CISA's alert of 30 November 2026: how autonomous attack frameworks such as ARTEX, Cairn, PentAGI, HexStrike and Cyber Strike AI change attack speed, with concrete recommendations for attack surface, detection and incident response."
pubDate: 2026-12-07
author: "DERESYS"
tags: ["Threat Intelligence"]
image: "/blog/otonom-saldiri-cerceveleri-aof/cover.png"
imageAlt: "Graphic showing autonomous attack streams reaching from a glowing central AI core to organisations and broken shields"
tr: otonom-saldiri-cerceveleri-aof
---

Alongside classic penetration testing tools, cyber attackers now use AI agents that can make their own decisions and push an operation forward. In other words, we can say that the offensive side became autonomous before the defensive side did.

CISA's alert of 30 November 2026 clearly sets out how far this shift has gone and why defenders urgently need to adapt.

## What exactly is an Agentic Offensive Framework (AOF)?

AOFs are toolsets based on large language models (LLMs) that carry out much of the attack chain autonomously. By CISA's definition, these frameworks use “super intelligence (SI) agents” to perform many stages, from reconnaissance to exploitation, without human intervention.

The main AOFs named in the alert are:

- **ARTEX** — an autonomous penetration testing framework also covered in a separate FBI Flash report.

- **Cairn**

- **PentAGI**

- **HexStrike**

- **Cyber Strike AI**

What these tools have in common is that they speed up and scale the attack process. CISA stresses in particular that AOFs do not change the tactics, techniques and procedures (TTPs) attackers use or the types of vulnerability they target. What changes is how many organisations can be reached at once, how fast, and through how many different attack paths. And of course the cost/benefit balance that comes with doing all of this.

## Why did CISA publish this alert now?

CISA stated that as of November 2026 it had responded to many real AOF-driven incidents in the US; the alert can be said to rest not on a theoretical risk but on a threat picture observed in the field.

The affected sectors are quite broad:

- Federal Civilian Executive Branch (FCEB) agencies

- State, local, tribal and territorial (SLTT) governments

- Critical infrastructure operators

The alert was also prepared with a contribution from the Canadian Centre for Cyber Security (Cyber Centre), which shows that the issue is not limited to one country and is being handled with international coordination. Similarly, the UK's NCSC, as well as Google and Microsoft, have drawn attention to the same family of actors and tools in their own threat intelligence publications.

## How do AOFs change the speed of attacks?

The biggest effect of automation is seen in the number of campaigns an attacker can run at the same time and in how long each campaign takes. In a traditional penetration test or APT operation, reconnaissance, vulnerability discovery, exploitation and lateral movement could take days or even weeks of manual effort by human operators.

In an AOF-assisted operation, SI agents can carry out these stages in parallel and continuously. The practical consequences:

- More organisations can be targeted at once.

- Different attack paths are tried simultaneously.

- The time between public disclosure of a vulnerability and its exploitation shrinks.

Perhaps the thing our “independent researchers” really ought to look into here is not so much the attacks themselves as the token costs we still have not managed to solve.

As a result, the assumption “the vulnerability has just come out, we will patch it at some point” is now far riskier; thanks to automation, every delay on the attack surface can be noticed and exploited much faster.

## How should organisations shrink their attack surface?

The first block of CISA's recommendations focuses on reducing the attacker's opportunity from the outset. The logic is simple: however fast AOFs work, they are ineffective if there is no exploitable surface.

Priority actions:

- **Brief your CSIRT (SOME) teams** on how agentic AI is used in attacks, or at least make them aware of it.

- **Limit internet-facing assets.** Apply compensating controls to exposures that cannot be removed.

- **Run a vulnerability management programme.** When managing vulnerabilities, always prioritise, schedule and track them. Make sure your processes include a vulnerability management tool.

- **Manage patching effectively.** Prioritise high-risk vulnerabilities; if patching is not possible, isolate or remove the asset.

- **Move to phishing-resistant MFA.** Disable legacy authentication methods completely.

- **Apply least privilege.** Accounts, roles and service accounts should hold only the permissions their tasks require.

- **Segment the network.** Limit the impact of a possible breach with physical or logical boundaries.

- **Plan and prioritise** to make your defence autonomous.

For all of the items above, you can hold an initial meeting with the Deresys technical team: [info@deresys.com.tr](mailto:info@deresys.com.tr)

These items are not actually new; they are basic components of the defence-in-depth principle. CISA's point is that in the age of AOFs this basic hygiene is no longer “nice to have” but “must have”.

## What to focus on to strengthen detection

The most distinctive signature of AOFs is a behaviour pattern unlike the traces a human operator would leave. High-volume, burst activity and security tools being suddenly disabled are typical signs of an automated intrusion.

Priority areas on the detection side:

- **Keep logs central and protected.** Security and operational logs should be collected on a separate SIEM platform the attacker cannot reach.

- **Watch for signs of automation.** Catch anomalies such as many requests in a short time, rapid successive trial and error, or security controls being switched off in bulk.

- **Inspect outbound traffic.** While exploiting vulnerabilities or exfiltrating data, AOFs may communicate with external services (for example their own command-and-control infrastructure or LLM APIs); this traffic may deviate from your normal operating profile.

- As noted above, develop your **autonomous defence strategies**.

In short, SOC teams now need to look not only at known signatures but also at anomalies of “speed and scale”.

## How should incident response plans be updated for this new threat?

Being caught unprepared by an AOF attack puts your response time at a disadvantage against the attacker's automation speed. That is why CISA recommends testing incident response (IR) plans against concrete scenarios.

What needs to be done in practice:

- **Exercise IR playbooks regularly.** Prepare specific playbooks for these scenarios in particular: exploitation of internet-facing systems, identity takeover, abuse of API authorisation, exposure of secrets and credentials. (The draft regulation of Turkey's Cyber Security Presidency is also making exercises mandatory.)

- **Designate system owners in advance.** It should be clear who can take which pre-approved isolation/containment step during an incident.

- **Practise forensics procedures.** Make sure that collecting support bundles, disk images, files and memory can be done quickly on all of the organisation's major platforms.

These three items are really indicators of classic IR maturity; but the difference in speed that AOFs bring makes it necessary to increase the frequency and realism of these exercises.

## What should Turkey's cyber security ecosystem take from this alert?

Although CISA's alert is aimed directly at US public bodies and critical infrastructure, the same AOF family (such as ARTEX, Cairn, PentAGI, HexStrike and Cyber Strike AI) is known to be used globally; the fact that Microsoft published a separate blog post on ARTEX exploitation targeting the financial sector is a sign of this.

Lessons for organisations in Turkey:

- Internet-facing asset inventory and patch management processes should be reassessed against “automation speed” rather than “manual human speed”.

- SOC teams need to strengthen their ability to detect automation-specific behavioural anomalies (such as burst activity or bulk disabling of security tools).

- IR exercises should be updated to cover identity takeover and API authorisation abuse scenarios in particular.

- Boards and decision makers should be told that investment in shrinking the attack surface can no longer be postponed and must be prioritised.

## Conclusion: what should defence prioritise?

CISA's message is actually simple: AOFs do not invent a new type of attack; they exploit existing vulnerabilities and TTPs much faster and at much wider scale. This requires defenders to lift their defence-in-depth principles from “enough against a slow attacker” to something that withstands automation speed. That again underlines the importance of autonomous strategies.

The most critical steps for organisations are to manage and reduce exposure, to scale detection for autonomous attacks and strengthen it against automation signatures, and to test IR plans regularly with realistic scenarios. Organisations prepared in these three areas can largely offset the advantage in speed and scale that AOF-assisted attacks bring.


## Sources

1. CISA — [Defending Against Malicious Use of Agentic Offensive Frameworks](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), 30 November 2026.
