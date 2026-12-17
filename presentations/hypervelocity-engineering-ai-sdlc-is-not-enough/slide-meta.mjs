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
    id: 'deep-dive', part: 'deep-dive', sectionNumber: 2, minutes: 0.25,
    title: 'HVE-Core<br><em>A practical starter guide</em>',
    notes: 'Install the plugin, then use RPI to build and check a change. Use Design Thinking to check that the change solves the right problem. Bring in specialist skills for the work that is not writing code.',
    sources: ['core', 'guide'], className: 'section-divider', wave: 'center-halo',
  },
  {
    id: 'plugin-model', part: 'deep-dive', minutes: 2.25,
    title: 'Install HVE-Core<br><em>Install once for Copilot CLI, app, and VS Code</em>',
    notes: "Run the two commands in a terminal with Copilot CLI. Install All or the focused plugins you need, not both. Core is the Base plugin in the catalog. All includes Base, Planning, Delivery, and Trust & Safety, not Experimentation. Slash commands invoke skills. Skills can call specialist agents; repository instructions still apply.\nOpen a new project session and type / to find rpi and design-thinking. VS Code can discover CLI-installed plugins and may show names such as /hve-core:rpi. The VS Code extension alone does not ship canvases. The plugin tracks main without a release gate or release attestation; see the installation guide for pinned or release-gated options.",
    sources: ['plugin', 'catalog'], className: '', wave: 'split-diagonal',
  },
  {
    id: 'rpi', part: 'deep-dive', minutes: 3,
    title: 'Build and check a change with RPI<br><em>Plan first, review in fresh context</em>',
    notes: "Start at Plan for a known change. Run Research first only if there are unknowns or an explicit Design Thinking handoff. Read the plan and approve the scope before implementation. RPI logs the changes and checks; Review reads those records and the diff in fresh context by default. When you run standalone phases in the same chat, use /clear between them and pass the saved artifact paths. The full workflow manages context itself.\nIn the GitHub Copilot app, RPI Workflow is a shared panel beside chat. Open it to read plans, inspect checks, or answer a decision. Review and send passes your input to the agent; the agent updates the files. If the panel is unavailable, the same work can run in chat.",
    sources: ['rpi', 'handoff', 'canvas', 'canvasapp'], className: '', wave: 'stream-progression',
  },
  {
    id: 'dt-coach', part: 'deep-dive', minutes: 2,
    title: 'Design Thinking<br><em>Solve the right problem</em>',
    notes: "A request is not a problem statement. Ask who does the work, where it breaks down, and what you can observe when it improves. Start /design-thinking with the user and task, not a preferred solution. Coaching is the default. Ask one question at a time and check the answers with users.\nDo this before choosing a feature. After a build, bring the result back to the same question. If a team requests a formal handoff, /design-thinking mode=rpi-handoff prepares input for /rpi phase=research. The coach helps ask better questions; it cannot validate an answer with users.",
    sources: ['dtskill', 'handoff', 'rpi'], className: '', wave: 'stream-progression',
  },
  {
    id: 'review', part: 'deep-dive', minutes: 2.5,
    title: 'Bring specialist guidance<br><em>Before writing code and throughout implementation</em>',
    notes: "These are example prompts for work around the code, not additional RPI phases. Use the skill with the relevant design, diff, PRD, or policy. Ask for a concrete output you can review or turn into a check. Security planning sets controls before a build; Security Review checks the implementation. Backlog decomposition drafts work items without creating them. The UX skill sketches a screen; accessibility review checks the flow against a standard. Use Responsible AI review on an AI feature, not to certify compliance. A qualified owner still reviews the results and decides what to accept.",
    sources: ['securityskill', 'backlogskill', 'ux', 'accessibilityskill', 'raiskill'], className: '', wave: 'split-diagonal',
  },
  {
    id: 'apex-decision', part: 'demos', sectionNumber: 3, minutes: 0.75,
    title: 'Putting it all together<br><em>Apex Dynamics live walkthrough</em>',
    notes: "Apex Dynamics is a fictional emergency-response dashboard with mock data and no live integrations. An incoming dispatcher has to find updates that still need action before the next radio call. We will build a plausible feature, check it, then use Design Thinking to revisit that problem. Do not reveal the solution or run Design Thinking before RPI in this teaching sequence.",
    sources: ['apex', 'apexdispatch', 'apexfragmented'], className: 'section-divider demo-divider', wave: 'rising-twist',
  },
  {
    id: 'demo-setup', part: 'demos', minutes: 1.25,
    title: 'Step 1: Install HVE-Core<br><em>Add the plugin and verify skills load</em>',
    notes: 'Switch to the terminal. Show the registration and installation commands. If rehearsed and safe to install, run them. If already installed, say so and show that the skills appear in a new Apex project session. Keep the talk moving; do not reinstall a working live environment.',
    sources: ['plugin', 'catalog'], wave: 'split-diagonal',
  },
  {
    id: 'apex-baseline', part: 'demos', minutes: 2,
    title: 'Step 2: Run Apex Dynamics<br><em>Inspect the baseline Signal Feed</em>',
    notes: 'Switch to the terminal and start npm run dev from the prepared Apex checkout with dependencies installed. Open the URL Vite prints and show the Signal Feed. Point out timestamp, severity and message. A new dispatcher can see the latest messages but cannot tell from the feed which assignments still need action. The slide is a cropped screenshot from the public workshop app, which uses mock data. Use the public demo if the local build is unavailable.',
    sources: ['apex', 'apexlive', 'apexsig', 'apexdispatch'], wave: 'split-diagonal',
  },
  {
    id: 'demo-rpi', part: 'demos', minutes: 10,
    title: 'Step 3: Build an unread filter with RPI<br><em>Plan, approve, implement, and review</em>',
    notes: 'Switch to Copilot in the Apex checkout. Run /rpi phase=full mode=manual with the feature prompt. Inspect the plan, explicitly approve it, then inspect the diff, test results and fresh-context review. Show the result in the running app. If RPI flags that unread does not mean action required, surface that finding and keep the experiment bounded. Do not add a backend, a live integration or assignment state. At 14 minutes into the demo, use labelled prepared results if needed. Do not report unrun checks as passing.',
    sources: ['rpi', 'canvas', 'apexsig'], wave: 'stream-progression',
  },
  {
    id: 'demo-handoff', part: 'demos', minutes: 4,
    title: 'Step 4: Revisit with DT Coach<br><em>See what the unread filter hides</em>',
    notes: 'Select Load demo example to show the labelled fictional assignment and weather bulletin from the RPI prompt. Mark the 10:00 assignment as read and turn on Unread only. It disappears while the work remains open. Reset the example to restore the normal feed. If the example is unavailable, use the labelled rehearsed result and do not claim the live walkthrough succeeded. Start /design-thinking project-slug=kaiju-dispatch-handoff, or resume the rehearsed project if prepared. Give the coach the original need and the walkthrough result. Ask it to coach you through defining the problem and designing a dispatcher check, not to implement the next feature. A coach response is not user validation. If the coach is slow, use a clearly labelled prepared response and make the decision aloud.',
    sources: ['dtskill', 'apexdispatch', 'apexfragmented'], wave: 'rising-twist',
  },
  {
    id: 'recap', part: 'demos', minutes: 2,
    title: 'Test what the dispatcher needs<br><em>Validate the outcome, not only the feature</em>',
    notes: 'Report the actual feature test results separately from the fictional walkthrough. Propose a separate Needs action view as a hypothesis, not a final design, then name a product or domain owner to run a task with dispatchers. Give participants an older unacknowledged assignment and a new information message. Check whether they can find the outstanding assignment before the next radio call. Do not claim that anyone has validated the feature with real users.',
    sources: ['engineering', 'dtskill', 'apexdispatch'], className: 'closing', wave: 'center-halo',
  },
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
