## Hypervelocity Engineering presentation outline

### Metadata

| Field | Value |
|---|---|
| Title | Hypervelocity Engineering - *Why adding AI to the SDLC is not enough* |
| Subtitle | Why adding AI to the SDLC is not enough |
| Presenter | Daniel Scott-Raynsford |
| Audience | Technical leaders, engineering managers, and senior engineers |
| Format | Standalone leadership section, "Diving deeper into HVE-Core" practitioner section, then separate demos |
| Content duration | 18 minutes Introduction to HVE + 30 minutes Diving deeper into HVE-Core |
| Demo and Q&A duration | 30 minutes live demo; Q&A allocation not yet set |
| Status | Shortened leadership introduction; practitioner guide and demo route retained |

The 42-slide deck includes 16 leadership slides, 13 HVE-Core practitioner slides, five demo support slides, and eight optional Appendix slides. The leadership section has three chapters. The HVE-Core section starts with its own Chapter 1 divider.

The independent Reveal.js deck implements this outline. The original [Slidev presentation](../hypervelocity-engineering/slides.md) remains unchanged.

The [slide-by-slide visual and animation plan](#slide-by-slide-visual-and-animation-plan) specifies where motion, a static visual, or a live artifact helps.

## Audience outcome

Attendees can explain why responsible AI coding and efficient token use are necessary but not sufficient. They can use the four pillars to organize teams around outcomes, improve decision and validation capacity, provide maintained production-ready starting points, and enable every role with suitable AI tools. They can plan a measured change in how work is owned and delivered, not merely a tool rollout.

The practitioner section starts with CLI plugin installation and a first bounded RPI task. Attendees then learn which tools improve discovery, UX, requirements, and assurance. They leave with starter requests, durable artifacts, an adaptable workflow, and a way to maintain shared knowledge.

The demos connect problem understanding to a bounded implementation through one public teaching scenario.

## Narrative thesis

AI can help us write code faster. What needs to change across the business so customers get better outcomes sooner?

Keep two risks separate. Decisions, feedback, and release checks can lag behind finished code. And a team can build the wrong thing even when it ships on time. An unanswered business question can become a rule in production. Tests can confirm the rule works as written without confirming it was right. Later work can build on the same unchecked choice.

Use speed to learn and decide sooner. Keep the purposes of Agile ceremonies, but do not make routine decisions wait for the next meeting. Give a focused team clear decision rights and access to customers and experts.

Start suitable checks during design and repeat them when the work changes. Experts maintain reusable guidance and take on exceptions. People keep responsibility for decisions and required independent review.

HVE describes these practices, not a toolchain. HVE-Core is one way to get started. Keep the tools and workflows that already work.

## Learning objectives

1. Explain why AI adoption and code output alone establish neither customer value nor improved delivery.
1. Connect the four pillars to changed ownership, continuous value validation, distributed expertise, and one customer-and-engineering loop.
1. Identify leadership commitments for customer participation, decisions, specialist assurance, and retained customer capability.
1. Start with one team and one real outcome, and measure value, quality, waiting, rework, experience, and total cost instead of AI activity.
1. Install the CLI plugin, start one bounded RPI task, and find its saved evidence, plan, changes, and review.
1. Use DT/UX, requirements, and specialist support to improve inputs and decisions. Keep people accountable.
1. Extend shared organizational knowledge beside the plugin, keep it current, and contribute suitable improvements upstream.

## Section structure and timing

| Part | Slides | Duration |
|---|---|---:|
| Introduction to HVE | 1-16 | 18 min |
| Diving deeper into HVE-Core | 17-29 | 30 min |
| Demos | 30-34 | 30 min |
| Appendix | 35-42 | Not scheduled |

The 78-minute plan includes the live demo. Unplanned Q&A is separate. `slide-meta.mjs` stores the allocations for scheduled slides. The speaker schedule starts the practitioner guide at 18 minutes and the demos at 48 minutes.

The chapter bar marks the outcome gap on slides 2-5, how HVE changes the work on slides 6-13, and making it real on slides 14-16. The outcome question on slide 2 opens the first chapter before the handoffs animation.

## Four pillars

Use the same short names throughout. Explain the longer meaning once.

| Pillar | Meaning | Delivery constraint addressed |
|---|---|---|
| 1. Multidisciplinary teams | A focused team and customer co-own an outcome, decisions, and operation, with access to relevant expertise | Serial responsibility, lost context, and decisions between functions |
| 2. Design Thinking | Keep users involved; define the question, evidence, criteria, and decision owner before testing an option | Building convincing solutions before validating the need |
| 3. Reusable accelerators | Build, collect, share, and govern agents, Agent Skills, tools, and organizational knowledge across roles; review each adaptation | Repeated work, isolated expertise, stale guidance, and missing shared capability |
| 4. AI tooling | Enable every role and team with suitable tools, approved access, learning time, and expert review | Treating coding as the only activity that can improve |

These are connected parts of the operating model, not four HVE-Core feature groups. Customer collaboration and tight feedback loops connect all four; they are not an optional fifth tool. Team composition follows the problem. Keep the small, expert team emphasis without prescribing a headcount or a reduction target.

### Observable organizational and cultural changes

Use these changes throughout the examples. They are not a separate culture-change lecture.

| From | To | Why AI output is not enough |
|---|---|---|
| Functions complete separate contributions | The crew and customer co-own one outcome | More completed tasks cannot resolve conflicting goals or missing ownership |
| A request becomes a commitment to build | Evidence can change scope, solution, or the decision to continue | Faster implementation cannot validate the request |
| Specialists receive finished work to approve | Relevant expertise shapes work early, with required independent assurance retained | More output can increase the specialist queue rather than remove it |
| Feedback waits for a milestone | Customer representatives have time and authority to participate while choices remain cheap | A prototype cannot validate itself with users |
| Expertise stays with an individual or visiting crew | Customer engineers own maintained practices, artifacts, and decisions | Delivered software does not establish retained capability |
| Adoption is measured through tools or code volume | Each team baselines its own workflow, then measures value, quality, waiting, rework, experience, and total cost | Usage is evidence of adoption, not improvement |

Decision rights, protected customer time, and the outcome measures are audience-specific ways to apply the source themes. The transcript does not prescribe one delegation model, staffing formula, or governance design. Use the arrangement appropriate to the work and its risk.

## Source alignment and claim boundaries

The opening diagrams illustrate possible constraints. They do not measure productivity or prove that AI increases bad decisions. Some organizations already review quickly. Identify the local constraint before changing a process.

The learning loop is a model to try, not a fixed staffing formula or a guarantee of production readiness. A prototype can help the team make a decision. It does not replace operational preparation or required assurance.

Public support includes the [DORA 2024 findings](https://dora.dev/research/2024/dora-report/), the [Engineering Fundamentals Playbook](https://microsoft.github.io/code-with-engineering-playbook/), and the [HVE Accelerators Hub](https://learn.microsoft.com/en-us/industry/playbook/).

DORA reports individual productivity benefits alongside delivery tradeoffs. This supports separating code output from delivery performance; it does not prove a universal causal result.

The [current HVE-Core guidance](https://github.com/microsoft/hve-core#readme) retains human judgment and warns that its assets change. Its agents, skills, instructions, and workflows are practical examples of reusable accelerators across roles. They do not provision an application or guarantee its readiness. See [RESEARCH-NOTES.md](./RESEARCH-NOTES.md) for the evidence map.

## Part A: HVE leadership section

| Slide | Topic | Minutes | Talk track |
|---:|---|---:|---|
| 1 | Hypervelocity Engineering | 0.5 | Introduce the presenter and the shift to writing code faster. |
| 2 | Chapter 1: Are we delivering better outcomes? | 0.25 | Ask what has to change beyond engineering for customers to get better outcomes sooner. |
| 3 | Development got faster | 1.75 | Ask who got busier. At the queue reveal: “The kitchen got faster. Did anyone get dinner sooner?” Leave the analogy there. |
| 4 | Unanswered questions become business decisions in code | 1.5 | Trace one unchecked rule from an unavailable decision maker to passing tests and later features. |
| 5 | Production readiness falls behind | 1.25 | Explain why reviews that once kept up can fall behind even when everyone is working hard. |
| 6 | Better business outcomes | 0.5 | Separate getting work out sooner from making sure it is the right work. |
| 7 | The HVE learning loop | 1 | Shorten the time from question to evidence to decision. A loop turn need not be a release. |
| 8 | Four pillars | 0.75 | Introduce the four practices as changes that work together. |
| 9 | Multidisciplinary teams | 1.75 | Keep alignment close to the work. Name who can decide. Keep the purpose of ceremonies without waiting for the calendar. |
| 10 | Design Thinking | 2.5 | Use the optional Max Power clip and ask what would show that the fast option helps. Budget time for the clip and a short response. |
| 11 | Reusable accelerators | 1 | Start from proven foundations and expert guidance. Adapt both to local needs. |
| 12 | Maintain expert guidance | 1.25 | Name an owner and show why a reviewer that has never been reviewed is not a lasting accelerator. |
| 13 | AI throughout delivery and operations | 1.5 | Check earlier and check again when work changes. Feed evidence from use back into the next decision. |
| 14 | Make HVE real | 0.5 | Ask what the audience could have decided, learned, or checked sooner on a recent change. |
| 15 | Framework and toolkit | 0.75 | Keep durable practices as tools change. Use HVE-Core only if it helps. |
| 16 | HVE-Core is open source | 1.25 | Pick one workflow and one outcome. Show how reusable agents and skills can support several roles without replacing them. |

Speaker notes explain the observations and decisions behind the visuals. They keep seven `<click>` cues separate from spoken text: two on slide 3, one on slide 7, and four on slide 8. Leave time for reveals and responses. Use the on-slide question if the clip cannot play.

## Part B: Diving deeper into HVE-Core

The 13 slides total 30 minutes. This is our practical extension, not a reconstruction of the speakers' main presentation. Each slide answers a requirement established in Part A. Do not restart the session with a disconnected product introduction. Rehearse the shorter allocations before delivery.

| Slide | Title | Main message | Visual | Minutes |
|---|---|---|---|---:|
| 17 | HVE-Core: a practitioner's guide | Connect the introduction to four practical actions: install, try, inspect, and adapt. Put instructions on the next slide, not inside the hidden divider body. | Existing chapter-divider style | 0.5 |
| 18 | Install once. Find your tools. | Register the CLI marketplace, install the plugin, open a new session, and confirm discovery. Require Copilot CLI and authorized access. Plugin instructions load by `applyTo`; documented hosts are CLI and VS Code. | Two real commands and one discovery check | 2.5 |
| 19 | Start with one agreed task. | Select RPI Agent and give a bounded order-update request with agreed criteria. Explain Research, Plan, Implement, Review, follow-up, and their outputs. Reuse adequate evidence; not every task needs every phase. | Starter request above the existing RPI chain | 3.5 |
| 20 | Keep the evidence, not just the chat. | Inspect saved research, plan, changes, and review. Carry source, assumption, criterion, owner, and decision into later sessions. Shared knowledge can remain access-controlled. | Four artifact cards and a resume request | 2.25 |
| 21 | Choose support for the job. | Connect to AI tools for everyone and reusable accelerators. Give most attention to discovery/UX and Security/RAI. Briefly show backlog, data science, and utilities. Define agents, skills, instructions, and tools in notes. | Four concise need-to-capability rows | 1.75 |
| 22 | Improve the question with DT and UX. | DT Coach can support co-work, email questions, or supplied documents and permitted WorkIQ transcripts. Iterate discovery. UX/UI Designer turns evidence into a journey and states; people review the gaps. | Two starter requests with a clear evidence return path | 3.5 |
| 23 | Make the handoff inspectable. | BRD explains business justification; PRD records product requirements and criteria. Show optional documents beside a reviewed UX/DT handoff. Every official DT exit targets `rpi-research`; no mandatory BRD-plus-PRD pipeline. | Small artifact excerpts, confidence markers, and research target | 3.5 |
| 24 | Bring assurance into every stage. | Show Security Planner/Reviewer and RAI Planner/Reviewer with inputs, outputs, and expert decisions. Apply product RAI only where AI is in scope. Tests do not replace specialist review or acceptance. | Two specialist paths with evidence and owners | 2.5 |
| 25 | Follow one example, not one rule. | Connect evidence, DT/UX, optional requirements, reviewed handoff, RPI, assurance, acceptance, and feedback. Keep the chatbot an option, not an accepted decision. Check customer benefit and delivery cost without invented results. | One order-update route with a feedback loop | 3.5 |
| 26 | Add your knowledge beside the toolkit. | Layer organizational instructions and skills beside the plugin. Add local security requirements alongside OWASP. Keep existing spec-driven workflows and required governance. Do not edit installed upstream files. | Upstream and local assets joined by reviewed task context | 2.25 |
| 27 | Keep the toolkit and knowledge current. | Refresh the marketplace and update the installed plugin separately. Review upstream changes and local checks, then contribute suitable improvements. Owners update or retire organizational assets. | Two update commands and a maintenance loop | 1.75 |
| 28 | Explore HVE-Core. Apply HVE together. | Leave with one outcome, one bounded task, one saved handoff, and expert review. Retain the team pass, official documentation, role guides, and separate demo link. | Existing team pass; practical starter list in notes | 1.25 |
| 29 | From problem understanding to implementation | Explicitly switch to the fictional Apex Dynamics case. Keep install, DT Coach, short PRD with no BRD, and one bounded RPI pass. Name fallbacks and return paths. | Existing four demo stages | 1.25 |

Use the current [HVE-Core documentation](https://microsoft.github.io/hve-core/docs/) for capability names. Use the [CLI plugin guide](https://microsoft.github.io/hve-core/docs/getting-started/methods/cli-plugins/) for installation behavior. Explain that marketplace refresh and plugin update are separate actions.

### Principle-to-mechanism map

| Leadership requirement | Practical support to examine | What still needs people or other systems |
|---|---|---|
| A shared expert crew and customer decisions | Shared artifacts, explicit context, role-focused assistance, and review checkpoints | Team composition, customer participation, decision rights, and escalation |
| Continuous problem and value validation | DT Coach, evidence synthesis, confidence markers, and reviewed DT-to-RPI handoffs | Real user evidence, testable success criteria, and the decision to proceed or stop |
| Reusable accelerators | Owned instructions, domain skills, reviewed guidance, and executable checks beside the plugin | Current organizational knowledge, access rules, architecture, operational readiness, and solution-specific assurance |
| AI throughout delivery under expert direction | Research, planning, implementation, review, and follow-up workflows | Judgment, tradeoffs, specialist accountability, and customer acceptance |

End this section by returning to the same loop. The demo shows one pass with reviewed evidence and return paths. It does not prove that the organization has adopted all four pillars.

## Part C: separate demos

Use the public [Apex Dynamics Response Systems](https://github.com/PlagueHO/Apex-Dynamics-Response-Systems) repository for all five demo stages. It is a fully mocked React Kaiju Defense Network dashboard.

The practitioner section uses the order-update case. Slide 29 switches to the fictional Apex Dynamics demonstration. [DEMO-SCRIPT.md](./DEMO-SCRIPT.md) holds the demo route, commands, prompts, and fallbacks.

The demo scenario is the application's single-save decision. A coin flip picks the city that the AI agent saves, with no reason given. The demo asks who can defend that choice. It uses the fictional stakeholder documents in the repository as evidence. Label them as teaching material, not customer research, new interviews, or live user validation.

The route is a 30 minute pass: install, DT Coach, PRD Builder with no BRD, then one bounded RPI phase. A BRD is the right artifact when a business case is needed. The demo skips it to save time.

| Slide | Demo stage | Action | Evidence to show |
|---|---|---|---|
| 30 | Install HVE-Core through the CLI marketplace | Register `microsoft/hve-core`, install `hve-core@hve-core`, and confirm DT Coach, PRD Builder, and the RPI skills load. Recommend this route even for VS Code users. | Discoverable capabilities and the limits of plugin instruction loading |
| 31 | Understand the problem with DT Coach | Start a project in plain language. Run two short rounds: who relies on the decision, then the stakeholder evidence in the repository. Stop at Method 3. | Reviewed problem statement, stakeholders, and open gaps |
| 32 | Hand off, then write a short PRD | Ask for the Problem Statement Complete handoff and review it. Run PRD Builder from the handoff with no BRD. | Confidence markers, marked gaps, and a PRD with scope, success criteria, and exclusions |
| 33 | Follow the RPI process | Research, plan with an approval point, implement the first phase only, then review. Run `/clear` between stages. Name what phase two still needs. | Traceable artifacts, actual diff and test results, and open work |
| 34 | What did the evidence establish? | Return to the opening question and pillars. Explain what was checked and what still needs a decision. Separate demonstrated process support from unproven customer validation, organizational adoption, production readiness, and delivery gains. | Practical evidence, limits, and next decisions; no transformation or readiness guarantee |

The [handoff tutorial](https://microsoft.github.io/hve-core/docs/design-thinking/tutorial-handoff-to-rpi/) illustrates the later implementation-space exit. Use the [integration reference](https://microsoft.github.io/hve-core/docs/design-thinking/dt-rpi-integration/) for the selected Methods 1-3 exit. Do not imply that concept validation, prototype testing, or Methods 4-9 have occurred.

The handoff enters PRD Builder and then research with broad questions about the design. It does not authorize production implementation. If research invalidates the framing, return to DT rather than force progress.

Show this route as one pass through the continuous HVE loop, not a one-way delivery pipeline. Pause at the problem statement, the PRD, and the plan approval. Do not invent live customer validation. Return new evidence to the next problem or plan.

### Installation demonstration

Recommend the Copilot CLI marketplace route. The current guide states that VS Code picks up plugins installed through CLI. It does not establish the behavior of every Copilot client or the desktop app.

Use one installation route to avoid duplicate agents. Open a new session to confirm discovery. Verify the intended host on the demo machine. Do not direct attendees to install the VS Code extension.

Verify the exact `/plugin marketplace` syntax against the installed CLI help during preparation. Do not assume shell and slash commands have identical syntax. The shell equivalents are:

```text
copilot plugin marketplace add microsoft/hve-core
copilot plugin install hve-core@hve-core
```

The documented registration tracks `main`, without a release gate or release attestation. Do not describe it as a stable release. Plugin instructions load by `applyTo` patterns. Refreshing the marketplace and updating the installed plugin are separate actions; reload VS Code after updates that change instructions.

### RPI demonstration

Follow the current [RPI guide](https://microsoft.github.io/hve-core/docs/rpi/). Explain research readiness, planning and critique, approved implementation, review, and follow-up. Reuse adequate evidence instead of repeating research.

The live demo implements the first plan phase only. Phase two is a human confirm or override gate. It stays open and is named in the recap. This demonstration deliberately shows the full process.

The demo runs `/clear` between the research, plan, implement, and review stages so that each stage reads the previous artifact, not the chat history. This is a demo choice, not a universal reset rule. Do not make every task execute every lifecycle stage.

### Preparation still required

- Set the Q&A allocation. The demo has a 30 minute budget.
- Rehearse the whole flow twice and save labelled fallback artifacts for each live stage.
- Verify the CLI syntax, the plugin contents, the agent names, and the cross-tool install claim.
- Confirm the phase ID in the generated plan before running `rpi-implement`.
- Fill the recap callouts from the rehearsal or the actual run.
- Use [DEMO-SCRIPT.md](./DEMO-SCRIPT.md) as the runbook. The original deck's demo script is not this route.

Marginalia, the memory-agent walkthrough, and the separate backlog demonstration are outside this route. Keep long prompts and output excerpts in presenter support or fallback material, not dense main-path slides.

## Q&A and emphasis

Use the Q&A to qualify the main story, not to turn every question into a main-path slide. These are paraphrased topics, not a record of private answers or a claim that all concerns were resolved.

| Question | Treatment |
|---|---|
| Must we replace our current development toolkit? | Slides 15 and 26: keep working methods and layer useful capabilities beside them |
| Does better AI remove the need for explicit context? | Slides 9 and 20: retain relevant evidence, source access, and recorded decisions |
| Who checks the growing volume of output? | Slides 13 and 24: risk-based checks, specialist review, independent assurance, and accountable humans |
| What happens when organizational approvals remain slow? | Slides 9 and 25: make waiting and decision ownership visible; a toolkit cannot supply authority |
| How do we keep capability after an engagement? | Slides 9, 12, and 26: share practices and maintain artifacts under named ownership |
| Are toolkit instructions current and evaluated? | Slides 12 and 27: review changes and run checks; curation is not proof of fitness |
| How do we estimate or control AI cost? | Slide 25: compare outcome, quality, waiting, rework, human effort, and total cost against a suitable baseline |
| Does the method apply beyond code or AI products? | Slide 13: discovery and operations can use the same delivery principles |
| Must we abandon Agile, DevOps, or two-week planning? | Slide 9: retain useful practices; let decisions, feedback, and releases happen when the work needs them |
| Does HVE reject AI SDLC approaches? | Slides 2 and 15: the issue is tool adoption without changed practices, not the label |

Keep private customer examples, unverified performance figures, predictions about model capabilities, and unresolved product comparisons out of the public story. Do not repeat mathematical errors or anecdotal results as general evidence.

## Visual direction

Use an independent light presentation with large left-aligned headings, restrained purple and warm accents, open diagrams, and a horizontal four-pillar model. The reference material informs topic emphasis, not copied layouts or artwork. Use original public wording and diagrams. Keep private reference images out of the repository.

The selected background is *E: Flowing blend*. It combines Mist's diffuse lavender, peach, and rose haze with Silk's pale ribbon bands and fine lines. Use it throughout with a quiet central content area and no automatic motion in the background. Keep the existing type, purple and warm accents, navigation, and 1280 x 720 canvas.

The selected cover layout is *A: Wide title*. Use the full subtitle *Why adding AI to the SDLC is not enough* in plain type. Do not add a second subtitle, question, or scope line. Put Daniel Scott-Raynsford's GitHub photo beside his name and role, with the Microsoft logo above. Keep the business question and session scope in speaker notes.

Slides 2, 6, and 14 use the same quiet divider style. Each has a chapter kicker and three progress marks above a centered title. Keep the warm emphasis on better outcomes and better business outcomes. Omit the usual header, footer, and body content.

The top bar appears on content slides. Chapter dividers use the kicker instead.

The left side shows the title *Hypervelocity Engineering • Why adding AI to the SDLC is not enough*. The right side shows the part label in the same font, slightly smaller than before. On leadership slides the label names the chapter ("Chapter n of 3" and the chapter name) with three progress marks. In the deeper section it reads "Diving deeper into HVE-Core". In the demos it reads "Demos".

Slide 16 keeps two QR cards beside three short facts. The codes link to the HVE-Core repository and the documentation site, and each card prints its address. Links support the deeper section and a pause for questions.

The handoffs slide keeps the warm key phrases in its changing caption. Keep the caption readable and show the full message in reduced-motion and print views.

Slide 8 shows four unnumbered structural pillars. Slides 9-13 use a decorative bottom-left numeral, hidden from assistive technology. The two accelerator slides share the same number.

- Use one clear message per slide and consistent markers for the four pillars.
- Start the first chapter with the outcome question, then show the three working loops on slide 3. Shrink and accelerate implementation, then expose unchanged handoffs and waits. Later introduce the shared customer-and-crew loop.
- Reuse that loop when explaining HVE, the combined pillars, leadership action, the practical bridge, and the demo recap.
- Put the customer inside the loop, not at the end of a one-way pipeline.
- Explain flow, evidence, relationships, and decision ownership with diagrams.
- Make shared ownership, customer participation, distributed expertise, and retained capability visible inside the pillar examples.
- Contrast code output with a useful customer outcome; show an observed constraint and its owner before proposing organizational action.
- Separate leadership, the deeper HVE-Core section, and demos visually.
- Prefer short labels and readable type over dense lists and repeated card grids.
- Use progressive reveals only to explain sequence.
- Keep essential content understandable without color, hover, motion, or audio.
- Use a 1280 x 720 canvas, accessible section links, speaker notes, keyboard controls, overview, and print support.

Retain useful foundation, lifecycle, continuous-loop, and quality visuals. Remove the vibe-coding comparison, duplicate narratives, decorative interface emoji, unsupported attention percentages, fixed staffing ratios, private impact figures, and retired commands.

## Slide-by-slide visual and animation plan

Use motion when a change in state helps explain the idea. Do not add a diagram merely to fill space.

### Treatment rules

| Decision | Required treatment |
|---|---|
| Animated diagram | A diagram is needed, and a change of state helps explain cause, sequence, or a return path. Use the specified presenter-controlled build. |
| Static diagram | A relationship, structure, or comparison needs a diagram. Show it at once; motion would add steps without adding meaning. |
| Static visual | No diagram or animation is needed. Use the specified illustration, typography, or evidence table. |
| Live demo | No added explanatory diagram or animation is needed. The real interaction and reviewed artifact supply the evidence. |

Prefer a simple reveal to a complex morph. The handoffs slide uses bounded sweeping arcs with replay and pause controls. Each phase has at most six seconds of motion. Do not add unbounded loops or decorative transitions.

All builds fit within the current slide allocations; they do not add speaking time. Static slides provide pauses between explanations. Keep labels short and place qualifications in speaker notes. The detailed tables below are production instructions, not text to copy onto slides.

Every animated diagram needs an explicit static version for reduced-motion viewing and print. Where the argument depends on a change, show labelled before-and-after panels or numbered states. Do not export overlapping states or hide the earlier evidence. Do not merely freeze an incomplete build.

Use labels, arrowheads, line styles, and position as well as color. Keep the meaning clear without motion. Provide a short text description for each diagram. Presenters must be able to reveal or show the complete argument without waiting for an effect.

Label conceptual delivery flows as illustrative and not to scale. Do not encode invented durations, productivity gains, or measured results in bar lengths, charts, check marks, or animation speed. Label proposed decisions and teaching evidence. An animated step is not evidence that the work occurred.

### Reusable visual threads

Reuse these compositions rather than introduce a new visual language on every slide. Keep matching labels and positions where comparison matters. Reuse does not mean repeating the same animation.

| Visual thread | Slides | Continuity requirement |
|---|---|---|
| Delivery work and waiting | 3-5 and 7 | Show the speed gap, one rule spreading, and separate features waiting. The learning loop is the response. Retain required assurance. |
| Customer-and-crew learning loop | 7, 25, and 34 | Use the clockwise reading order: idea, validation, engineering, feedback. Supporting functions are not serial gates. |
| Shared ownership and reviewed evidence | 9 and 19-24 | Distinguish the question, evidence or artifact, responsible people, and decision. |
| Maintained starting points | 11-12 | Distinguish production foundations, local rules, expert maintenance, and required assurance. |
| Delivery measurement | 25 | Compare outcomes against the team's own baseline. Include human effort and AI cost. |
| Method, tools, and demonstration route | 15, 17-18, and 28-33 | Keep human commitments separate from optional tooling. The demo route marker is navigation. |

### Introduction visual plan: slides 1-16

| Slides | Treatment |
|---|---|
| 1-5 | Keep the presenter cover and Chapter 1 divider before three-phase handoffs, assumption propagation, and the readiness backlog. Preserve replay, pause, and static views. |
| 6-8 | Keep the Chapter 2 divider, the short learning loop reveal, and the four pillar reveals. |
| 9-13 | Keep the pillar art. Give Design Thinking an optional clip with its customer evidence diagram. Keep the question visible without playback. |
| 14-16 | Keep the Chapter 3 divider, framework-to-toolkit comparison, and two-QR wrap. |

### Deeper section visual plan: slides 17-29

| Slide | Decision and reason | Required composition | Build and static treatment |
|---|---|---|---|
| 17 | Static divider | Practitioner's guide title in the established divider style; no hidden body instructions | Complete in overview and print |
| 18 | Static command panel | Two install commands, prerequisites, and a new-session discovery check; no simulated success | Commands remain selectable text |
| 19 | Static starter request and RPI chain | Four phases with artifacts and human checkpoints; an illustrative bounded request | Full flow, no mandatory phase or reset claim |
| 20 | Static artifact map | Four saved-file roles and a resume request; source, access, owner, and freshness remain visible | No real private files or fabricated evidence |
| 21 | Static capability map | Four need-to-tool rows, with focus on DT/UX and Security/RAI; supporting capabilities stay brief | No fixed asset count or full inventory |
| 22 | Static two-panel prompt pair | DT Coach and UX/UI Designer requests for the order-update case; human-supplied evidence and gaps | Explicitly illustrative; no invented interviews |
| 23 | Static artifact excerpts | BRD/PRD distinction, UX recovery state, source and confidence labels, reviewed handoff to research | No compulsory document chain or implied approval |
| 24 | Static parallel assurance paths | Security and AI-system RAI inputs, planner/reviewer outputs, and expert decision owners | Continuous support; no automatic certification |
| 25 | Static worked loop | Evidence -> DT/UX -> requirements -> reviewed handoff -> RPI -> acceptance -> feedback | One example, not a universal process; no invented metrics |
| 26 | Static upstream/local comparison | Plugin beside organizational instructions, knowledge, and domain skills; owner/check/update loop | Solid shaded panels; no installed-file edits |
| 27 | Static update panel | Marketplace refresh and plugin update commands; review, check, share, maintain | No stable-release or automatic-compatibility promise |
| 28 | Existing team pass | Documentation, role guide, one team/outcome, and demo/pause routes; practical checklist in notes | No adoption or readiness guarantee |
| 29 | Existing demo route | Clearly named Apex Dynamics transition and four demo stages | Separate fictional case; same demo behavior |

### Demo visual plan: slides 30-34

| Slide | Decision and reason | Required composition | Build and static treatment |
|---|---|---|---|
| 30 | Live demo. Real discovery and installation are clearer than a second diagram of the steps. | Full-size CLI view and the small route marker from slide 29. Show the marketplace registration, the plugin install, and capability discovery. Keep the recommended-route note short and visible. | No added diagram or animation. If the live path fails, use clearly labelled prepared capture and output. Do not present the capture as a successful live install. |
| 31 | Live demo. Reviewing the evidence and framing is the visual explanation. | DT Coach interaction for two short rounds. Show the coin-flip quote and the stakeholder evidence one at a time. Keep source labels and open gaps visible. | No added diagram or animation. The route marker shows the current stage. The stakeholder documents are fictional teaching material, not new interviews or live customer validation. |
| 32 | Live demo. The actual handoff and PRD show what carries forward better than an animated file transfer. | Readable Problem Statement Complete handoff beside the PRD Builder entry. Inspect confidence markers and marked gaps. Show the PRD scope, success criteria, and exclusions. | No added diagram or animation. Use a labelled prepared handoff or PRD if needed. Do not animate a transfer or show acceptance ticks before the real review. |
| 33 | Live demo. The artifact and checks, not a progress animation, establish what happened. | Show one current RPI artifact or check result at a time. Make the plan approval, the phase one diff, the test results, the review findings, and the open phase two readable. The chain shows a `/clear` command on each hop between stages. | Static `/clear` connectors on the RPI chain. No added animation. Show actual results and failures. Label fallback artifacts and incomplete work; do not run a simulated success sequence behind the live tool. |
| 34 | Static diagram. Return to the opening model while keeping demonstrated evidence and unproven claims distinct. | Reuse the customer-and-crew loop. Attach a few concise evidence callouts from the actual demonstration and a separate remaining-decisions area. Leave customer validation, organizational adoption, production readiness, and delivery gains unproven unless evidence establishes them. | No animation. Keep evidence and limits visible together for questions. Fill callouts only after rehearsal or the actual run; do not use decorative completion ticks. |

## Appendix: optional discussion slides

The Appendix follows the demo recap. Open it from the Sections menu when a question calls for more background or an example. These slides have no time allocation.

| Slide | Topic | Named route |
|---|---|---|
| 35 | Appendix divider | `#/appendix` |
| 36 | How responsibility changed across software delivery eras | `#/delivery-eras` |
| 37 | More output and the same delivery gaps | `#/agentic-cracks` |
| 38 | The order-tracking chatbot that still says Friday | `#/dashboard-request` |
| 39 | Expertise stays. Handoffs change. | `#/team-example` |
| 40 | Validate value, not just delivery | `#/design-example` |
| 41 | Context, checks, and expert judgment | `#/lifecycle-example` |
| 42 | HVE-Core support for the whole team | `#/team-support` |

## Evidence and publication policy

Use public sources and original wording for public content. Private photos, transcripts, and the supplied internal-source research guide are planning references only. Do not publish them, non-public quotations, internal customer figures, or their local file paths.

The supplied guide contains secondary interpretations, internal references without public links, and speculative case descriptions. Do not treat those as verified evidence. Do not adopt fixed delivery durations, staffing formulas, customer results, or the suggestion that security and compliance can simply wait until after a prototype.

The four-pillar framing is this presentation's methodology structure, not an external industry standard. Keep public source support separate from teaching synthesis. Do not turn private experience into general claims.

Use [RESEARCH-NOTES.md](./RESEARCH-NOTES.md) for the claim-to-source map and current technical limits. Do not use the demonstration as evidence of organization-wide delivery gains.

## Current status

Slides 1-16 introduce HVE, slides 17-29 cover HVE-Core, and slides 30-34 support the demos. Slides 35-42 are optional.

Issue #67 restructures the practitioner section and its speaker notes. Keep those changes out of the leadership section unless a later decision explicitly reopens it. Live demo rehearsal and runbook preparation remain separate from this presentation issue.
