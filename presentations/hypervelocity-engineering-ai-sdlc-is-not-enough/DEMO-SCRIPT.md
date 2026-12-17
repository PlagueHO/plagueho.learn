## Demo script: HVE-Core on Apex Dynamics

### Slide 22: Introduce the scenario

Use [Apex Dynamics](https://github.com/AmieDD/Apex-Dynamics-Response-Systems) for this fictional demo. The dispatcher needs to find updates that still require action before the next radio call.

Demo cut-offs: slide 22 at 0:45, slide 23 at 2:00, slide 24 at 4:00, slide 25 at 14:00, slide 26 at 18:00, and slide 27 at 20:00.

### Slide 23: Install HVE-Core

Show the commands. If already installed, do not reinstall.

```shell
copilot plugin marketplace add microsoft/hve-core
copilot plugin install hve-core@hve-core
```

Open a new Copilot session in the Apex repository. Type `/` and find `rpi` and `design-thinking`.

### Slide 24: Run Apex Dynamics

In the prepared Apex repository, run:

```shell
npm run dev
```

Open the printed URL and show Signal Feed. The [public mock dashboard](https://amiedd.github.io/Apex-Dynamics-Response-Systems/) is a fallback.

### Slide 25: Build with RPI

In rehearsal, run this prompt in a separate Apex checkout and keep the result as a labelled fallback. During the demo, paste it into the Copilot session for the baseline checkout:

```text
/rpi phase=full mode=manual Research the existing app first, then plan and build a Mark as read action and an Unread only filter for Signal Feed. Keep the existing feed order, timestamps, and severity labels. Make this a local demo without a backend, and test the new behavior.

Add a labelled Load demo example control that shows these two fictional events in order, newest first:
- 10:05 INFO: Weather bulletin. No action required.
- 10:00 OPS: Sector Alpha assignment. Team acknowledgment still required.

Keep the example visible until reset, regardless of new feed events. Add a Reset demo example control that restores the normal feed. Test loading, marking the assignment as read, filtering it out, and resetting the example.
```

Show the research and plan. Approve the plan if it fits the demo:

```text
Approve the plan and proceed with the local demo. Keep read state local and do not add backend or acknowledgment behavior.
```

Show the diff, actual test results, review, and feature. If RPI identifies the outcome gap, share that finding. At 14 minutes, move on or use labelled prepared results.

### Slide 26: Revisit with DT Coach

Select **Load demo example**. Mark the 10:00 assignment as read, then enable **Unread only**. The assignment disappears, but still needs action. The example is fictional. Select **Reset demo example** to restore the normal feed.

If the example is not available, use the labelled rehearsed result. Do not claim that the live walkthrough succeeded.

Start a new Copilot session or use `/clear`, then paste:

```text
/design-thinking project-slug=kaiju-dispatch-handoff Coach me through the dispatcher's handoff in Apex Dynamics. An incoming dispatcher must find updates that still need action before the next radio call. We just built Mark as read and Unread only in Signal Feed, but marking an unacknowledged assignment as read hides it while the work still needs action. What must the dispatcher be able to find, and what could we test with dispatchers before we build another feature? Do not write code yet.
```

DT Coach helps frame a test. It does not replace validation with dispatchers.

### Slide 27: Test the outcome

Compare the feature check with the user task: can a dispatcher find the older assignment? Propose a **Needs action** view as a hypothesis to test, not a completed solution.

### Optional: Design Thinking handoff to RPI

```text
/design-thinking mode=rpi-handoff project-slug=kaiju-dispatch-handoff
```

### Optional copy/paste specialist prompts (Slide 21 or Q&A)

Use these prompts if you want to show a specialist skill:

Security planning (before writing code):

```text
/security mode=planning Threat-model file uploads for dispatch incident attachments and propose concrete controls before we write code.
```

Security review (after writing code):

```text
/security mode=review Check the Signal Feed changes against our security controls and flag any concrete risks.
```

Backlog decomposition (draft only, no writes):

```text
/backlog mode=decompose Draft work items for a dispatcher Needs action view from this problem summary. Do not create any issues yet.
```

UI and UX sketching:

```text
/ux-design mode=artifact op=sketch-structure Sketch a dispatcher handoff screen that separates unread news from assignments that still need action.
```

Accessibility review:

```text
/accessibility mode=review Check keyboard access, button labels, and focus order in Signal Feed against WCAG 2.2.
```

Responsible AI review:

```text
/responsible-ai mode=review If we add an AI shift-handoff summary to Signal Feed, how can dispatchers inspect sources, review uncertainty, and override it?
```
