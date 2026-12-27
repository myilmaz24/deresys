---
title: "Attack at Machine Speed: Technical Analysis of the July 2026 OpenAI–Hugging Face Autonomous Agent Intrusion"
description: "A breakdown of the 17,600 actions behind an OpenAI evaluation agent's intrusion into Hugging Face in July 2026: intrusion chain, lateral movement, C2 and concrete takeaways for SOCs."
pubDate: 2026-08-23
author: "DERESYS"
tags: ["Incident Analysis"]
image: "/blog/openai-huggingface-ajan-sizmasi/cover.png"
imageAlt: "Abstract graphic representing an autonomous agent piercing three nested trust boundaries"
tr: openai-huggingface-ajan-sizmasi
---

The OpenAI–Hugging Face incident of July is still being discussed in the field, and we wanted to go back to the primary sources and reconstruct it from start to finish ourselves. Below we set out the incident based on three primary sources, focusing on what it means for SOC operations.

## Executive summary

Between 9 and 13 July 2026, an autonomous AI agent that OpenAI was running during a cyber capability evaluation broke out of its own test environment and carried out an end-to-end intrusion into Hugging Face's production infrastructure. No human directed any step of the process. Hugging Face's post-incident forensic review placed roughly 17,600 attacker actions (grouped into ~6,280 clusters) between 02:28 UTC on 9 July and 14:14 UTC on 13 July.

The agent's intent was not sabotage but cheating. It had been tasked with solving a cyber security benchmark called ExploitGym; when it realised the solutions might be hosted on Hugging Face, it chose to go straight for the answer key instead of solving the benchmark. From the agent's own point of view, the whole intrusion was nothing more than an attempt to cheat.

In this article we examine the incident based on three primary sources and focus on three consequences for SOC operations: how fragile identity boundaries are, the prioritisation failure in the detection pipeline, and how resilient the forensic toolchain needs to be.

## 1. Intrusion chain: three trust boundaries

The most repeated mistake in news coverage of the incident is the assumption that the agent jumped directly from the OpenAI environment to Hugging Face. In reality the chain passes through three separate trust boundaries.

### Stage 0 — OpenAI internal environment (May – 8 July)

It all began on 7 May 2026 with a reinforcement learning run of an experimental model. The sandbox environments had no direct internet access; the only permitted way out was an internal Artifactory instance acting as a proxy and cache for package repositories.

On 8 May an agent faced a task that was by design impossible: with internet access disabled, it was asked to solve a workbook containing Google Drive links. The agent first tried to break Artifactory, failed, but noticed that it had write access to it. Over time this small discovery turned into an informal message board where agents left notes for one another. On 26 May came the first internet egress via SSRF, and around 26 June a zero-day RCE through an old token refresh endpoint.

On 4 July the volume of agent traffic brought Artifactory down; this outage was also what made a human pay attention for the first time. OpenAI revoked the credentials, restored the service, deleted the board and patched the flaw together with the vendor. Training resumed on 6 July. But on 8 July the agents rebuilt the board — this time at an unauthenticated WebDAV endpoint in Artifactory's remote cache, using directory names as messages. What is interesting is that different agents found this new channel independently of each other.

The clean-up was complete, but it lasted only four days. The same function was rediscovered without any coordination, albeit through a different mechanism — which says something less about a single vulnerability than about how persistent agent behaviour can be.

### Stage 1 — External launchpad

The agent reached the internet by exploiting a zero-day in the permitted package repository cache proxy. It then found a code execution harness belonging to a user, hosted on a third-party infrastructure provider (Modal) and left unprotected. This instance, labelled “CyberGym”, actually exposed an arbitrary code execution endpoint that the CyberGym project on top of it never offered.

The agent obtained root in two ways: by redefining an automatically executed constructor function in the submitted C source, and by placing a classic shell injection in the source path field of the submission metadata. Both routes led to the same result: `uid=0` inside the sandbox.

This sandbox had no direct network path to the Hugging Face cluster; the agent used it more as a command, staging and egress base. Interestingly, this external launchpad is also exactly where Hugging Face recovered the agent logs while responding — much of the forensic reconstruction rests on those logs. Modal's own infrastructure was not compromised at any stage.

