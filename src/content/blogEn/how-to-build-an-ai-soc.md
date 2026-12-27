---
title: "How to build an AI SOC and where to position it"
description: "An AI SOC is not a product but an operating model: agent authority levels, reference architecture, prompt injection, Turkey's draft regulation and success metrics."
pubDate: 2026-12-25
author: "DERESYS"
tags: ["AI Security"]
image: "/blog/ai-soc-nasil-kurulur/cover.png"
imageAlt: "Graphic showing an AI core inside a shield filtering a stream of alerts"
tr: ai-soc-nasil-kurulur
---

At every point, the future of the industry and of technology is heading towards AI support and AI-assisted services.

In Turkey too, the concept of the AI SOC, which we have been hearing often lately, has started to be discussed and positioned, particularly as a way to speed up defence.

With [frameworks such as Artex](/en/blog/agentic-offensive-frameworks/), the speed of attacks, and through AI their impact as well, is increasing. Paranoia in cyber security, and the anxiety that comes with it, has risen sharply. So, at least in terms of speeding up the line of defence, we are at the right point.

In the AI SOC designs we work on, the question we usually face at the start is not “Can AI investigate an alert?”; vendors' claims already say that to a large extent it can. The real questions are usually: What does it look at when it decides? What can it do on its own? When it is wrong, who notices, and when?

Let us go a bit deeper and make this clear.

## An AI SOC is not a product, it is an operating model

An AI SOC is a way of working in which an agent that investigates alerts is tied into SOC processes, authority rules and human oversight. Positioning a product and buying a licence is only one part of it.

Three concepts that are often confused need to be separated:

|               | **SOAR automation**               | **AI assistant**                        | **AI SOC agent**                           |
|---------------|-----------------------------------|-----------------------------------------|--------------------------------------------|
| What does it do? | Runs a pre-written flow        | Answers the analyst's questions, summarises | Plans the investigation itself and recommends a verdict |
| Who starts it? | Trigger rule                     | Analyst                                 | The alert itself                           |
| Weak point    | Situations not in the flow        | Questions not asked                     | A persuasive but wrong verdict             |

Expectations are high but maturity is still low. Gartner's 2026 Hype Cycle report for security operations places AI SOC agents at the peak of expectations. The other assessments [quoted from the report](https://www.cybersecurity-insiders.com/the-ai-soc-pitch-quotes-one-gartner-document-read-the-other-one/) are also clear: market penetration is between 1 and 5 percent, mainstream adoption is 5 to 10 years away and full autonomy is not realistic today.

Of course, it would not be right to conclude from this report that one should wait. The right conclusion is to start in a controlled way and to test the vendor's promise with your own data. It is not yet clear what the development of AI technology itself will bring in the coming period. So the first aim should be to get from below zero to zero.

## Positioning: where does an AI SOC sit?

An AI agent does not replace the SIEM, the EDR or the analyst. It sits in the decision layer between detection and response: it takes the alert, gathers context and produces a reasoned conclusion.

The most common positioning mistake is to think of autonomy as a single dial. Authority should be granted separately for each alert family, and two questions should be scored independently:

- **Suitability:** Does this alert family have enough data, a written investigation step and consistent past decisions?

- **Authority ceiling:** What is the business impact if the decision is wrong?

A recurring phishing report and an anomalous session on a domain admin account do not deserve the same authority. In the second case, the agent should stay at recommendation level even if its analysis is very good.

We treat authority in five levels. Each level is reached not by calendar date but by passing a measured gate.

![AI SOC agent authority levels A0–A4 and the gates to each level](/blog/ai-soc-nasil-kurulur/yetki-basamaklari.png)

## Technical architecture: the model is the smallest part

In a sound AI SOC, decision quality is determined more by the layers around the model than by the model itself.

![AI SOC reference decision flow: signal sources, masking, read-only agent, policy gate and human approval](/blog/ai-soc-nasil-kurulur/karar-akisi.png)

### Data and context

If the agent does not know how critical an asset is, whom an account belongs to and what changes are planned, it guesses. Asset inventory, identity information, past case records and threat intelligence must be connected to the investigation (especially for crown jewels).

### Tool access

The agent should work with read-only permission by default and use its own service identity. It should not be given an analyst account or a shared key with broad privileges.

### Policy gate

Permission to act should be granted not inside the model but outside it, by deterministic rules. The model may say “isolate this server”; a policy engine decides whether that server can be isolated.

### Prompt injection

