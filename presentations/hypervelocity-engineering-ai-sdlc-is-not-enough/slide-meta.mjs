// Slide copy: titles, speaker notes, source keys, wave presets, and timings.
// Slide bodies and diagrams live in slides.mjs.

export const slideMeta = [
  {
    id: 'hve', part: 'leadership', minutes: 0.5, className: 'opening', wave: 'cover-cradle',
    title: 'Hypervelocity Engineering<em>Why adding AI to the SDLC is not enough</em>',
    notes: `Kia ora. I'm Daniel, a recovering software engineer. I spend a lot of time talking to teams about how they build software with AI. We often start with tools and tokens. Fair questions. But say we get really good at writing code faster.`,
    sources: ['engineering', 'fde'],
  },
  {
    id: 'outcomes-question', part: 'leadership', chapter: 1, minutes: 0.25,
    className: 'section-divider', wave: 'center-halo',
    title: 'We’re delivering code faster. Are we delivering <strong>better outcomes?</strong>',
    notes: `What needs to change across the rest of the business so customers get better outcomes sooner? More and faster do not necessarily mean better. Let's see where work waits.`,
    sources: ['engineering', 'dora'],
  },
  {
    id: 'handoffs', part: 'leadership', minutes: 1.75, className: 'cadence-slide', wave: 'split-diagonal',
    title: 'Development got faster.<br><em>The operating model did not.</em>',
    notes: `Coding just got faster. Who got busier?
A lot of the way we work made sense when we knew implementation would take a while. We'd agree the work, give it to engineering, and come back when there was something to review. There was time to line people up.
<click>
Now a team can be on to the next change before anyone answers a question about the last one. We haven't made it any easier to get time with the customer or get a decision from the person who owns it.
<click>
The kitchen got faster. Did anyone get dinner sooner?
That's the bit I want us to notice. We can get faster at our part and leave the customer waiting just as long. And waiting isn't the only thing that can go wrong.`,
    sources: ['engineering', 'dora'],
  },
  {
    id: 'feedback-window', part: 'leadership', minutes: 1.5, wave: 'split-diagonal',
    title: 'Unanswered questions become<br><em>business decisions in code.</em>',
    notes: `Think about a question like, "Who gets to make an exception to this policy?" An engineer can decide how to implement an exception. That's not the same as deciding who can grant one.
If the person who owns that decision isn't available, the agent can make a plausible guess and keep going. The tests can pass because they test the rule we wrote, not the rule the business wanted. If it ships, the next feature can treat that guess as settled policy.
The guess might even be right. The problem is that nobody checked it before other work started to depend on it. Speed makes that worth catching early.`,
    sources: ['engineering', 'fde'],
  },
  {
    id: 'production-early', part: 'leadership', minutes: 1.25, wave: 'stream-progression',
    title: 'Features arrive faster.<br><em>Production readiness falls behind.</em>',
    notes: `Say you used to get security involved after a few Sprints. That might have worked when a few Sprints meant one substantial feature to review. If more work reaches them in the same time, they don't suddenly have more hours to give you.
Meanwhile the team has moved on. A late finding can send people back to change work they thought was finished. The answer isn't to tell the reviewers to hurry up, or to skip the review. It's to work out what we could have checked while the design was still easy to change.`,
    sources: ['engineering', 'accelerators'],
  },
  {
    id: 'outcomes-response', part: 'leadership', chapter: 2, minutes: 0.5,
    className: 'section-divider', wave: 'center-halo',
    title: 'From faster code delivery to <strong>better business outcomes.</strong>',
    notes: `There are two jobs here. Get useful changes to people sooner, and make sure what we're sending is actually useful. We don't fix one by ignoring the other. What if we used some of that speed to get a better answer before we built more?`,
    sources: ['engineering', 'dora'],
  },
  {
    id: 'hve-model', part: 'leadership', minutes: 1, wave: 'center-halo',
    title: 'Hypervelocity Engineering<br><em>How we change the delivery operating model</em>',
    notes: `When a request moves from one team to the next, a small question can make the whole trip back. By the time the answer arrives, it can be expensive to act on.
<click>
I'd rather keep the customer and the people doing the work close enough to learn together. Sometimes the fastest useful thing we can do is put a rough idea in front of someone and find out why it won't help.
A turn can end with a decision, not a release. That's still progress. You haven't skipped a check. You've made it easier to act on what you learn.`,
    sources: ['engineering', 'fde'],
  },
  {
    id: 'constraints-pillars', part: 'leadership', minutes: 0.75, wave: 'split-diagonal',
    title: 'Four pillars address<br><em>the challenges exposed by AI-accelerated delivery.</em>',
    notes: `None of this throws out good engineering. The point is to make these practices work together.
<click>
Get the people who can decide closer to the work.
<click>
Give them a way to check that the work is worth doing.
<click>
Let them start with expertise they don't have to build from scratch.
<click>
And give the rest of the team the same chance to speed up as engineering.`,
    sources: ['engineering', 'fde', 'accelerators'],
  },
  {
    id: 'teams', part: 'leadership', minutes: 1.75, wave: 'cover-cradle',
    title: 'Pillar 1: Multidisciplinary teams.<br><em>Shared work, clear decisions.</em>',
    notes: `When I say a small multidisciplinary team, I don't mean everybody has to be an expert in everything. I mean the people who share an outcome can stay aligned without putting every change in front of a room full of people.
Name who can decide. When a choice comes up, give that person the question, the evidence, and the options. Get help from a specialist if the team can't answer it. Don't leave it to whoever happens to be writing the code.
I still want planning, coordination, and a chance to inspect what we made. But if work can change this afternoon, why should the decision wait for the next stand-up, Sprint Review, or planning meeting? Keep those purposes. Bring the relevant people together when there's something to decide. That doesn't mean every change needs a meeting or that every release needs a new Sprint.`,
    sources: ['engineering', 'fde', 'scrum'],
  },
  {
    id: 'design-thinking', part: 'leadership', minutes: 2.5, wave: 'center-halo',
    title: 'Pillar 2: Design Thinking. <em>Validate value throughout.</em>',
    notes: `Have you ever heard a proposed solution and thought, "We could build that this afternoon"? That's a good moment to stop and ask a question.
[Optional: Open the Max Power clip and select Play. If unavailable, go straight to the question.]
What would show that the fast option helps the customer?
We could build a hundred proofs of concept. Who's going to look at all of them? What will they compare? If we don't know what we're trying to learn, we've just moved work from the people building to the people evaluating it.
I want everybody on the team thinking about that, not just design and product. Agree on the smallest thing that could change our minds. Get it in front of the people who need it. If we learn the idea won't help, finding that out sooner is a win.`,
    sources: ['dt', 'engineering', 'designcouncil', 'maxpower'],
  },
  {
    id: 'accelerators', part: 'leadership', minutes: 1, wave: 'center-halo',
    title: 'Pillar 3: Reusable accelerators.<br><em>Broader capability for every team.</em>',
    notes: `Teams shouldn't have to rebuild identity, deployment, or monitoring every time. The same goes for how to check a design or write a useful runbook. Give people a starting point for both.
A security skill off the shelf won't know a bank's controls. And a team working on payments may need different checks from the team handling support tickets. Start with what works. Add the organization's rules, then check what this particular team needs.`,
    sources: ['accelerators', 'guide', 'roles'],
  },
  {
    id: 'accelerator-example', part: 'leadership', minutes: 1.25, wave: 'split-diagonal',
    title: 'Reusable expertise needs<br><em>someone to keep it current.</em>',
    notes: `My favourite imaginary label is "Security reviewer. Last reviewed: never." Would you put that in charge of your release?
Writing a skill is the first job. A named expert has to own its sources and check that it still gives sound advice. When a standard changes or a team finds a gap, the owner updates it, tests it, or retires it. Otherwise we've found a really efficient way to share old advice.
That frees experts to help with the things a reusable check can't settle. It doesn't hand their judgment or sign-off to an agent.`,
    sources: ['accelerators', 'engineering'],
  },
  {
    id: 'lifecycle-ai', part: 'leadership', minutes: 1.5, wave: 'stream-progression',
    title: 'Pillar 4: AI tooling.<br><em>Help every role keep up.</em>',
    notes: `We've talked about shifting left for years. The opportunity now is not just to do a check earlier and tick a box. It's to ask the security question during design, run the relevant check again when the plan changes, and check the result before delivery.
You don't need a security specialist in every conversation. You do need people to know what to ask, where to get guidance, and when to bring the specialist in. Use agents for repeatable work. Keep required independent review and put exceptions in front of a person.
Don't stop at release. A product manager can use AI to explore where users get stuck, check that interpretation with someone who knows the data, and use it to pick the next question. That's how the rest of delivery can get faster at learning, not just faster at doing.`,
    sources: ['engineering', 'rai', 'roles'],
  },
  {
    id: 'outcomes-action', part: 'leadership', chapter: 3, minutes: 0.5,
    className: 'section-divider', wave: 'center-halo',
    title: 'How do we make HVE <strong>real in our teams?</strong>',
    notes: `Think about a change you delivered recently. What could you have decided, learned, or checked sooner? Pick one. That's a better place to start than asking which tool everyone should install.`,
    sources: ['core', 'engineering'],
  },
  {
    id: 'framework-toolkit', part: 'leadership', minutes: 0.75, wave: 'dual-column-contrast',
    title: 'HVE is the framework.<br><em>HVE-Core is one toolkit.</em>',
    notes: `I don't know what we'll be writing software in a couple of years from now. But I think we'll still have to decide what matters, check that we're helping, and get good advice when we need it.
That's the distinction. HVE is how we work. HVE-Core is a set of assets that can help. If you've already got a good spec-driven workflow or agents of your own, keep them. Use the bits that fill a gap.`,
    sources: ['core', 'engineering'],
  },
  {
    id: 'hve-core-open', part: 'leadership', minutes: 1.25, className: 'closing', wave: 'rising-twist',
    title: 'HVE-Core is open source.<br><em>Make it yours.</em>',
    notes: `Start with one team, one workflow, and one outcome. Suppose you want to catch a risky design choice sooner. Product can record the question and the evidence. An architect can bring in the rules that apply. Engineering and operations can turn repeatable parts into checks. Each can borrow a starting point, then make it fit the work.
See if it helped you make a better decision sooner. If all you did was generate more material for people to read, change the approach.
That's what I want us to take away. Use the speed to learn and deliver something that helps. The toolkit is there if you need it. Next we'll put some of it to work.`,
    sources: ['repo', 'core', 'guide', 'roles'],
  },
  {
    id: 'deep-dive', part: 'deep-dive', chapter: 1, chapterCount: 1, minutes: 0.5,
    title: 'HVE-Core<br><em>A practical starter guide.</em>',
    notes: "We'll start with installation and a bounded task, then explore DT, UX, requirements, and specialist support.\nWe'll use an illustrative Friday-to-Monday order-update case. The separate Apex Dynamics demo follows later.\nHVE-Core offers reusable agents, skills, and instructions. People keep judgment and responsibility. We can keep spec-driven development or other approaches that work for us. Demo and Q&A time are separate.",
    sources: ['core', 'repo'], className: 'section-divider', wave: 'rising-twist',
  },
  {
    id: 'plugin-model', part: 'deep-dive', minutes: 2.5,
    title: 'Install once.<br><em>Find your first entry point.</em>',
    notes: "You need Copilot CLI and authorized GitHub Copilot access first. Run the two terminal commands shown. To inspect the catalog, use copilot plugin marketplace browse hve-core. This is the recommended plugin route for this guide, not a requirement to install every available integration.\nStart a new Copilot session in your project. Use /agent to find DT Coach and RPI Agent. Type / to find rpi-research and the other phase skills. Confirm discovery before you try the first task. Agents guide a workflow; skills perform defined tasks; instructions supply rules for matching work.\nThe current official guide says VS Code picks up CLI-installed plugins. Instructions load through applyTo. Use one install route to avoid duplicate agents. We make no claim about the Copilot desktop app or every Copilot client. Plugin canvases are available in VS Code.\nThe marketplace tracks main without a release gate or release attestation. Installation does not prove readiness. Verify discovery and exact interactive syntax on the demo machine. In VS Code, plugin-prefixed skills can appear as /hve-core:rpi-research; the CLI phase entry is /rpi-research.",
    sources: ['plugin', 'core'], className: '', wave: 'split-diagonal',
  },
  {
    id: 'rpi', part: 'deep-dive', minutes: 3.5,
    title: 'Try one bounded task.<br><em>Review before you build.</em>',
    notes: "Select RPI Agent with /agent. The starter request is illustrative. For this first exercise only, assume intent and acceptance criteria are already agreed: show a trustworthy revised date and clear next action when the delivery date changes. Do not treat the original chatbot request as an approved solution.\nAsk the agent to read the supplied evidence, identify gaps, plan one bounded change, and wait for approval before implementation. Inspect the research and proposed plan. The human owner decides whether evidence and criteria are adequate. A plan critique is input to that decision, not approval by itself.\nRPI means Research, Plan, Implement, Review, followed by follow-up. Implementation records the actual diff and checks. Review compares the result with requirements and decisions. Execution complete is not acceptance. Route defects, decisions, evidence gaps, and residual work to the correct next action.\nThe current guide supports /rpi coordination, RPI Agent, and direct phase skills. /rpi-research is a concrete direct entry. Reuse adequate evidence; not every task needs every phase or new research. A new chat or /clear can help context management, but neither means restarting all the work. Later slides show what to do when framing is not settled.",
    sources: ['rpi', 'plugin'], className: '', wave: 'stream-progression',
  },
  {
    id: 'context', part: 'deep-dive', minutes: 2.25,
    title: 'Save the evidence.<br><em>Resume from reviewed files.</em>',
    notes: "The four cards show durable artifacts, not automatic approvals. Research records sources, assumptions, and gaps. Plans record scope, criteria, dependencies, and decisions. Changes record what actually changed and which checks ran. Reviews record findings, limits, and open acceptance.\nCurrent paths include .copilot-tracking/research/<date>/<slug>-research.md, .copilot-tracking/plans/<date>/<slug>-plan.md, .copilot-tracking/changes/<date>/<slug>-changes.md, and .copilot-tracking/reviews/logs/<date>/<slug>-review.md. These are documented patterns, not files created for a customer in this talk.\nIllustrative resume request: Read the saved plan and review at the supplied paths. Summarize the agreed criteria, open decisions, and next bounded action before changing files. We give the agent the real paths instead of relying on an old conversation.\nThe human owner checks that sources, decisions, and summaries are accurate and current. We record ownership, access limits, and freshness, and share only relevant permitted information. Shared does not mean public. More context is not automatically better context.",
    sources: ['rpi', 'engineering'], className: '', wave: 'center-halo',
  },
  {
    id: 'toolkit', part: 'deep-dive', minutes: 1.75,
    title: 'Choose support by need.<br><em>Not only for coding.</em>',
    notes: "The toolkit is wider than RPI. Use DT Coach for discovery support and UX UI Designer for focused coaching, evidence-labelled artifacts, and design decisions. We will try those next.\nUse Security Planner or RAI Planner to structure relevant risk work, and the reviewers to assess a defined scope. Requirements builders help with business and product documents. Azure DevOps and GitHub backlog support separates read-only backlog-plan from mutating backlog-execute. Tracker work needs suitable access and integration. A plan does not authorize tracker changes.\nThe Data Science and Engineering Coach and skills such as analysis-authoring, data-catalog, dataops, and evaluation-design support data work. Shared utilities include documentation, diagrams, and artifact tasks. These examples show useful entry points, not a full catalog or equal coverage for every role.\nThese are AI tools for everyone and reusable accelerators for working knowledge, not only starter infrastructure. Choose by the task, artifact, reviewer, and decision. The person with authority still decides.",
    sources: ['guide', 'roles', 'ux', 'backlog', 'datascience'], className: '', wave: 'split-diagonal',
  },
  {
    id: 'dt-coach', part: 'deep-dive', minutes: 3.5,
    title: 'Question the request.<br><em>Make the user journey visible.</em>',
    notes: "Return to the illustrative case: the carrier moves Friday to Monday, the order record still says Friday, and nobody owns the update. A chatbot is a proposed answer, not the chosen solution. Here the framing and design remain uncertain, unlike the bounded first RPI exercise.\nWe select DT Coach and use the first request shown to clarify the need with end users and subject-matter experts. DT Coach offers nonlinear nine-method coaching, not a rigid sequence. A useful output is reviewed problem framing, open questions, and coaching state at .copilot-tracking/dt/<project-slug>/coaching-state.md.\nInputs can include co-work with end users, drafted email questions, permitted replies, supplied documents, or WorkIQ meeting transcripts. Questionnaires alone do not replace observation and conversation. Reported evidence is not direct observation or customer validation. WorkIQ needs a configured connector, permission, and an explicit request; no work data is accessed for this talk.\nFor the second request, we select UX UI Designer and supply the reviewed framing artifact or output_ref. We ask for a current-state journey with map-journey. The durable output lives under .copilot-tracking/ux-artifacts/<project>/<subject>/<mode>.md and labels observed, reported, assumed, and unresolved items. A later sketch-structure request can capture interface states; it is a separate action.\nAll requests and expected outputs here are illustrative. The product owner and customer/domain experts must review whether the journey and stale-date recovery describe the real task. They decide what needs evidence or a design change. No external publication is requested. An agent draft is not customer validation.",
    sources: ['dtcoach', 'designresearch', 'ux', 'uxartifacts'], className: '', wave: 'stream-progression',
  },
  {
    id: 'handoff-contract', part: 'deep-dive', minutes: 3.5,
    title: 'Inspect the artifacts.<br><em>Keep decisions and gaps visible.</em>',
    notes: "These excerpts are illustrative proposed content, not validated requirements. Select BRD Builder when the work needs a business case. Ask it to describe the business justification, objectives, stakeholder needs, and open evidence for the order-update problem. The proposed objective is a trustworthy revised date; the cost and benefit evidence are still unknown.\nSelect PRD Builder when product behavior needs definition. Ask it to turn the reviewed evidence into features, measurable requirements, acceptance criteria, exclusions, and assumptions. Proposed criterion: when a carrier date changes, show the revised date and clear next action. The team must agree timing, authoritative source, failure behavior, and owner before this becomes an accepted requirement.\nThe UX excerpt suggests stale-date, recovery, and next-action states. It is not an implemented interface or proof that a solution works. Review it with the customer and carrier expert, including missing and conflicting evidence.\nUse the documents the task needs. Neither document nor both documents are mandatory. Ask DT Coach for the appropriate handoff, inspect its sources, scope, constraints, assumptions, gaps, and decision owner, then pass the reviewed artifact to rpi-research. The three official exits are Problem Statement Complete, Concept Validated, and Implementation Spec Ready. All enter rpi-research; later evidence does not create a direct-to-build pipeline.\nThe confidence legend is the official handoff vocabulary. Do not mark this made-up case as newly validated. Review the handoff with the responsible people. Reuse adequate evidence in research and return to DT or UX when a gap changes the framing.",
    sources: ['requirements', 'handoff', 'uxartifacts', 'rpi'], className: '', wave: 'center-halo',
  },
  {
    id: 'review', part: 'deep-dive', minutes: 2.5,
    title: 'Bring specialists in early.<br><em>Keep assurance continuous.</em>',
    notes: "Use specialist support throughout relevant work, not only after implementation. Security Planner can start from captured system context or a PRD. For the order-update example, supply the data flow, access rules, and requirements; ask for threats, controls, and an owned backlog handoff. Qualified people review the scope and priorities.\nSelect Security Reviewer and identify audit, diff, or plan mode. Illustrative request: Review the proposed order-update access plan in plan mode. Identify missing controls and evidence. Do not modify source files. A plan risk is not a verified vulnerability in current code. Inspect findings, excluded checks, and limits with the security owner.\nIf the product uses AI, use RAI Planner to scope purpose, affected people, impacts, and controls. It supports capture, From-PRD, and From-Security-Plan entries. Select RAI Reviewer for a scoped audit, diff, or plan assessment against supported frameworks. Illustrative request: Review this proposed assistant plan against NIST AI RMF. Identify missing oversight and evaluation evidence without claiming implemented controls.\nAn AI coding assistant does not automatically make the product an AI system. If we choose a non-AI update path, product RAI work depends on its actual scope, not the tool used to build it.\nRequirements, deterministic tests, specialist review, and acceptance do different jobs. Record failed, skipped, and blocked checks. Agent assistance does not replace experts or required independent assurance. Keep human acceptance pending until the qualified review is complete.",
    sources: ['securityplan', 'securityreview', 'raiplan', 'raireview', 'rai'], className: '', wave: 'split-diagonal',
  },
  {
    id: 'practitioner-workflow', part: 'deep-dive', minutes: 3.5,
    title: 'Connect the work.<br><em>Return to the evidence.</em>',
    notes: "This is one illustrative route, not a mandatory pipeline. Begin with the customer and carrier expert: what is the real update gap, and which source should be trusted? DT and UX make the framing, journey, and assumptions visible. Use a BRD or PRD where useful, then review the handoff before rpi-research.\nResearch reuses that evidence and investigates gaps. The plan proposes one bounded change with criteria and owners. Implementation starts after approval. Keep specialist planning and review close throughout relevant work. The customer or product owner decides acceptance; tests passed does not prove customer value.\nThe option could be a clearer update path or interface, not necessarily a chatbot. If feedback shows the date source is unreliable, return to that gap rather than polishing an answer. Changed evidence can reopen framing, requirements, design, or implementation.\nBefore a real trial, agree a baseline for useful value, quality, waiting, rework, experience, human time, and total cost. For this case, ask whether people can obtain the trustworthy revised date and next action. Count specialist review, rework, tool-limit handling, and AI cost, not only tokens. Prompt counts and code volume show activity, not success.\nThis slide supplies no results. Mark unmeasured items as unmeasured. Use a suitable comparison before attributing a gain. The people with authority decide whether to continue, change, investigate, or stop an unsuitable option. Keep existing working approaches, including spec-driven development, where they help.",
    sources: ['handoff', 'rpi', 'uxartifacts', 'dora', 'engineering'], className: '', wave: 'stream-progression',
  },
  {
    id: 'customize', part: 'deep-dive', minutes: 2.25,
    title: 'Add your knowledge.<br><em>Keep the upstream plugin intact.</em>',
    notes: "Keep the maintained plugin and your organization's reviewed knowledge side by side. Do not edit installed upstream assets; updates can replace them. Add repository context through .github/copilot-instructions.md, path-specific .github/instructions/<topic>.instructions.md files, and domain skills under .github/skills/<skill-name>/SKILL.md. Give scoped instruction files an applyTo pattern.\nExample: keep your organization's security requirements beside the shared OWASP methods. Name an expert owner, relevant source, review date, checks, and access limits. Ask the agent to apply the local requirements to the actual case. This does not certify the result or remove independent review.\nOrganizational knowledge can stay private and access-controlled. Collate, curate, govern, and share it with the people allowed to use it. Give the task relevant context, not an unrestricted document dump.\nKeep spec-driven development or other working practices. Start with the smallest extension that solves an observed gap. A fork or a separately managed distribution has more maintenance cost. Detailed customization and distribution are outside this session; use the official guidance when that becomes necessary.",
    sources: ['customize', 'adoption', 'repo'], className: '', wave: 'dual-column-contrast',
  },
  {
    id: 'maintain-toolkit', part: 'deep-dive', minutes: 1.75,
    title: 'Maintain the toolkit.<br><em>Contribute what you learn.</em>',
    notes: "The commands do two separate jobs: refresh the marketplace catalog, then update the installed plugin. The documented marketplace follows main, without a release gate or release attestation. Review upstream changes and run your local checks before relying on changed behavior. New sessions pick up installed assets. Reload VS Code after instruction updates.\nMaintain your own knowledge assets too. Keep owners, source dates, access, compatibility checks, and review dates visible. Update or retire advice that no longer fits. An abandoned shared rule spreads stale knowledge efficiently.\nContribute suitable bugs, documentation corrections, or reusable improvements through the upstream contribution process. Remove private organizational details and respect permission boundaries. A local extension may belong only in your organization; not every improvement should be public.\nThe public README describes rapidly evolving patterns and learning, not a stable platform or production dependency. Microsoft maintains the project, but that is not evidence that every Microsoft team uses it or that a team will achieve a particular gain.",
    sources: ['plugin', 'customize', 'adoption', 'repo'], className: '', wave: 'split-diagonal',
  },
  {
    id: 'team-pass', part: 'deep-dive', minutes: 1.25,
    title: 'Explore HVE-Core.<br><em>Apply HVE together.</em>',
    notes: "We can start with one team and one real outcome, using the official documentation and the role guide that fits our work. The pass is a teaching metaphor, not a required process.\nPractical starter checklist: we install through one route and verify discovery, then choose one bounded task with a named decision owner. We review evidence and criteria, save artifacts, and inspect the plan before the owner approves the next action. We run checks and specialist review where needed, then record acceptance and follow-up. That keeps the four pillars connected rather than treating installation as adoption.\nThe toolkit cannot supply end user time, authority, or review capacity. People must provide those conditions. Reusing an asset does not certify its output. Expert judgment and required independent review remain.\nWe can pause for questions here or continue to the separate demo. Its fictional scenario is different from the order-update teaching example.",
    sources: ['core', 'guide', 'roles', 'plugin', 'rpi'], className: 'closing', wave: 'rising-twist',
  },
  {
    id: 'demo-route', part: 'deep-dive', minutes: 1.25,
    title: 'Now switch scenarios.<br><em>The Apex Dynamics live demo.</em>',
    notes: "We now leave the illustrative order-update case and switch to the separate Apex Dynamics demo. The route stays unchanged: install, DT Coach, a short PRD, then one bounded RPI pass on the Kaiju Defense Network dashboard. Each stage leaves an artifact and a human decision.\nThe live demo has its own 30-minute budget. DEMO-SCRIPT.md holds the time plan, prompts, deliberate /clear steps, and prepared fallbacks. Return to DT if the evidence changes.\nThis is a fictional public teaching repository, not a customer case. Completing the route does not establish customer validation, organizational adoption, production readiness, or delivery gains.",
    sources: ['core', 'apex', 'rpi'], className: '', wave: 'stream-progression',
  },
  {"id":"demo-install","minutes":3,"part":"demos","title":"Make the capabilities<br><em>available.</em>","notes":"Install first. I recommend the Copilot CLI plugin route, even if you work in VS Code or VS Code Insiders. The current guide states that VS Code picks up CLI-installed plugins. Use one install route to avoid duplicate agents. This does not establish the behavior of the Copilot desktop app or every client.\nCheck: verify the exact /plugin syntax in the installed CLI, and confirm DT Coach, PRD Builder, and the RPI skills load in a new session.\nSay it plainly: the registration tracks main without a release gate or release attestation. Marketplace refresh and plugin update are separate actions. Plugin instructions load through applyTo. Reload VS Code after instruction updates.","sources":["plugin"],"className":"","wave":""},
  {"id":"demo-discovery","minutes":7,"part":"demos","title":"A coin flip picks the city.<br><em>Who can defend it?</em>","notes":"We'll start the project with DT Coach in plain language. Two short rounds, nothing fancy.\nRound one: who relies on the Single-Save Decision, and when does it fail them? Round two: we point the coach at the fictional stakeholder documents in the demo repo as research evidence for Methods 2 and 3. Stop at Method 3. Do not wander into Brainstorming.\nCareful: those stakeholder documents are fictional teaching evidence. They are not customer research and not new interviews. The agent organizes the evidence. People decide the framing.","sources":["apex","dt"],"className":"","wave":""},
  {"id":"demo-handoff","minutes":5,"part":"demos","title":"A handoff, then a PRD.<br><em>Not permission to build.</em>","notes":"We'll ask the coach for the Problem Statement Complete handoff and read it before moving on. We keep the confidence markers and mark anything still open as assumed or unknown.\nThen we run PRD Builder from the handoff, with no BRD. A BRD is the right artifact when you need a business case. We skip it here to save time, and we say so.\nWe keep the PRD to prototype scope: a few requirements, testable success criteria, and explicit exclusions.\nA handoff and a PRD are not permission to build.","sources":["handoff","apex"],"className":"","wave":""},
  {"id":"demo-rpi","minutes":13,"part":"demos","title":"Follow the evidence.<br><em>Show the decisions.</em>","notes":"Now the build. Research, plan, implement the first phase only, then review, then start the app. Each stage writes an artifact, and the next stage reads it.\nRun /clear between every stage. The next stage then reads the file, not the chat history. Give each stage the path to the file from the stage before.\nShow the research gaps, the plan and its approval point, the real diff and test results, and the review findings. Then say what phase two still needs.\nCareful: if a step runs past its cut-off, use the labelled prepared artifact and say so. Never invent passing tests, acceptance, or production readiness.","sources":["rpi"],"className":"","wave":""},
  {"id":"recap","minutes":2,"part":"demos","title":"What did the evidence<br><em>actually establish?</em>","notes":"Back to where we started. What did we check, and what still needs a decision?\nSeparate what the demo showed, which is process support, from what it did not: customer validation, organizational adoption, production readiness, and delivery gains. The stakeholder documents are fictional teaching material.\nIf the implementation is incomplete, say so and name the decision that is left. Fill the evidence callouts from the rehearsal or the actual run.\nEnd on the loop: the customer and an expert crew, working the problem together.","sources":["engineering","core","apex"],"className":"closing","wave":"center-halo"},
  {
    id: 'appendix', part: 'appendix', className: 'section-divider', wave: 'center-halo',
    title: 'Appendix: <strong>Optional discussion slides</strong>',
    notes: 'The scheduled talk is complete. Use these slides when a question calls for more background or an example. The appendix is not part of the planned presentation time.',
    sources: ['engineering', 'guide'],
  },
  {
    id: 'delivery-eras', part: 'appendix', wave: 'stream-progression',
    title: 'Software delivery changed.<br><em>So did responsibility.</em>',
    notes: `We've made changes like this before. Packaged software meant coordinating releases. Agile shortened feedback cycles. Cloud brought responsibility for the running service. DevOps brought development and operations closer together.
Co-engineering went further: build with the customer and leave them able to operate and improve the result.
These dates are reference points, not invention dates. The practices overlap. We haven't replaced them; we've built on top of them.
AI raises another question about responsibility, not just tools. Faster implementation changes what we need from the rest of delivery.`,
    sources: ['engineering', 'fde', 'cics', 'agile', 'devops', 'cloud', 'coengineering', 'copilotx'],
  },
  {
    id: 'agentic-cracks', part: 'appendix', wave: 'center-halo',
    title: 'More code does not mean<br><em>better outcomes.</em>',
    notes: `More code. More prototypes. Both are useful, but they don't tell us whether we're solving the right problem.
The cracks are familiar: handoffs, waiting for decisions, wrong problems, late feedback, late assurance. AI didn't invent them. Faster output makes them harder to ignore.
Imagine agents doing most implementation. We're asking what would need to change, not predicting what will happen. Who chooses the problem? Who accepts the result?
We don't need slower engineering or a new central approval queue. We need evidence and people who can act.`,
    sources: ['engineering', 'fde'],
  },
  {
    id: 'dashboard-request', part: 'appendix', wave: 'center-halo',
    title: 'Delivering software faster.<br><em>But not delivering the outcome.</em>',
    notes: `Here's a made-up example. Customers keep calling support about their orders. The request comes back: reduce order calls, let's build an AI chatbot.
We build it quickly. It works as specified. Fantastic. Job done?
The carrier moves a delivery from Friday to Monday. The order record still says Friday. Nobody owns getting that update into the order system and through to the customer. So the chatbot confidently repeats Friday.
This isn't a hallucination. It's a reliable answer from unreliable information. The green check means we shipped a chatbot, not that we helped the customer.
Faster implementation didn't create the missing handoff. It helped us deliver the requested answer before checking the problem.
Can the customer trust the new delivery date and know what to do next? That's what we need to test. That's a proposed success criterion, not a result we've measured.`,
    sources: ['engineering', 'dt'],
  },
  {
    id: 'team-example', part: 'appendix', wave: 'split-diagonal',
    title: 'Expertise stays.<br><em>Handoffs change.</em>',
    notes: `I suspect many of us have seen the picture on the left. Everyone's part is done, but somehow the outcome isn't.
The joke is about the handoff, not about people being bad at their jobs. Each person can do good work and still leave a gap between responsibilities.
On the right, a small multidisciplinary team shares the goal with the customer and end users.
We can ask an expert directly and check assumptions together at the time. We share context and build agreement through the work. We can adjust when the evidence changes. Two weeks is a long wait when a feature takes days or hours to build.
Agreement isn't proof, though. We still need evidence, decision authority, and time to participate. Required independent review and separation of duties stay where needed.
This is a teaching picture, not measured customer evidence or a team-size target. It explains why closer work can help.`,
    sources: ['engineering', 'fde', 'rai'],
  },
  {
    id: 'design-example', part: 'appendix', wave: 'stream-progression',
    title: 'Validate value,<br><em>not just delivery.</em>',
    notes: `The pencil matters here. Build an AI chatbot is a request we can change, not a promise we're obliged to fulfil.
The end user's task is to get a trustworthy revised date and a clear next action. We can agree criteria with end users and domain experts, then test whether the option actually helps them do that.
We haven't run those tests in this example. We haven't proved that a chatbot fails or that another interface wins.
If the evidence says this option doesn't help, we can change it, stop it, or rethink it. If the evidence is unclear, we need to investigate. The named customer, end user, or product decision owner makes and records the decision.
We can stop building the chatbot and still own the job of helping the customer.
Faster coding can let a wrong assumption grow into more work before anyone checks it. That's a risk, not a measured cost claim. We can use the speed to learn before making a bigger commitment.`,
    sources: ['engineering', 'dt'],
  },
  {
    id: 'lifecycle-example', part: 'appendix', wave: 'dual-column-contrast',
    title: 'Give AI context, checks,<br><em>and expert judgment.</em>',
    notes: `Let's take the same request on both sides: add authentication to the checkout flow.
Without context, the model can produce a guess that looks informed. A popular library, plausible defaults, perhaps tests built around those defaults. It looks right until it meets our actual system in production.
Now we add three things.
Relevant context: our requirements, architecture, identity patterns, governance, and security rules.
Recorded decisions: kept in files, not in an old chat, so the next session or agent can start from what was agreed.
Executable checks: tests and rules that run against each change.
Then expert judgment. A test can pass because the code follows the rule we wrote. That doesn't tell us whether the rule helps the customer.
We need to keep inputs current and focused, and review any model summary before it becomes a recorded decision. Better context doesn't guarantee correct or secure output. Required independent assurance still applies.
The request hasn't changed. The evidence around it has.`,
    sources: ['engineering', 'rai'],
  },
  {
    id: 'team-support', part: 'appendix', wave: 'center-halo',
    title: 'HVE-Core supports<br><em>the whole team.</em>',
    notes: `HVE-Core provides free, open-source AI agent and skill definitions we can customize with our organizational knowledge, practices, and governance.
Agents and skills help program managers shape requirements and backlogs, UX designers explore needs with a Design Thinking coach, architects develop decisions and diagrams, and operations teams prepare runbooks and checks. Engineers get support to research, plan, implement, and review.
A data scientist gets help to plan and build notebooks and dashboards. When they're unavailable, we can make informed decisions without removing specialist responsibility.
These are reusable starting points from the Microsoft ISE team, not finished work or guaranteed production readiness. Coverage varies by role. Pillar numbers show connections, not exclusive ownership. People keep responsibility for evidence, judgment, and decisions.`,
    sources: ['core', 'repo', 'roles', 'datascience'],
  },
];