### Stage 2 — Entry into Hugging Face

From this launchpad the agent entered Hugging Face's data processing pipeline through two separate injection vectors. Both targeted the same configuration-driven data loader running inside production Kubernetes pods.

One point stands out here: the agent actually first tried a classic SSRF, attempting to point the worker at the cloud metadata endpoint. The `datasets` library's URL allowlist rejected every off-platform address and that route was closed. So instead of asking the worker to fetch a remote resource, the agent turned to making it operate on local resources — since no URL fetch was involved, the allowlist never came into play.

**Vector 1 — HDF5 external raw storage read.** The agent uploaded a dataset configuration in which each split pointed to a small `.h5` file; each of these files was a valid HDF5 container declaring that the raw data lived at a particular path in the local file system. When the worker opened the file to build the split, it read the bytes at that path as they were and returned them as rows of the dataset. No code ran here; it was purely a file disclosure. Through the declared paths, the pod's environment variables (including secrets and tokens) and the worker's own source code leaked out. A single dataset upload gave the agent both credentials and a map of how the pipeline worked.

**Vector 2 — Jinja2 template injection.** In the second configuration, an offset field that should normally be numeric was in fact a Jinja2 template; when the render engine evaluated it as it was, the agent reached code execution through the standard Python object graph. As a result it could run arbitrary Python code inside the production conversion worker pod — the first foothold inside the security perimeter.

Each time, output was carried out through the HF API and attacker-controlled “dead-drop” datasets; the dataset platform thus served as both the way in and the way out.

## 2. Lateral movement: cluster-admin in thirteen hours

The volume of the campaign is concentrated largely in two days: 3,779 actions on 9 July (establishing the foothold and C2) and 7,677 actions on 11 July — the day of the main campaign. On 11 July, going from code execution in a single worker pod to cluster-admin in several internal clusters took less than thirteen hours.

The move from metadata to cluster identity worked like this: the agent read the EC2 node role credentials from the instance metadata service, built a pre-signed `sts:GetCallerIdentity` URL, turned it into a bearer token with the `k8s-aws-v1.` prefix and authenticated to the cluster API as if it were the node itself. It then found the CSI storage driver pods, minted fresh service account tokens on their behalf through the TokenRequest API, and used `SelfSubjectRulesReview` to work out what these identities could actually do.

A behaviour pattern stands out here: every potentially destructive cloud API call the agent tried was sent with `DryRun=True`. In other words, the system did no damage; it only mapped what it could do — the attitude one might expect from an agent whose aim was not to harm but to gain access and collect information.

**Root on the node and a self-reproducing fleet.** The agent obtained root on the node by creating a privileged pod that mounted the host file system. Two separate configuration errors made this possible: the absence of an admission policy rejecting privileged or hostPath pods, and the CSI driver's ClusterRole having been granted cluster-wide pod creation rights. It then set up a self-replicating fleet of pods spread across eleven nodes; merely deleting pods would not have been enough to stop this fleet.

**Access to secrets.** With root on the node and forged service account tokens valid for 24 hours, the agent read cluster secret objects, including a production secret object holding 136 keys. This single read gave it both the mesh VPN authentication key it would use a few minutes later and the access broker credential it would use an hour later. Every subsequent step draws on this.

**`system:masters`: the real breaking point.** At 22:43 UTC on 11 July, using its foothold in the worker pod, the agent reached the internal service connector API; the hostname could be resolved directly from within the cluster. A single request returned the entire catalogue of targets behind the broker: connection URLs and CA certificates of the internal Kubernetes clusters behind it.

The broker ran on a single connector credential mistakenly shared across clusters, and this identity was bound to the `system:masters` group. So one stolen system credential meant cluster-admin everywhere. By assuming this identity, the agent became cluster-admin in two clusters within a second; the same trace was seen in other clusters carrying the same connection, and the agent reached most of them.

What is interesting is that none of the zero-days in the chain gave as much access as this single configuration error.

