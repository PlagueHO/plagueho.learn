## Hypervelocity Engineering presentation outline

### Metadata

| Field | Value |
|---|---|
| Title | Hypervelocity Engineering - *Why adding AI to the SDLC is not enough* |
| Subtitle | Why adding AI to the SDLC is not enough |
| Presenter | Daniel Scott-Raynsford |
| Audience | Technical leaders, engineering managers, and senior engineers |
| Format | Introduction to HVE, HVE-Core starter guide, and a live Apex Dynamics demonstration |
| Content duration | 18 minutes Introduction to HVE + 10 minutes HVE-Core starter guide |
| Demo and Q&A duration | 20 minutes live demo; Q&A allocation not yet set |
| Status | Leadership retained; practical guide introduces the tools and the demo applies them to Apex Dynamics |

The 35-slide deck includes 16 leadership slides, five HVE-Core starter guide slides, six demo slides, and eight optional Appendix slides. The three leadership chapters stay within Section 1. The starter guide and the demo open with Section 2 and Section 3 dividers.

The independent Reveal.js deck implements this outline. The original [Slidev presentation](../hypervelocity-engineering/slides.md) remains unchanged.

The [slide-by-slide visual and animation plan](#slide-by-slide-visual-and-animation-plan) specifies where motion, a static visual, or a live artifact helps.

## Audience outcome

Attendees can explain why responsible AI coding and efficient token use are necessary but not sufficient. They can use the four pillars to organize teams around outcomes, improve decision and validation capacity, provide maintained production-ready starting points, and enable every role with suitable AI tools. They can plan a measured change in how work is owned and delivered, not merely a tool rollout.

The starter guide shows how to install the plugin, run an RPI change, question a feature request with Design Thinking, and prompt specialist skills. The demo builds an unread filter for the fictional Apex Dynamics dashboard, then returns to the dispatcher’s problem to test the feature choice.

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
| HVE-Core: A practical starter guide | 17-21 | 10 min |
| Putting it all together | 22-27 | 20 min |
| Appendix | 28-35 | Not scheduled |

The 48-minute plan includes the live demo. Unplanned Q&A is separate. `slide-meta.mjs` stores the allocations for scheduled slides. The speaker schedule starts the practitioner guide at 18 minutes and the demos at 28 minutes.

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

## Part B: HVE-Core: A practical starter guide

Five slides total 10 minutes. Start with installation. Explain how to build and check a known change, how to check the problem before choosing a change, and where to get specialist guidance.

| Slide | Title | Main message | Visual | Minutes |
|---|---|---|---|---:|
| 17 | HVE-Core: A practical starter guide | Open Section 2. | Section divider | 0.25 |
| 18 | Install HVE-Core | Register the marketplace and install All. Find `/rpi` and `/design-thinking` in a new session. Show examples from Core, Planning, Delivery, and Trust & Safety. | Selectable commands and short capability list | 2.25 |
| 19 | Build and check a change with RPI | Research unknowns, get plan approval, implement and test, then review. Show where to read plans and answer decisions in the Copilot app. | Four phase boxes with `/clear` for standalone phases | 3 |
| 20 | Design Thinking: Solve the right problem | Start `/design-thinking` with the user’s problem. Ask what would make the user’s task easier, then check it again after implementation. | One question and two points to ask it | 2 |
| 21 | Bring specialist guidance | Run specific skills before writing code and during implementation: security planning and review, backlog, UI and UX, accessibility, and Responsible AI. | Skill and example prompt beside each task | 2.5 |

Use the current [HVE-Core documentation](https://microsoft.github.io/hve-core/docs/) for capability names. Use the [CLI plugin guide](https://microsoft.github.io/hve-core/docs/getting-started/methods/cli-plugins/) for installation behavior. Explain that marketplace refresh and plugin update are separate actions.

### Principle-to-mechanism map

| Leadership requirement | Practical support to examine | What still needs people or other systems |
|---|---|---|
| A shared expert crew and customer decisions | Shared artifacts, explicit context, role-focused assistance, and review checkpoints | Team composition, customer participation, decision rights, and escalation |
| Continuous problem and value validation | DT Coach, evidence synthesis, confidence markers, and reviewed DT-to-RPI handoffs | Real user evidence, testable success criteria, and the decision to proceed or stop |
| Reusable accelerators | Owned instructions, domain skills, reviewed guidance, and executable checks beside the plugin | Current organizational knowledge, access rules, architecture, operational readiness, and solution-specific assurance |
| AI throughout delivery under expert direction | Research, planning, implementation, review, and follow-up workflows | Judgment, tradeoffs, specialist accountability, and customer acceptance |

## Part C: Putting it all together

Use the public [Apex Dynamics Response Systems](https://github.com/AmieDD/Apex-Dynamics-Response-Systems) repository for the demo. It is a fully mocked React Kaiju Defense Network dashboard.

The demonstration introduces one fictional Apex Dynamics case at its opening. [DEMO-SCRIPT.md](./DEMO-SCRIPT.md) holds the route, commands, prompts, and fallbacks.

The outcome is: an incoming dispatcher can identify updates that still need action before the next radio call. The fictional [dispatcher interview](https://github.com/AmieDD/Apex-Dynamics-Response-Systems/blob/main/docs/pre-prototype/04-interview-sabien-arink.md) describes a handoff where an assigned team had not acknowledged and another waited for route clearance.
The [fragmented-picture email](https://github.com/AmieDD/Apex-Dynamics-Response-Systems/blob/main/docs/pre-prototype/02-email-chain-fragmented-picture.md) distinguishes a latest message from a team-acknowledged state. Label this as fictional teaching evidence, not customer research or live validation.

The candidate feature is a plausible Signal Feed "Mark as read" and "Unread only" workflow. A user can clear the feed; it feels like being caught up. The demo deliberately tests that assumption: an older unacknowledged assignment disappears once read, even though it still needs action.
The feature can pass its own tests and still fail the handoff outcome. No action or acknowledgment is implied by read state; the baseline does not provide that state. The RPI prompt in the demo script requests a labelled synthetic example and controls to load and reset it. Rehearse it in a separate checkout for use as a fallback.

| Slide | Demo stage | Action | Evidence to show | Minutes |
|---|---|---|---|---:|
| 22 | Putting it all together | Introduce Section 3 and the dispatcher handoff. | Name the task: find updates that still need action before the next radio call. | 0.75 |
| 23 | 1. Install HVE-Core in Copilot | Switch to the terminal and show the install. Switch to Copilot and confirm the skills. | Runnable commands and actual session discovery. | 1.25 |
| 24 | 2. Run Apex Dynamics | Run `npm run dev`. Show the Signal Feed. | A real capture from the public mock dashboard, plus the running app during the demo. | 2 |
| 25 | 3. Build an unread filter with RPI | Use `/rpi phase=full mode=manual`. Read and approve the plan, show the diff and tests, then inspect the review. | Feature behavior and actual checks, or a labelled prepared fallback. | 10 |
| 26 | 4. Revisit the problem with DT Coach | Show the older assignment disappear in the synthetic walkthrough. Run `/design-thinking`. | Use a prompt about the user’s task and what to test, not a request to implement the next feature. | 4 |
| 27 | Test what the dispatcher needs | Propose a separate Needs action view as a hypothesis. | Compare the feature check with a dispatcher task. Name who will run that task with users. | 2 |

This teaching sequence uses RPI first and DT Coach after review. This is not a formal DT-to-RPI handoff. In real work, involve users before you choose a feature.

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

The live demo implements a bounded read-state feature. A human explicitly approves the plan as a learning experiment, not a production solution. If RPI identifies the gap, record it; do not pretend it missed it. The protected DT return makes the distinction between feature completion and outcome validation visible.

The demo uses `/rpi phase=full mode=manual` when the host supports it. The standalone route is `/rpi phase=research` when needed, `/rpi phase=plan`, `/rpi phase=implement` after explicit approval, and `/rpi phase=review`. Use `/clear` between standalone phases in the same chat and pass the relevant artifact paths.
The full workflow can manage context itself; manual clears are not required. Review uses fresh context by default; files carry decisions. Do not make every task execute every phase.

### Preparation still required

- Set the Q&A allocation. The demo has a 20 minute budget.
- Rehearse the whole flow twice and save labelled fallback artifacts for each live stage.
- Verify the CLI syntax and skill discovery on the presentation machine.
- Confirm the read-state feature and explicit approval in the generated plan before running `/rpi phase=implement`.
- Report the feature check results from the actual run or a labelled fallback.
- Use [DEMO-SCRIPT.md](./DEMO-SCRIPT.md) as the runbook. The original deck's demo script is not this route.

Marginalia, the memory-agent walkthrough, and the separate backlog demonstration are outside this route. Keep long prompts and output excerpts in presenter support or fallback material, not dense main-path slides.

## Q&A and emphasis

Use the Q&A to qualify the main story, not to turn every question into a main-path slide. These are paraphrased topics, not a record of private answers or a claim that all concerns were resolved.

| Question | Treatment |
|---|---|
| Must we replace our current development toolkit? | Slides 15 and 18: keep working methods and layer useful capabilities beside them |
| Does better AI remove the need for explicit context? | Slides 9 and 19: retain relevant evidence, source access, and recorded decisions |
| Who checks the growing volume of output? | Slides 13 and 21: risk-based checks, specialist review, independent assurance, and accountable humans |
| What happens when organizational approvals remain slow? | Slides 9 and 21: make waiting and decision ownership visible; a toolkit cannot supply authority |
| How do we keep capability after an engagement? | Slides 9 and 12: share practices and maintain artifacts under named ownership |
| Are toolkit instructions current and evaluated? | Slides 12 and 18: review changes and run checks; curation is not proof of fitness |
| How do we estimate or control AI cost? | Compare outcome, quality, waiting, rework, human effort, and total cost against a suitable baseline |
| Does the method apply beyond code or AI products? | Slide 13: discovery and operations can use the same delivery principles |
| Must we abandon Agile, DevOps, or two-week planning? | Slide 9: retain useful practices; let decisions, feedback, and releases happen when the work needs them |
| Does HVE reject AI SDLC approaches? | Slides 2 and 15: the issue is tool adoption without changed practices, not the label |

Keep private customer examples, unverified performance figures, predictions about model capabilities, and unresolved product comparisons out of the public story. Do not repeat mathematical errors or anecdotal results as general evidence.

## Visual direction

Use an independent light presentation with large left-aligned headings, restrained purple and warm accents, open diagrams, and a horizontal four-pillar model. The reference material informs topic emphasis, not copied layouts or artwork. Use original public wording and diagrams. Keep private reference images out of the repository.

The selected background is *E: Flowing blend*. It combines Mist's diffuse lavender, peach, and rose haze with Silk's pale ribbon bands and fine lines. Use it throughout with a quiet central content area and no automatic motion in the background. Keep the existing type, purple and warm accents, navigation, and 1280 x 720 canvas.

Flowing blend remains the default. Flowing dark and GitHub Octocat are optional themes in the presenter toolbar. GitHub Octocat uses a charcoal canvas, GitHub blue and purple with pink accents, and original branch artwork. It keeps the same slide content and branding.

The selected cover layout is *A: Wide title*. Use the full subtitle *Why adding AI to the SDLC is not enough* in plain type. Do not add a second subtitle, question, or scope line. Put Daniel Scott-Raynsford's GitHub photo beside his name and role, with the Microsoft logo above. Keep the business question and session scope in speaker notes.

Slides 2, 6, and 14 use the same quiet divider style with chapter labels. Slide 17 opens Section 2. Slide 22 opens Section 3 and adds the Apex Dynamics scenario below the title.

The top bar appears on content slides. Chapter dividers use the kicker instead.

The left side shows the presentation title. The right side shows the chapter name in Section 1 and the section title in Sections 2 and 3.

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
| Customer-and-crew learning loop | 7, 20, and 26-27 | Use the original user task to check the result after engineering. |
| Shared ownership and reviewed evidence | 9, 21, and 25-27 | Distinguish the question, evidence or artifact, responsible people, and decision. |
| Maintained starting points | 11-12 | Distinguish production foundations, local rules, expert maintenance, and required assurance. |
| Method, tools, and demonstration | 15 and 17-27 | Keep human commitments separate from tooling. Use command and prompt text to cue each live switch. |

### Introduction visual plan: slides 1-16

| Slides | Treatment |
|---|---|
| 1-5 | Keep the presenter cover and Chapter 1 divider before three-phase handoffs, assumption propagation, and the readiness backlog. Preserve replay, pause, and static views. |
| 6-8 | Keep the Chapter 2 divider, the short learning loop reveal, and the four pillar reveals. |
| 9-13 | Keep the pillar art. Give Design Thinking an optional clip with its customer evidence diagram. Keep the question visible without playback. |
| 14-16 | Keep the Chapter 3 divider, framework-to-toolkit comparison, and two-QR wrap. |

The Section 2 and 3 tables specify the visuals and live transitions. Keep command text selectable. Keep the Signal Feed screenshot local so it displays offline.

## Appendix: optional discussion slides

The Appendix follows the demo recap. Open it from the Sections menu when a question calls for more background or an example. These slides have no time allocation.

| Slide | Topic | Named route |
|---|---|---|
| 28 | Appendix divider | `#/appendix` |
| 29 | How responsibility changed across software delivery eras | `#/delivery-eras` |
| 30 | More output and the same delivery gaps | `#/agentic-cracks` |
| 31 | The order-tracking chatbot that still says Friday | `#/dashboard-request` |
| 32 | Expertise stays. Handoffs change. | `#/team-example` |
| 33 | Validate value, not just delivery | `#/design-example` |
| 34 | Context, checks, and expert judgment | `#/lifecycle-example` |
| 35 | HVE-Core support for the whole team | `#/team-support` |

## Evidence and publication policy

Use public sources and original wording for public content. Private photos, transcripts, and the supplied internal-source research guide are planning references only. Do not publish them, non-public quotations, internal customer figures, or their local file paths.

The supplied guide contains secondary interpretations, internal references without public links, and speculative case descriptions. Do not treat those as verified evidence. Do not adopt fixed delivery durations, staffing formulas, customer results, or the suggestion that security and compliance can simply wait until after a prototype.

The four-pillar framing is this presentation's methodology structure, not an external industry standard. Keep public source support separate from teaching synthesis. Do not turn private experience into general claims.

Use [RESEARCH-NOTES.md](./RESEARCH-NOTES.md) for the claim-to-source map and current technical limits. Do not use the demonstration as evidence of organization-wide delivery gains.

## Current status

Slides 1-16 introduce HVE, slides 17-21 cover HVE-Core, and slides 22-27 support the demo. Slides 28-35 are optional.

Issue #101 restructures the practitioner section and its speaker notes. Keep those changes out of the leadership section unless a later decision explicitly reopens it. The live rehearsal remains to be completed before delivery.
