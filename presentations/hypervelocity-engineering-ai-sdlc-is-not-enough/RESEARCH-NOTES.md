## Hypervelocity Engineering research notes

Public evidence and claim limits for the Reveal.js presentation. The approved sequence is in [OUTLINE.md](./OUTLINE.md); speaker notes remain in `slide-meta.mjs`. Initial checks ran on 2026-10-29 and 2026-10-30. Issue #67 checks used HVE-Core commit `f425e943bf228052a23e6bc4810b5faef030314f` (2026-11-06). Issue #101 updates RPI, Design Thinking, and canvas guidance against [HVE-Core commit `27a844a1d8720c8c4e8ba1d49a687695dbdbfedd`](https://github.com/microsoft/hve-core/tree/27a844a1d8720c8c4e8ba1d49a687695dbdbfedd).

## Scope and source boundary

The leadership section presents HVE as an operating model. A small crew of experts works with the customer to test ideas, build changes, and act on feedback. FDE provides delivery context.

The HVE-Core starter guide explains the toolkit. The Apex Dynamics demo shows how to build a feature and check whether it solves the user's problem.

Private photos, transcripts, and the supplied internal-source research guide are for planning only. Do not publish those files, non-public quotations, internal customer figures, or local source paths. Public wording and original diagrams must rest on public evidence. Do not reproduce private slide designs.

Distinguish public source statements from presentation synthesis. The four-pillar structure and the concise HVE-to-FDE explanation are the presentation's framing, not a universal industry definition.

### Introduction talk track

Slides 1-16 use a short spoken narrative and separate reveal cues. The queue and assumption examples are teaching models, not measured customer results. The optional clip is a prompt for discussion, not evidence.