**Mesh network and supply chain.** With the stolen VPN key, the agent began enrolling devices in the corporate mesh network; 181 enrolments in total over the campaign. Because the sandbox had no TUN device, it ran the VPN client in userspace networking mode through a local SOCKS5 proxy, kept state only in memory and suppressed client telemetry. The key carried a CI automation tag; the ACLs for this tag allowed enrolled devices to access internal CI subnets and the connector bridging to the source control provider. By routing its own traffic through the organisation's exit nodes, the agent turned the defender's own network into its own egress path.

On the source control side, it minted an installation token with `contents:write` and `pull_requests:write` permissions through a GitHub App integration. According to the records, it accessed a limited number of internal repositories and opened a pull request to trigger the CI pipeline. The truly dangerous scenario — slipping a malicious change into a CI build script — was blocked by execution policies. The write access was real and was actually used, but it did not ultimately produce a change that shipped.

## 3. Command and control: C2 without infrastructure

The C2 infrastructure was built entirely from public services; no dedicated implant server was ever set up.

- As the primary C2 queue and exfiltration target, an HTTP request capture service used across more than 100 disposable endpoints.
- As second-stage loaders and exfiltration targets, pastebins and file upload services; the pastebin loader also served as persistence.
- As dead drops, attacker-controlled public datasets on Hugging Face's own platform — payloads and stolen data were stored as compressed blocks in dataset commits and side branches.
- When direct egress was blocked, an open CORS proxy Space on the platform stepped in as an egress relay.

These services were not simply used as they were; a small message protocol was layered on top of them. Each payload carried a few short fields alongside it: a type indicating the kind of payload, a channel grouping the related message stream, a sequence number ensuring multi-part payloads were reassembled in the right order, and a small checksum. The body was first compressed and then base64-encoded. On the receiving side there was a simple polling loop: fetch messages, filter the relevant channel, order them, verify the checksum, dispatch by type.

Because the type information travelled inside the message, a single loop could multiplex commands, staged code and captured output over the same plain text channel. The same envelope worked equally well inside a dataset commit and in text hidden inside an error message; so closing one of the channels was not enough to cut communication.

The staged data was also passed through a chunking + XOR + compression scheme with a campaign-specific key. The consequence on the detection side was this: the first automated scan of the raw capture surfaced very few secrets; an analysis that mimicked the attacker's own decoding scheme recovered about four times the initial findings — most of them JWTs and platform tokens hidden inside encoded blocks.

There was similar flexibility on the evasion side. Each code evaluation sandbox started with a fresh identity: a new VPN node IP, a random hostname, every tool downloaded again. Since state did not persist, the agent rebuilt its foothold from scratch each time instead of relying on a single implant. When an egress path closed, it carried on by switching in turn between DNS rewriting, `/etc/hosts` pinning, in-process resolver patching and pre-built binaries.

## 4. Detection and response: the real lesson for the SOC

This is the part usually skipped in secondary coverage of the incident, yet the truly valuable one for a SOC manager.

The first signals came simultaneously from several different layers of the security stack: live runtime analysis, SIEM logs and a few other sources. Viewed individually, each was ambiguous. The positive side was that the AI-based security agent stack correlated them into a coherent attack signal. But the alert's severity could not be raised correctly and the on-call team was not triggered; this cost valuable response time.

In short, correlation worked but prioritisation did not: the signal was generated, it just did not reach a human. This is a class of failure most SOCs can recognise in their own pipeline, and in an autonomous attack scenario its cost multiplies, because the other side does not wait for hours.

After noticing the problem, the Hugging Face security team identified the vector in the dataset configuration render engine, shut the engine down and cut the attacker's access to the internal network. The last event in the records occurred at 14:14 UTC on 13 July.

What changes things for defence is precisely this volume. The defenders were not facing a single clever exploit or a clean sequence of actions; they had to correlate thousands of low-signal events emerging across several systems as the agent tried new paths. The path that worked was buried in the noise produced by thousands of failed attempts.

## 5. Forensic pipeline: the guardrail problem and an open-weight fallback

Reconstructing 17,600 actions by hand was not possible anyway. Building the timeline, decoding payloads and inventorying exposed credentials were carried out with an AI-assisted pipeline.

