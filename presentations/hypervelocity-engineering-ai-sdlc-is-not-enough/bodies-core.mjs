/**
 * HVE-Core guide and Apex demo slide bodies.
 * Parameters: none. Each key is a slide ID; each value is slide body HTML.
 * Usage: import { coreBodies } from './bodies-core.mjs'.
 */
import { rpiChain, icon } from './diagrams.mjs';
import { sources } from './sources.mjs';

const layout = (name, body) => `<div class="guide-visual ${name}">${body}</div>`;
const chip = (symbol, tone) => `<span class="guide-chip tone-${tone}" aria-hidden="true">${icon(symbol)}</span>`;
const command = (text, label, extra = '') => `<div class="guide-terminal${extra ? ` ${extra}` : ''}">
  <div class="guide-terminal-bar" aria-hidden="true"><i></i><i></i><i></i></div>
  <pre class="guide-command" aria-label="${label}"><code>${text}</code></pre>
</div>`;
const install = command(`copilot plugin marketplace add microsoft/hve-core
copilot plugin install hve-core@hve-core`, 'Copilot CLI installation commands');

const capabilities = [
  ['Core', 'RPI, code review, and canvases', 'layers', 'purple'],
  ['Planning', 'Design Thinking, UX, and requirements', 'pencil', 'teal'],
  ['Delivery', 'Backlog, Git, and documentation', 'code', 'slate'],
  ['Trust &amp; Safety', 'Security, Responsible AI, and accessibility', 'shield', 'warm'],
];

const specialistPrompts = [
  ['Security plan', '/security mode=planning', 'Threat-model file uploads and propose controls.', 'warm'],
  ['Security review', '/security mode=review', 'Check this diff against the upload controls.', 'warm'],
  ['Backlog', '/backlog mode=decompose', 'Draft work items from this PRD. Do not create them.', 'slate'],
  ['UI and UX', '/ux-design mode=artifact op=sketch-structure', 'Sketch a dispatcher handoff screen.', 'teal'],
  ['Accessibility', '/accessibility mode=review', 'Check keyboard access and focus order against WCAG 2.2.', 'purple'],
  ['Responsible AI', '/responsible-ai mode=review', 'Can people review and override this AI summary?', 'gold'],
];

const demoRouteSteps = [
  ['1', 'Install', 'purple'],
  ['2', 'Run Apex', 'slate'],
  ['3', 'Build with RPI', 'teal'],
  ['4', 'Revisit with DT Coach', 'warm'],
];