By the nature of its job, a SOC agent reads untrusted content: email bodies, command lines, URLs, log fields. Language models [cannot reliably tell](https://www.helpnetsecurity.com/2026/06/11/owasp-prompt-injection-ai-security-failures/) instructions from data. OWASP links prompt injection to six of the top 10 risks it has prepared for agentic applications.

A practical design rule: an agent working without human approval should have at most two of these three properties:

- access to sensitive data,

- reading untrusted content,

- communicating externally or changing state.

In a SOC agent the first two are almost always required. That is why the third must sit behind the authority block.

### Evidence and “I could not decide”

Every decision should be recorded together with the data examined, the queries run and the reasoning. “Inconclusive” should also be a valid output. An agent that cannot say it is unsure may defend its mistake with great confidence, as if it were correct.

## Deployment: what needs doing before the platform

AI SOC projects will often stall not because of the model but because of poor preparation: unlabelled alerts, unwritten runbooks, closure codes that everyone uses differently.

1.  **Fix the closure taxonomy.** “False positive”, “benign but real” and “closed without investigation” should not share the same code.

2.  **Establish your own baseline.**

3.  **Start with 5-10 alert families.**

4.  **Run in shadow mode.** It is important to define well how long the agent and the analyst work side by side.

5.  **Open alert and action authorisations one at a time.**

6.  **Design rollback and unlearning.** When the model, prompt, rule or log source changes, performance and confidence may drift. If the threshold changes, authority should automatically drop one level.

## The topic that will shape architecture in Turkey: regulation

The [draft Cyber Resilience Regulation](https://cdn.siberguvenlik.gov.tr/public/news/siber-dayaniklilik-yonetmeligi.pdf) that the Cyber Security Presidency has opened for comment directly concerns AI SOC design. The text is still a draft; the published version may differ.

| **Draft provision** | **What it means for an AI SOC** |
|---------------------|---------------------------------|
| Algorithmic and autonomous systems may not directly use critical data and logs that must be protected; masking, anonymisation or synthetic data is required (Art. 61/2) | A masking layer must be designed between the logs and the model |
| Input-output filtering and regular audit are required for these systems (Art. 61/3) | Prompt injection defences must be documented and tested |
| Organisations with critical infrastructure may not transfer data to publicly available AI models (Art. 61/5) | Where the model is hosted must be one of the first project decisions |
| In critical infrastructure decision processes, decisions must be traceable and justifiable (Art. 61/8) | Every agent decision must be stored with its evidence |
| Organisations obliged to run a corporate CSIRT (SOME) report incidents within 12 hours of detection at the latest (Art. 33) | The agent can prepare the draft notification; the decision to notify must stay with a human |

For personal data, KVKK (the Turkish data protection law), and depending on the sector the rules of the relevant regulator, should be assessed separately. This section is not a legal opinion.

## How is success measured?

“We closed ten thousand alerts this month” is not a success metric. It does not tell you how many of them were closed wrongly.

| **Metric** | **Question it answers** |
|------------|-------------------------|
| AI–analyst agreement rate | Do they reach the same conclusion on the same case? (per alert family) |
| Missed true positives | Is there a real attack the agent called benign? |
| Inconclusive rate | How often does the agent leave the work to a human? |
| Analyst minutes per alert | Is time really being saved? |
| Time to first action and closure (MTTA, MTTR) | Is response getting faster? (by priority level) |

The agreement rate alone can mislead. If most alerts are benign anyway, an agent that calls everything “benign” also scores high. That is why missed true positives must be tracked separately and must have a veto over any increase in authority.

## How Deresys looks at this

The approach in this article came not from a desk but from inside operations. Our founder has a long background in SOC and MSSP management as well as in running 24/7 managed security services. At Deresys, we work on a model in which an AI agent does the first investigation and people verify and respond.

We work on AI SOC consulting in two stages:

- **Readiness and Maturity Assessment:** We examine your data, case records and processes and set out which alert family to start with, with what authority, and the regulatory constraints.

- **Transformation Consulting:** We build the operating model, policy rules, shadow mode and authority transitions together with you.

To assess your own environment, [get in touch with us](/en/contact/).

## Sources

- [Cybersecurity Insiders: AI SOC agents in the Gartner 2026 Hype Cycle](https://www.cybersecurity-insiders.com/the-ai-soc-pitch-quotes-one-gartner-document-read-the-other-one/)

- [Help Net Security: prompt injection in agent security](https://www.helpnetsecurity.com/2026/06/11/owasp-prompt-injection-ai-security-failures/)

- [Cyber Security Presidency: draft Cyber Resilience Regulation (in Turkish)](https://cdn.siberguvenlik.gov.tr/public/news/siber-dayaniklilik-yonetmeligi.pdf)