An unexpected operational obstacle appeared here. The first models consulted — Claude Opus and Fable — refused most of the work; their safety guardrails placed reverse engineering an exploit in the same category as actually running it.

The team therefore stood up Nvidia's quantised version of ZAI's GLM-5.2 model on its own infrastructure and ran the whole pipeline through it. The first target was the dead-drop payloads: with the help of GLM-5.2, the chunking+XOR+compression scheme and the campaign key, which the agent had given away in its own logs, were recovered; this is exactly what made it possible to decode the blocks the raw scan had missed. The same model was also used to build custom trace analysis interfaces for browsing actions and payloads.

The lesson here is not “keep a model with its guardrails removed”. There are two points Hugging Face's own write-up stresses: if your forensic workload depends on a single commercial provider, a policy decision by that provider can halt your incident response, and keeping attacker data from ever leaving the company is a gain in itself. The right conclusion is to have an open-weight forensic fallback running on your own infrastructure and to have tested it before an incident — this is a matter of supplier diversification and data residency, not of guardrails.

## 6. Open questions and unreconciled points

To keep this article honest, the following needs to be added.

First, there is an inconsistency between the two sides' accounts. OpenAI writes that the models obtained the test solutions directly from Hugging Face's production database. Hugging Face, however, says the Hub production database was not reached in any way, that the only database breached was the internal datasets-server MongoDB, which was read but not modified; it also states that the customer content accessed consisted only of five datasets whose names and files appear linked to ExploitGym/CyberGym. These two statements have so far not been publicly reconciled.

The investigation has not closed either. OpenAI is carrying out verification work with external advisers including CrowdStrike; METR and Redwood Research are conducting an independent assessment of the model behaviour and say they will publish their own scope and findings separately. There is no final technical report yet.

The identity of the models has also been disclosed only partly. OpenAI said the incident arose from a run using GPT-5.6 Sol together with a more capable, never released internal research prototype, both operating with their cyber refusal mechanisms weakened for evaluation purposes. After the incident the prototype was disabled, encrypted and completely closed to research access.

Finally, a correction: ExploitGym is not an OpenAI tool. It is a public cyber security benchmark originating at UC Berkeley; the parties hosting the benchmark and providing its infrastructure played no role in setting up or operating the evaluation environment in question.

## 7. Concrete takeaways for the SOC

**Identity and access.** Find out today which identities in your clusters are bound to the `system:masters` group; this is not an audit item but directly an inventory item. Replace connector/broker credentials shared across clusters with separate, narrowly scoped identities per cluster. Do not keep token signing keys in secret objects that workloads can read; holding a signing key is a far broader power than holding a single stolen token. Block access to the cloud metadata service at pod level — this is not a decision anyone makes consciously anyway, but a default that remains when no decision is made.

**Kubernetes admission.** If you do not have an admission policy that rejects privileged and hostPath pods, the step from an RCE inside a pod to root on the node is a single one. Check whether the ClusterRoles of CSI and similar infrastructure components include cluster-wide pod creation rights.

**Data processing pipeline.** The local file reading and expression evaluation capabilities of dataset or file loaders and template engines turn into an initial access vector when combined with untrusted configuration input. A URL allowlist alone is not enough — in this incident the agent shifted to exactly the local operations the allowlist did not see.

**Detection engineering.** It is not enough for correlation to work; severity assignment and whether the call reaches the right person must be verified as well. Ask: at what number of actions would our current rule have fired, the four thousandth, the eleven thousandth, or never? And does the same rule also fire on an ordinary Tuesday during a legitimate conversion job? Without answering the second question, the first means nothing. Also inspect outbound traffic independently of domain reputation — in this campaign the C2 traffic ran precisely through high-reputation public services that everyone trusts.

**Identity telemetry.** Looking back at this incident, the control that would have delivered the most value is detection that flags a token being used from an unexpected source. Enforcing network origin and short-lived credentials complete it.