export const coreBodies = {
  'deep-dive': '',
  'plugin-model': layout('guide-install', `
    <div class="guide-install-hero">
      ${install}
      <p class="guide-verify tone-teal">${chip('check', 'teal')}<span>Open a new Copilot session. Type <code>/</code> to find <code>rpi</code> and <code>design-thinking</code>.</span></p>
    </div>
    <dl class="guide-areas">${capabilities.map(([area, example, symbol, tone]) =>
      `<div class="guide-area tone-${tone}">${chip(symbol, tone)}<div class="guide-area-copy"><dt>${area}</dt><dd>${example}</dd></div></div>`).join('')}</dl>`),

  rpi: layout('rpi-visual', `
    ${rpiChain([
      ['Research', '<code>/rpi phase=research</code>', 'Resolve unknowns', 'search'],
      ['Plan', '<code>/rpi phase=plan</code>', 'Approve the plan', 'person'],
      ['Implement', '<code>/rpi phase=implement</code>', 'Build and test', 'code'],
      ['Review', '<code>/rpi phase=review</code>', 'Check in fresh context', 'check'],
    ], { clear: true })}
    <div class="guide-notes-grid">
      <p class="guide-note tone-purple">${chip('loop', 'purple')}<span><strong>Start at Plan</strong> if the change is clear. Between standalone phases, use <code>/clear</code>
        and pass the relevant files from <code>.copilot-tracking/</code>.</span></p>
      <p class="guide-note tone-teal">${chip('dashboard', 'teal')}<span>In the GitHub Copilot app, the <strong>RPI Workflow canvas</strong> opens beside chat.
        Read plans and answer decisions there.</span></p>
    </div>`),

  'dt-coach': layout('guide-coaching', `
    <div class="guide-quote-stage">
      <p class="guide-quote">“They asked for an unread filter. What does the dispatcher actually need to do?”</p>
      <p class="guide-command-pill tone-purple">${chip('spark', 'purple')}<span><code>/design-thinking</code> starts DT Coach.</span></p>
    </div>
    <dl class="guide-timing guide-timing-cards">
      <div class="guide-timing-card tone-purple">${chip('search', 'purple')}<div class="guide-area-copy"><dt>Before coding</dt><dd>Ask who does the work, where it breaks down, and how you’ll know it improved.</dd></div></div>
      <div class="guide-timing-card tone-teal">${chip('check', 'teal')}<div class="guide-area-copy"><dt>After coding</dt><dd>Repeat the user’s task. Did the feature help?</dd></div></div>
    </dl>`),

  review: layout('specialist-guide', `
    <div class="specialist-frame">
      <table class="specialist-prompts">
        <thead><tr><th scope="col">Task</th><th scope="col">Skill</th><th scope="col">Example prompt</th></tr></thead>
        <tbody>${specialistPrompts.map(([task, skill, prompt, tone]) =>
          `<tr class="tone-${tone}"><th scope="row"><i class="specialist-dot" aria-hidden="true"></i>${task}</th><td><code>${skill}</code></td><td>${prompt}</td></tr>`).join('')}</tbody>
      </table>
    </div>`),

  'apex-decision': `<div class="demo-divider-body">
    <div class="demo-scenario-card tone-warm">
      ${chip('flag', 'warm')}
      <p class="demo-scenario">In the mocked <strong>Apex Dynamics</strong> dashboard, an incoming dispatcher
        has to find updates that still need action before the next radio call.</p>
    </div>
    <ol class="demo-route-strip" aria-label="Demo sequence">${demoRouteSteps.map(([step, label, tone]) =>
      `<li class="tone-${tone}"><b>${step}</b><span>${label}</span></li>`).join('')}</ol>
  </div>`,

  'demo-setup': layout('guide-install demo-setup-layout', `
    ${install}
    <div class="guide-notes-grid">
      <p class="guide-note tone-purple">${chip('code', 'purple')}<span>Open the Apex repository in the GitHub Copilot app. Start a new session.</span></p>
      <p class="guide-note tone-teal">${chip('check', 'teal')}<span>Type <code>/</code> and check for <code>rpi</code> and <code>design-thinking</code>.</span></p>
    </div>`),

  'apex-baseline': layout('demo-baseline', `
    <div class="demo-baseline-copy">
      ${command('npm run dev', 'Start the Apex dev server', 'compact')}
      <div class="guide-note-stack tone-warm">
        ${chip('search', 'warm')}
        <div class="guide-area-copy">
          <p>Open the local URL and find <strong>Signal Feed</strong>.</p>
          <p class="guide-muted">The feed shows time, severity, and message. It does not show which assignments still need action.</p>
        </div>
      </div>
      <a class="guide-pill-link" href="${sources.apexlive[1]}">Open the public mock dashboard</a>
    </div>
    <figure class="demo-capture">
      <div class="demo-window">
        <div class="demo-window-bar" aria-hidden="true"><i></i><i></i><i></i></div>
        <img src="./images/apex-signal-feed-baseline.png" width="616" height="528"
          alt="Apex Signal Feed with mock updates. Each row has a time, severity label, and message. No action status is shown.">
      </div>
      <figcaption>Signal Feed in the running Apex app · Mock data</figcaption>
    </figure>`),

  'demo-rpi': layout('demo-build', `
    <div class="demo-prompt-shell">
      ${command('/rpi phase=full mode=manual', 'Start RPI with manual approval', 'compact attached')}
      <blockquote class="demo-prompt">${chip('spark', 'purple')}<span>Add <strong>Mark as read</strong> and <strong>Unread only</strong> to Signal Feed.
        Keep read state in the component. Preserve feed order, time, and severity.
        Test marking a message as read, filtering, and the empty state.</span></blockquote>
    </div>
    <ol class="demo-checkpoints">
      <li class="tone-purple"><span>Read and approve the plan</span></li>
      <li class="tone-teal"><span>Show the diff and tests</span></li>
      <li class="tone-warm"><span>Inspect the review</span></li>
    </ol>`),

  'demo-handoff': layout('demo-coach', `
    <div class="demo-gap-banner tone-warm">
      ${chip('question', 'warm')}
      <p class="guide-quote">Mark an unacknowledged assignment as read. <strong>Unread only hides it.</strong>
        The assignment still needs action.</p>
    </div>
    <div class="demo-prompt-shell">
      ${command('/design-thinking project-slug=kaiju-dispatch-handoff', 'Open DT Coach for the Apex scenario', 'compact attached')}
      <blockquote class="demo-prompt">${chip('pencil', 'teal')}<span>Coach me through the dispatcher’s handoff. What must they be able to find?
        What could we test before we build another feature?</span></blockquote>
    </div>
    <small class="demo-disclaimer">Fictional walkthrough. A coach response is not user validation.</small>`),

  recap: layout('demo-recap', `
    <dl class="guide-timing guide-timing-cards" data-guide-recap>
      <div class="guide-timing-card tone-slate">${chip('code', 'slate')}<div class="guide-area-copy"><dt>Feature check</dt><dd>Does the filter hide read messages?</dd></div></div>
      <div class="guide-timing-card tone-teal">${chip('target', 'teal')}<div class="guide-area-copy"><dt>User check</dt><dd>Can a new dispatcher find an older assignment that still needs action?</dd></div></div>
    </dl>
    <p class="guide-note demo-next-step tone-purple">${chip('flag', 'purple')}<span>Next: ask dispatchers to try a separate <strong>Needs action</strong> view before we build it.</span></p>
    <nav class="guide-links"><a class="guide-link-primary" href="#/deep-dive">Back to the guide</a><a href="${sources.core[1]}">HVE-Core documentation</a><button type="button" data-action="pause">Questions</button></nav>`),
};