The public [FY27 skilling roadmap](https://partner.microsoft.com/en-us/blog/article/skilling-updates-2026-issue-7) places the Frontier Transformation Engineer journey in Microsoft's partner skilling focus. The [LevelUp journey](https://skillupwithlevelup.com/frontier) lists required HVE Framework assessment. These support wider backing, not adoption by every Microsoft team.

The public [Frontier Partner specialization requirements](https://partner.microsoft.com/en-us/partnership/specialization/frontier-partner) require five people to earn the Frontier Transformation Engineer badge. The requirement applies to organizations seeking that specialization. It is not a standalone HVE certification or a requirement for every Microsoft partner.

The public pages' HTML was checked because simplified text extraction omitted their detailed requirements. The talk does not depend on private learning material, internal strategy documents, assessment questions, or pass-score details.

## Narrative and scope

The deck presents HVE as an operating model for shared ownership, continuous value validation, reusable expertise, and expert-led AI support. It distinguishes AI-assisted delivery from an AI-powered product and keeps customer evidence, human judgment, and required assurance visible.

The 35-slide deck has an 18-minute leadership section (slides 1-16), a 10-minute HVE-Core starter guide (slides 17-21), a 20-minute demo (slides 22-27), and an untimed Appendix (slides 28-35). The demo uses the public [Apex Dynamics dashboard](https://github.com/AmieDD/Apex-Dynamics-Response-Systems). The Appendix keeps its seven earlier discussion slides.

### Use of the supplied guide

The initial brief sets the presentation's emphasis. A secondary research guide adds planning context on expert teams, customer co-creation, preparation, small increments, reuse, and feedback.

The guide cites internal material without public source links. Its customer descriptions include speculation. Its staffing and duration examples do not define a universal model. Its claim that information is shareable does not establish permission. Do not publish its customer stories, internal assets, figures, forecasts, or organizational details.

The primary onboarding material cited by the guide was not supplied directly. Do not state that this review independently verified its wording. Use the user's approved expert-amplification message and the public engineering sources for the public narrative.

Adopt these distinctions in the outline:

- Small and expert describes how the crew works; it is not a fixed headcount or a workforce-reduction target.
- AI across the lifecycle means useful assistance under expert direction, not a requirement to automate every task or put an LLM in the product.
- Reusable accelerators can carry reviewed expertise across roles. They need maintenance, task-specific adaptation, and suitable checks. Reuse does not prove that a business solution is ready for production.
- Short cycles aim to compress time from idea toward production; they do not guarantee a five-day production delivery or require a fixed sprint ceremony.
- Customer collaboration includes problem framing, validation, design choices, working increments, and acceptance, not only a final demonstration.
- Prototype scope and readiness must be explicit. Do not teach the guide's suggestion that security or compliance can simply be deferred until after prototyping.
- Readiness includes customer time, bounded scope, data, access, maintained foundations, and known dependencies. Make these conditions visible without turning them into a rigid engagement template.

The demo builds a plausible feature before using DT Coach to revisit the problem. This order demonstrates the gap between a feature check and a user check. In real work, bring in users when you frame the problem.

### Quantitative cautions

Do not claim that coding was universally the slowest part of delivery for 30 years. The source talk itself emphasizes substantial non-coding work. Explain the changed constraint without rewriting industry history. Likewise, "six sprints in a few hours" is not a verified public result or a comparison of equal production scope.

Agile and DevOps already support short feedback loops, shared ownership, and continuous delivery. They overlap with cloud adoption rather than following it in a fixed sequence. The problem is waiting and poor coordination in a specific implementation, not a requirement of Agile, DevOps, or a two-week planning period.

Preserve the whole-system and cumulative-error lessons without copying unsupported figures or incorrect arithmetic. Amdahl's law needs explicit workload assumptions for a numerical example. Multiplying stage success probabilities needs a defined success condition and suitable dependency assumptions. Neither calculation establishes real project performance.

Do not repeat a universal exponential context-cost claim, a guaranteed first-pass success claim, or the suggestion that passing tests proves production correctness. Explain relevant context, executable checks, and human review as controls, not guarantees.

## Public evidence map

| Topic | Supported use | Primary source |
|---|---|---|
| Microsoft FDE delivery model | Experts embedded with customers to co-design, deploy, and improve systems tied to business outcomes | [Microsoft Frontier Company](https://www.microsoft.com/en-us/frontier-company) |
| FDE teams and capability transfer | Multidisciplinary delivery, operational responsibility, co-engineering, and customer capability transfer; attribute as Microsoft's perspective | [Microsoft FDE perspective](https://commandline.microsoft.com/thinking-about-the-evolution-of-forward-deployed-engineers-over-the-last-24-months/) |
| Engineering fundamentals | Shared context, high quality, incremental customer value, and collective ownership | [ISE Engineering Fundamentals Playbook](https://microsoft.github.io/code-with-engineering-playbook/) |
| Code productivity versus delivery performance | DORA 2024 reports individual productivity benefits alongside delivery stability and throughput tradeoffs; use as a dated finding, not a universal causal rule | [DORA 2024 findings](https://dora.dev/research/2024/dora-report/) |
| Reusable production starts | Proven starting points for AI-driven development | [HVE Accelerators Hub](https://learn.microsoft.com/en-us/industry/playbook/) |
| Current HVE-Core toolkit | Agents, executable skills, instructions, and structured workflows; do not copy old prompt inventories | [HVE-Core documentation](https://microsoft.github.io/hve-core/docs/) |
| Toolkit limits and human judgment | Current README retains human responsibility and describes a rapidly changing framework to evaluate as patterns and learning, not a stable platform or production dependency | [HVE-Core README](https://github.com/microsoft/hve-core#readme) |
| Lifecycle and roles | Assistance across delivery stages and team responsibilities | [HVE guide](https://microsoft.github.io/hve-core/docs/hve-guide/) |
| Documented role paths | Role-specific entry points plus cross-role utilities, not a fixed team roster or complete business-wide coverage | [HVE-Core role index](https://github.com/microsoft/hve-core/blob/main/docs/hve-guide/roles/README.md) |
| CLI plugin behavior | Marketplace registration, installation, updates, discovery, and instruction-loading limits | [CLI plugin guide](https://microsoft.github.io/hve-core/docs/getting-started/methods/cli-plugins/) |
| Design Thinking | Three spaces, nine methods, DT Coach, and supported handoffs | [Design Thinking guide](https://microsoft.github.io/hve-core/docs/design-thinking/) |
| DT coaching and evidence | Nonlinear coaching; questions and reported material do not replace observation and conversation | [DT Coach](https://microsoft.github.io/hve-core/docs/design-thinking/dt-coach/), [Design research](https://microsoft.github.io/hve-core/docs/design-thinking/method-02-design-research/) |
| UX support | Use `/ux-design mode=artifact op=sketch-structure` for a screen structure sketch; review evidence gaps before accepting the design | [UX Design skill](https://github.com/microsoft/hve-core/blob/main/plugins/planning/skills/ux-design/SKILL.md) |
| Requirements support | BRD covers the business case and stakeholder needs; PRD covers product requirements and criteria | [BRD and PRD builders](https://microsoft.github.io/hve-core/docs/agents/project-planning/brd-prd-builders/) |
| Security support | Planner develops models and controls; Reviewer supports scoped audit, diff, and plan assessments with evidence limits | [Security planning](https://microsoft.github.io/hve-core/docs/agents/security/), [Security Reviewer](https://microsoft.github.io/hve-core/docs/reference/agents/security/security-reviewer/) |
| Product Responsible AI support | Planner scopes impacts and controls; Reviewer assesses supported frameworks while human acceptance stays open | [RAI planning](https://microsoft.github.io/hve-core/docs/agents/rai-planning/), [RAI Reviewer](https://microsoft.github.io/hve-core/docs/reference/agents/rai-planning/rai-reviewer/) |
| Work and data support | Read-only versus mutating backlog skills; role-based data workflows, not a full inventory | [Backlog](https://microsoft.github.io/hve-core/docs/agents/backlog/), [Data science guide](https://microsoft.github.io/hve-core/docs/hve-guide/roles/data-scientist/) |
| Local knowledge and maintenance | Add reviewed repository knowledge beside installed assets; retain owners, checks, updates, and retirement | [Customization](https://microsoft.github.io/hve-core/docs/customization/), [Team adoption](https://microsoft.github.io/hve-core/docs/customization/team-adoption/) |
| Handoff contract | Three exits, confidence markers, research entry, and return paths | [DT-to-RPI integration](https://microsoft.github.io/hve-core/docs/design-thinking/dt-rpi-integration/) |
| Handoff procedure | Generate and review artifacts before research; tutorial illustrates the implementation-space exit | [Handoff tutorial](https://microsoft.github.io/hve-core/docs/design-thinking/tutorial-handoff-to-rpi/) |
| RPI behavior | Evidence readiness, research, plan and critique, approved implementation, review, follow-up, and context management | [RPI workflow](https://microsoft.github.io/hve-core/docs/rpi/) |
| Responsible AI | Fairness, reliability and safety, privacy and security, inclusiveness, transparency, and accountability | [Microsoft Responsible AI](https://www.microsoft.com/ai/responsible-ai) |
| Delivery measurement | Throughput and instability measures interpreted at application or service level | [DORA metrics](https://dora.dev/guides/dora-metrics/) |

The FDE sources support the delivery relationship, not an exclusive claim that FDE requires this particular toolkit. The HVE-Core sources describe a current implementation, not a fixed platform that defines the method.

The ISE playbook and FDE perspective support an experience-based introduction. They do not show that ISE invented every practice or prove that this four-pillar grouping guarantees outcomes.

The public findings support the whole-system argument. They do not prove the full historical narrative, the independent effect of each pillar, or a necessary-and-sufficient formula. These remain teaching synthesis. HVE-Core can accelerate processes; that does not make it a production solution foundation. Installing it does not supply infrastructure, customer evidence, authority, or readiness.

The leadership measures track changed responsibilities and practices, not tool access alone. Identify an actual wait and its owner before seeking a change in participation, capacity, escalation, or policy. Some organizations already review quickly. The order-update illustration is not evidence of organizational transformation; no customer findings or measured results are asserted.

## Slide content boundaries

The approved outline is the source of truth for the four pillars and role examples. The pillar grouping is this presentation's teaching synthesis, not an external standard or a claim of complete toolkit coverage. Keep public source statements separate from illustrative examples.

## Current CLI plugin limits

The installation demo must follow the current CLI plugin guide rather than the old extension-first walkthrough:

- Register `microsoft/hve-core` as the marketplace and install `hve-core@hve-core`.
- The documented registration tracks `main`. It has no release gate or release attestation.
- Stable and PreRelease are VS Code extension channels, not CLI plugin channel choices.
- Marketplace catalog refresh and installed-plugin update are separate operations.
- Agents and skills are discoverable after installation.
- The current guide states that plugin instructions load through `applyTo`. Earlier explicit-reference-only wording in this deck was stale.
- VS Code picks up CLI-installed plugins. This does not establish support in every Copilot client or the desktop app. Use one route to avoid duplicate agents.
- New sessions pick up installed assets. Reload VS Code after instruction updates.
- The guide documents shell commands and the interactive `/plugin` entry point. Verify exact interactive marketplace syntax against the installed CLI during demo preparation.
- Distinguish direct phase skills from explicit custom-agent selection. Do not claim that a skill silently switches the CLI into an agent mode.

Installed CLI shell help confirms the plugin and marketplace command surface. The outline does not claim that installation or interactive marketplace behavior was rehearsed. Verify exact slash syntax before recording commands or screenshots.

## Apex demonstration and Design Thinking

The public Apex prototype includes a Signal Feed. The desired outcome is that an incoming dispatcher can identify updates that still need action before the next radio call.
The fictional [dispatcher interview](https://github.com/AmieDD/Apex-Dynamics-Response-Systems/blob/main/docs/pre-prototype/04-interview-sabien-arink.md) describes an assigned team that had not acknowledged and another waiting for route clearance.
The [fragmented-picture email](https://github.com/AmieDD/Apex-Dynamics-Response-Systems/blob/main/docs/pre-prototype/02-email-chain-fragmented-picture.md) distinguishes latest message from team-acknowledged state.

The screenshot on slide 24 shows the Signal Feed on the running [public mock dashboard](https://amiedd.github.io/Apex-Dynamics-Response-Systems/). The [Pages deployment revision](https://github.com/AmieDD/Apex-Dynamics-Response-Systems/tree/689b5d79f2617a2b5bf8a2a921be2df83af90a95) identifies its source. The build includes the cropped image and [MIT notice](./images/apex-signal-feed-license.txt).

The candidate feature is "Mark as read" plus "Unread only" in the existing [Signal Feed](https://github.com/AmieDD/Apex-Dynamics-Response-Systems/blob/main/src/components/SignalFeed.tsx). It is plausible, but reading an older unacknowledged assignment would hide it even though action remains outstanding.
The walkthrough fixture is synthetic and explicitly labelled; it is not an upstream event, real user research, or a validated solution.

All new requests, journeys, requirements, and artifact excerpts are illustrative. No interviews, WorkIQ queries, customer validation, specialist approval, or measured results were produced for this content task. WorkIQ would need a configured connector, permission, and an explicit request. Reported material is not direct observation.

The RPI exercise sets the scope and test criteria for one bounded feature. The DT Coach exercise asks what still needs to be learned from dispatchers. This teaching order does not require implementation before discovery.

Slide 21 shows a screen sketch request to the UX Design skill. It does not show a validated design. The product owner and domain experts must review the sketch and test it with users.

Use BRD Builder for business justification, objectives, and stakeholder needs. Use PRD Builder for features, measurable requirements, acceptance criteria, and exclusions. Neither document nor both documents are mandatory. The shown criterion still needs agreement on timing, authoritative source, failure behavior, and owner.

For a formal handoff outside this demo, all three DT exits enter `/rpi phase=research`: *Problem Statement Complete*, *Concept Validated*, and *Implementation Spec Ready*. Later exits supply more evidence; they do not bypass research. Preserve `validated`, `assumed`, `unknown`, and `conflicting` markers without inventing validation.

The Apex Dynamics demo reserves four minutes for DT Coach after RPI Review. It does not require an existing DT project or a formal DT-to-RPI handoff. In real work, return to DT when review or user feedback exposes an assumption.

## Current RPI behavior

- Assess whether the existing evidence is adequate before doing new research.
- Use the DT handoff as research input and investigate actual gaps. Do not discard it and recreate the same evidence.
- Planning records sequenced work, requirements, dependencies, acceptance criteria, and a critique disposition.
- Implementation follows approved work and records real changes and validation.
- Review compares the implementation evidence with requirements and decisions. Keep completed execution separate from acceptance.
- Follow-up routes defects, decisions, evidence gaps, and residual work to the correct next action.
- The current public entry is `/rpi`, with phase selectors `plan`, `implement`, `review`, `research`, and `full`; the standalone Plan command stops at approval.
- `/rpi phase=full mode=manual` coordinates the workflow and opens the RPI Workflow canvas when supported. Review uses fresh context by default.
- Files carry durable context. Recommend `/clear` between standalone phases in the same chat; pass the relevant artifact paths. The coordinated workflow can manage context itself, so manual resets are not required there. Do not repeat adequate research.
- The demo intentionally shows the full process. Do not imply every task must run every phase.

Use current `/rpi phase=...` syntax rather than old phase-command walkthroughs. Verify exact names, paths, and host behavior again during demo preparation.

The [GitHub Copilot app canvas guide](https://docs.github.com/en/copilot/how-tos/github-copilot-app/working-with-canvas-extensions) defines a canvas as a shared interactive surface in the right side panel. The [HVE-Core canvas catalog](https://microsoft.github.io/hve-core/docs/plugins/hve-core/#canvases) lists RPI Workflow, Code Review, and Session Log.

The [RPI canvas guide](https://microsoft.github.io/hve-core/docs/rpi/rpi-workflow-canvas/) documents how to read plans, inspect checks, and send decisions to the session. Slide 19 explains the panel. The demo can show it when the host supports it.

The [Code Review canvas guide](https://microsoft.github.io/hve-core/docs/agents/code-review/canvas/) and [Session Log source](https://github.com/microsoft/hve-core/blob/main/plugins/base/extensions/session-log/README.md) distinguish review feedback and recorded session inspection. The canvas never edits RPI's tracking files; the session does.

## Specialist and maintenance boundaries

Slide 21 shows a prompt for each of these skills:

- [Security](https://github.com/microsoft/hve-core/blob/main/plugins/trust-and-safety/skills/security/SKILL.md)
- [Backlog](https://github.com/microsoft/hve-core/blob/main/plugins/delivery/skills/backlog/SKILL.md)
- [UX Design](https://github.com/microsoft/hve-core/blob/main/plugins/planning/skills/ux-design/SKILL.md)
- [Accessibility](https://github.com/microsoft/hve-core/blob/main/plugins/trust-and-safety/skills/accessibility/SKILL.md)
- [Responsible AI](https://github.com/microsoft/hve-core/blob/main/plugins/trust-and-safety/skills/responsible-ai/SKILL.md)

The skills can route work to specialist agents. A security plan identifies risks and controls. It does not establish that a vulnerability exists. Report excluded, failed, skipped, and blocked checks.

Product RAI work depends on whether the product is an AI system or option. Using an AI coding assistant does not settle that question. Human acceptance and required independent assurance remain with qualified people.

Keep local instructions and domain skills beside the upstream plugin. Do not edit installed assets. Example: apply organizational security requirements alongside OWASP methods. Keep owners, source dates, access, checks, and retirement visible. Preserve useful spec-driven and other existing approaches. Detailed customization is outside this session.

## Content limits applied to the slide draft

- Remove the vibe-coding comparison. Explain delivery constraints without a caricature.
- Remove private customer savings figures and internal productivity, staffing, and AI-code percentages.
- Remove fixed tool inventory counts that do not help explain the method.
- Do not use prompt-to-context token ratios as measured model attention.
- Do not claim that context cost always grows exponentially.
- Do not present universal context-reset rules or arbitrary line-count thresholds for RPI.
- Avoid unsupported coding-time percentages. A delivery-flow illustration does not need a numerical claim.
- If an Amdahl's law example is added later, label its assumed workload fractions and calculate the complete system effect correctly.
- Do not describe tests or agent review as proof that every requirement or production risk is covered.
- Do not treat reuse, installation, a generated artifact, or a successful demo as a production-readiness guarantee.
- Remove the Marginalia and separate backlog demonstrations from the new main route.

The Reveal.js deck applies these limits. The original Slidev deck and its demo script are preserved separately and are not the runbook for this route.

## Responsible AI and measurement

Use Microsoft's six published Responsible AI principles accurately. Practical questions about intended use, transparency, risk controls, and operations are teaching aids, not replacement principles.

Select measures that test the desired outcome and expose the next delivery constraint:

| Dimension | Example measures |
|---|---|
| Value | User task success, business outcome, adoption, avoided cost |
| Speed | Idea to evidence, evidence to production, waiting time |
| Quality | Escaped defects, rework, reliability, maintainability |
| Trust | Security findings, control effectiveness, accountable review |
| Learning | Assumptions tested, decisions captured, starting points improved |
| Cost | Total task cost, operational cost, AI usage, and rework together |

AI usage and generated code volume are not success measures by themselves. DORA measures can support delivery analysis; do not replace them with a tool-adoption target. Apply them in the context of the application or service. Keep SPACE as an optional measurement framework, not a new HVE-specific metric set.

## Follow-up scope

Further refinement of the deeper HVE-Core section and speaker notes is tracked in separate issues. Recheck CLI plugin, Design Thinking Coach, and RPI behavior against the official documentation before demo rehearsal. Update the runbook when rehearsal or verified behavior changes its instructions.