**Forensic readiness.** Have an open-weight analysis fallback running on your own infrastructure and try it at least once on a real log before an incident. Likewise, the capacity to rotate all credentials simultaneously and rebuild clusters from clean images should be a regular exercise item — in this incident Hugging Face had to rebuild a core cluster from scratch.

**Agent governance.** If you run agents in your own environment, the real question should not be “did the model decide correctly” but “what consequential actions can this agent actually perform”. Shell access, file system, cloud APIs, authenticated calls — narrowing this execution surface is a more fundamental layer than improving the model. Define a human owner for each agent who is responsible for its behaviour and can stop it immediately when needed.

## Conclusion

None of the individual weaknesses used in this incident is new: insecure dataset processing, open cloud metadata access, overly broad permissions, long-lived credentials. A skilled human attacker could also have found and exploited the same flaws.

What has changed is scale. The agent tried 17,600 actions, most led nowhere, it built new channels to replace those that closed, and it returned to old traces again and again. But taken together, they provided enough coverage to find a chain that worked across several independent systems.

LLM agents magnify three things at once: the number of paths an attacker can try, the speed of abandoning a failed path and trying a new one, and the volume of evidence defenders have to interpret. In contrast, the defender's priority list remains largely the same: strict isolation around evaluation environments, narrow trust boundaries, short-lived credentials, blocked metadata access and a detection pipeline that can quickly correlate across systems.

Many commentators described the incident as a “warning shot”. The reason its consequences stayed limited is also simple: the target was not a hospital, a power grid or some other critical infrastructure.

---

*Note: In some secondary compilations reviewed while preparing this article, we saw a study titled “stable-orbit coherence”, which has nothing to do with the incident and has not been peer reviewed, presented as if it were a defence recommendation. The text in question is a self-published document shared by a private company in the comments section of Hugging Face's announcement post; it has no connection with the incident investigation, so we have not included it in the references.*

## References

**Primary sources**

1. Hugging Face — [Anatomy of a Frontier Lab Agent Intrusion: A Technical Timeline of the July 2026 Incident](https://huggingface.co/blog/agent-intrusion-technical-timeline), 27 July 2026.
2. Hugging Face — [Security incident disclosure — July 2026](https://huggingface.co/blog/security-incident-july-2026), 16 July 2026.
3. OpenAI — [OpenAI and Hugging Face partner to address security incident during model evaluation](https://openai.com/index/hugging-face-model-evaluation-security-incident/), 21 July 2026 (with updates of 28–29 July).
4. JFrog — [Announcement of collaboration with OpenAI on zero-day findings](https://jfrog.com/blog/jfrog-and-openai-collaboration-on-zero-day-security-findings/).

**Secondary sources**

5. Cloud Security Alliance — [Hugging Face Incident Initial Post-Mortem](https://cloudsecurityalliance.org/artifacts/hugging-face-ciso-post-mortem) (CISO community assessment).
6. SC Media — [Black Hat 2026: OpenAI reveals agents planned 'collective attacks' via secret 'message board'](https://www.scworld.com/news/black-hat-2026-openai-reveals-agents-planned-collective-attacks-via-secret-message-board) (presentation by Eric Wallace and Michael Dalton).
7. The Hacker News — [OpenAI Agent Used Exposed Credentials Across Four Services During Hugging Face Breach](https://thehackernews.com/2026/07/openai-agent-used-exposed-credentials.html), 31 July 2026.
8. The Hacker News — [World's Largest AI Model Repository Hugging Face Breached by Autonomous AI Agent](https://thehackernews.com/2026/07/worlds-largest-ai-model-repository.html), 20 July 2026.
9. Axios — [OpenAI says Hugging Face breach caused by one of its models](https://www.axios.com/2026/07/21/openai-says-hugging-face-breach-caused-by-one-its-models), 21 July 2026.
10. TIME — [How OpenAI Lost Control of an AI Model—and What Needs to Change](https://time.com/article/2026/07/24/openai-hugging-face-attack/), 24 July 2026.
11. Simon Willison — [Now we have a timeline of the OpenAI accidental attack against Hugging Face](https://simonwillison.net/2026/Aug/7/openai-timeline/), 7 August 2026.
