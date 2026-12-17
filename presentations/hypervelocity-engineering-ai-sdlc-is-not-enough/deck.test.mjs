/**
 * Check the presentation structure, content, visual direction, build, and server.
 * Parameters: none. Build the deck first.
 * Usage: npm run build && npm test
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { once } from 'node:events';
import { slides, sources, chapters, renderSlides, escapeHtml } from './deck.mjs';
import { qrMatrix, qrSvg } from './qr.mjs';
import { createPreviewServer } from './serve.mjs';
import { normalizeRect, toSlidePoint } from './annotations.mjs';
import { trackRelativeWindowPosition } from './speaker-window.mjs';
import { waveBackground } from './waves.mjs';
import { mergedSlideHash, setupCadence } from './cadence.mjs';
import { amplificationFrame, setupAmplification } from './amplification.mjs';
import { readinessFrame, setupReadiness } from './readiness.mjs';
import { setupOperatingModel } from './operating-model.mjs';
import { presenterMarkup } from './presenter-controls.mjs';

const text = html => html.replace(/<[^>]+>/g, ' ').replace(/&\w+;/g, ' ').trim();
const byId = Object.fromEntries(slides.map(slide => [slide.id, slide]));

test('introduction notes leave time for reveals, the optional clip, and audience responses', () => {
  let total = 0;
  for (const slide of slides.filter(slide => slide.part === 'leadership')) {
    const spoken = slide.notes.split('\n').filter(line => line !== '<click>' && !line.startsWith('[Optional:'));
    const words = spoken.join(' ').trim().split(/\s+/).length;
    assert.ok(words <= slide.minutes * 120, `${slide.id}: ${words} spoken words`);
    total += words;
  }
  assert.ok(total <= 1500, `${total} words leaves less than five minutes at 120 words per minute`);
  assert.match(byId.handoffs.notes, /<click>\nThe kitchen got faster\. Did anyone get dinner sooner\?/);
  assert.match(byId['feedback-window'].notes, /tests can pass[\s\S]*next feature can treat that guess as settled policy/);
  assert.match(byId['lifecycle-ai'].notes, /required independent review/);
  assert.match(byId['hve-core-open'].notes, /one team, one workflow, and one outcome/);
});

test('introduction sources and spoken paragraphs remain separate in the rendered notes', async () => {
  const built = await readFile(new URL('./dist/index.html', import.meta.url), 'utf8');
  for (const slide of slides.filter(slide => slide.part === 'leadership')) {
    const section = built.match(new RegExp(`<section id="${slide.id}"[\\s\\S]*?</section>`))[0];
    const paragraphs = slide.notes.split('\n').map(line => `<p>${escapeHtml(line.trim())}</p>`).join('');
    assert.ok(section.includes(`<aside class="notes">${paragraphs}<nav class="resources"`), slide.id);
    for (const key of slide.sources) assert.ok(section.includes(`href="${sources[key][1]}"`), `${slide.id}: ${key}`);
    assert.doesNotMatch(section.match(/<aside class="notes">([\s\S]*?)<\/aside>/)[1],
      /Presenter guidance|Talk track|Careful:/);
  }
});

test('the shorter introduction preserves the practitioner and demo durations', () => {
  assert.equal(new Set(slides.map(slide => slide.id)).size, slides.length);
  for (const [part, count, minutes] of [['leadership', 16, 18], ['deep-dive', 5, 10], ['demos', 6, 20]]) {
    const section = slides.filter(slide => slide.part === part);
    assert.equal(section.length, count);
    assert.equal(section.reduce((sum, item) => sum + item.minutes, 0), minutes);
    assert.ok(section.every(item => Number.isFinite(item.minutes) && item.minutes > 0));
  }
  assert.doesNotMatch(renderSlides(), /\u2014|&mdash;|&#(?:8212|x2014);/i);
});

test('slide order follows the approved narrative and pillar examples', () => {
  assert.deepEqual(slides.filter(slide => slide.part !== 'appendix').map(item => item.id), [
    'hve', 'outcomes-question', 'handoffs', 'feedback-window', 'production-early', 'outcomes-response', 'hve-model',
    'constraints-pillars', 'teams', 'design-thinking', 'accelerators', 'accelerator-example',
    'lifecycle-ai', 'outcomes-action', 'framework-toolkit', 'hve-core-open',
    'deep-dive', 'plugin-model', 'rpi', 'dt-coach', 'review',
    'apex-decision', 'demo-setup', 'apex-baseline', 'demo-rpi', 'demo-handoff', 'recap',
  ]);
  assert.equal(byId.hve.title, 'Hypervelocity Engineering<em>Why adding AI to the SDLC is not enough</em>');
  assert.equal((byId.hve.title.match(/<em>/g) ?? []).length, 1);
  assert.match(text(byId.hve.body), /Daniel Scott-Raynsford/);
  assert.match(byId.hve.body, /<span>Sr\. Partner Solution Architect • AI &amp; Apps • Microsoft EPS<\/span>/);
  assert.doesNotMatch(byId.hve.body, /cover-sub|cover-scope/);
  assert.match(text(byId['accelerator-example'].body), /Show the way[\s\S]*Write it down[\s\S]*Review and own[\s\S]*Teams adapt it[\s\S]*Update or retire/);
  assert.match(text(byId['lifecycle-ai'].body), /Discover[\s\S]*Operate[\s\S]*Security and review at every stage, not at the end[\s\S]*AI assists every stage, not only coding/);
  for (const role of ['Business', 'Design', 'Architecture', 'Assurance', 'Engineering', 'Data', 'Operations']) {
    assert.ok(text(byId['lifecycle-ai'].body).includes(role));
  }
  assert.match(text(byId['lifecycle-ai'].body), /Experts stay accountable and set review to match the risk/);
  assert.match(text(byId['lifecycle-ai'].body), /Check early\. Check again when the work changes/);
  assert.doesNotMatch(text(byId['lifecycle-ai'].body), /AI-powered product|Responsible AI/);
});

test('the appendix follows the recap and restores the original direct links without timing', () => {
  const appendix = slides.slice(slides.indexOf(byId.recap) + 1);
  assert.deepEqual(appendix.map(slide => slide.id), [
    'appendix', 'delivery-eras', 'agentic-cracks', 'dashboard-request',
    'team-example', 'design-example', 'lifecycle-example', 'team-support',
  ]);
  const rendered = renderSlides();
  for (const slide of appendix) {
    const section = rendered.match(new RegExp(`<section id="${slide.id}"[\\s\\S]*?</section>`))[0];
    assert.match(section, /data-part="appendix"/);
    assert.doesNotMatch(section, /data-timing=/);
    assert.equal(mergedSlideHash(`#/${slide.id}`), `#/${slide.id}`);
    assert.ok(slide.notes.length && slide.sources.length, slide.id);
    if (slide.id !== 'appendix') assert.ok(slide.body.length, slide.id);
  }
});

test('pillar details explain distinct practices and keep each example in its intended scope', async () => {
  const teams = byId.teams;
  assert.match(teams.body, /<div class="band purple"><span>Continuous alignment<\/span><\/div>/);
  assert.doesNotMatch(teams.body, /Support \+ escalation|Independent assurance|class="drop/);
  const design = byId['design-thinking'];
  assert.equal(design.title, 'Pillar 2: Design Thinking. <em>Validate value throughout.</em>');
  for (const phrase of ['Customer evidence can change any decision.', 'Explore', 'Focus', 'Test in real use',
    'Problem', 'Are we solving the right problem?', 'Solution', 'Does this idea help people?',
    'Implementation', 'Does it work in real use?']) {
    assert.ok(design.body.includes(phrase), phrase);
  }
  assert.match(design.body,
    /src="\.\/images\/design-thinking-customer-evidence\.png" width="1536" height="1024"[^>]+alt="[^"]+"/);
  assert.doesNotMatch(design.body, /fragment|Desirability|Viability|10x|50x|two-way|dt-space|method-note/);
  const designArt = await readFile(new URL('./images/design-thinking-customer-evidence.png', import.meta.url));
  assert.deepEqual(designArt.subarray(0, 8), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  assert.equal(designArt.toString('ascii', 12, 16), 'IHDR');
  assert.equal(designArt.readUInt32BE(16), 1536);
  assert.equal(designArt.readUInt32BE(20), 1024);
  assert.deepEqual(await readFile(new URL('./dist/images/design-thinking-customer-evidence.png', import.meta.url)),
    designArt);
  assert.ok(design.sources.includes('designcouncil'));
  const accelerators = byId.accelerators;
  assert.equal(accelerators.title, 'Pillar 3: Reusable accelerators.<br><em>Broader capability for every team.</em>');
  for (const phrase of ['AI agents', 'Agent Skills', 'Tools', 'Organizational', 'knowledge and guidance',
    'Security', 'SRE / Operations', 'UX design', 'Architecture', 'Technical programs',
    'Business programs', 'Data science', 'Engineering', 'Contributor onboarding',
    'Cross-role utilities', 'Product management', 'Other capabilities', 'Agentic capabilities',
    'One small team', 'People stay accountable.', 'Give every team access to reusable expertise.',
    'Build, collect, share, and govern capabilities teams can draw on.']) {
    assert.ok(text(accelerators.body).includes(phrase), phrase);
  }
  const capabilityList = accelerators.body.match(/<ul class="accelerator-capabilities"[^>]*>([\s\S]*?)<\/ul>/)?.[1];
  assert.ok(capabilityList);
  assert.equal((capabilityList.match(/<li class=/g) ?? []).length, 12);
  assert.equal((capabilityList.match(/<svg class="ico"/g) ?? []).length, 12);
  assert.equal((capabilityList.match(/aria-hidden="true" focusable="false"/g) ?? []).length, 12);
  const librarySymbols = [...capabilityList.matchAll(/data-capability="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(librarySymbols).size, 12);
  assert.match(accelerators.body, /aria-labelledby="accelerator-library-title"/);
  assert.match(accelerators.body, /<h3 id="accelerator-library-title">Agentic capabilities<\/h3>/);
  const teamGroup = accelerators.body.match(/<div class="accelerator-team"[^>]*>([\s\S]*?)<\/div>/)?.[1];
  assert.ok(teamGroup);
  const teamIcons = teamGroup.match(/<ul class="accelerator-team-icons"[^>]*>([\s\S]*?)<\/ul>/)?.[1];
  assert.ok(teamIcons);
  const teamSymbols = [...teamIcons.matchAll(/data-capability="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(teamSymbols, ['shield', 'pencil', 'layers', 'dashboard', 'target']);
  assert.ok(teamSymbols.every(symbol => librarySymbols.includes(symbol)));
  assert.equal((teamIcons.match(/role="img" aria-label="[^"]+ capability"/g) ?? []).length, 5);
  assert.match(teamGroup, /class="accelerator-team-art" src="\.\/images\/team-with-ai-capabilities\.png"/);
  assert.match(teamGroup, /<img[^>]+alt="[^"]+"/);
  assert.doesNotMatch(text(teamGroup), /Security|Data science/);
  assert.match(accelerators.body, /class="accelerator-arrow"[^>]+aria-hidden="true" focusable="false"/);
  assert.doesNotMatch(accelerators.body, /Examples of capabilities|accelerator-team-note|accelerator-roles/);
  assert.match(accelerators.body, /class="accelerator-book"[^>]+aria-hidden="true" focusable="false"/);
  const acceleratorArt = await readFile(new URL('./images/team-with-ai-capabilities.png', import.meta.url));
  assert.deepEqual(acceleratorArt.subarray(0, 8), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  assert.equal(acceleratorArt.readUInt32BE(16), 1536);
  assert.equal(acceleratorArt.readUInt32BE(20), 1024);
  assert.deepEqual(await readFile(new URL('./dist/images/team-with-ai-capabilities.png', import.meta.url)),
    acceleratorArt);
  assert.doesNotMatch(accelerators.body, /\bFund\b|cutaway|Secure platform baseline|Engineering baseline|fragment/);
  assert.ok(accelerators.sources.includes('accelerators'));
  assert.ok(accelerators.sources.includes('guide'));
  assert.ok(accelerators.sources.includes('roles'));
  const reuse = byId['accelerator-example'];
  assert.ok(!reuse.sources.includes('tutorial'));
  assert.equal((reuse.body.match(/<li class="tone-/g) ?? []).length, 5);
  assert.equal((reuse.body.match(/class="reuse-pin"[^>]+aria-hidden="true"/g) ?? []).length, 5);
  assert.match(reuse.body, /<figure class="reuse-scene"\s+aria-label="[^"]+"/);
  assert.match(text(reuse.body), /Contribute improvements back/);
  assert.doesNotMatch(text(reuse.body), /Lessons return/);
  assert.doesNotMatch(`${reuse.body} ${reuse.notes}`, /Friday|Monday|carrier integration|outline-box|dashed|fragment|completed|certified by/i);
});

test('the framework and toolkit slide distinguishes methods from technology', () => {
  const slide = byId['framework-toolkit'];
  assert.equal(slide.title, 'HVE is the framework.<br><em>HVE-Core is one toolkit.</em>');
  assert.ok(slide.sources.includes('core'));
  assert.match(slide.body, /<figure class="framework-scene"\s+aria-label="[^"]+"/);
  assert.equal((slide.body.match(/<article class="framework-panel tone-/g) ?? []).length, 2);
  assert.equal((slide.body.match(/<li class="framework-row/g) ?? []).length, 8);
  assert.equal((slide.body.match(/class="framework-chip" aria-hidden="true"/g) ?? []).length, 8);
  assert.equal((slide.body.match(/<div class="framework-loop" aria-hidden="true">/g) ?? []).length, 1);
  const content = text(slide.body);
  assert.match(content, /Principles and methods\s+Endures/);
  assert.match(content, /Enabling technology\s+Evolves rapidly/);
  assert.match(content, /1\s+Multidisciplinary teams[\s\S]*2\s+Design Thinking[\s\S]*3\s+Reusable accelerators[\s\S]*4\s+AI tooling/);
  assert.match(content, /HVE-Core\s+Toolkit\s+Agents, skills, instructions[\s\S]*AI assistants[\s\S]*AI models[\s\S]*Automated checks/);
  assert.match(content, /Tools help\s+apply the\s+principles/);
  assert.match(content, /Principles endure\. Technology evolves\.\s+Choose tools that help\. Keep the principles when tools change\./);
  assert.doesNotMatch(`${slide.title} ${slide.body} ${slide.notes}`, /dashed|certified|guarantee[sd]?\s+(results|savings)|—/i);
});


test('the published full duration includes the demo and preserves time for live DT Coach', async () => {
  const { presentation } = JSON.parse(await readFile(new URL('./package.json', import.meta.url), 'utf8'));
  assert.equal(presentation.duration, 48);
  assert.match(presentation.info, /48 minutes/);
  const demo = slides.filter(slide => slide.part === 'demos');
  const build = demo.findIndex(slide => slide.id === 'demo-rpi');
  assert.equal(demo.slice(0, build + 1).reduce((sum, item) => sum + item.minutes, 0), 14);
  assert.equal(byId['demo-handoff'].minutes, 4);
});

test('the guide and demo show a runnable installation and a new-session check', () => {
  for (const id of ['plugin-model', 'demo-setup']) {
    const body = byId[id].body;
    assert.match(body, /<code>copilot plugin marketplace add microsoft\/hve-core\ncopilot plugin install hve-core@hve-core<\/code>/);
    assert.match(body, /new (?:Copilot )?session[\s\S]*<code>rpi<\/code> and <code>design-thinking<\/code>/);
  }
  assert.match(byId['plugin-model'].body, /<dt>Core<\/dt>[\s\S]*<dt>Planning<\/dt>[\s\S]*<dt>Delivery<\/dt>[\s\S]*<dt>Trust &amp; Safety<\/dt>/);
  assert.match(byId['plugin-model'].notes, /All or the focused plugins you need, not both/);
});

test('the RPI guide starts with optional research and keeps standalone phases in order', () => {
  assert.match(byId.rpi.body, /\/rpi phase=research[\s\S]*\/rpi phase=plan[\s\S]*\/rpi phase=implement[\s\S]*\/rpi phase=review/);
  assert.equal((byId.rpi.body.match(/class="node rpi"/g) ?? []).length, 4);
  assert.equal((byId.rpi.body.match(/class="clear-hop"/g) ?? []).length, 3);
  assert.match(byId.rpi.body, /Between standalone phases, use <code>\/clear<\/code>/i);
  assert.match(byId.rpi.body, /Start at Plan<\/strong> if the change is clear/);
  assert.doesNotMatch(byId.rpi.body, /Follow-up/);
  assert.doesNotMatch(byId.rpi.notes, /Follow-up/);
  assert.match(byId.rpi.notes, /approve the scope before implementation/);
  assert.match(byId.rpi.notes, /fresh context by default/);
  assert.match(byId.rpi.body, /GitHub Copilot app[\s\S]*RPI Workflow canvas<\/strong> opens beside chat/);
  assert.match(byId.rpi.notes, /passes your input to the agent; the agent updates the files/);
});

test('Design Thinking frames a user problem before and after the build', () => {
  const slide = byId['dt-coach'];
  assert.match(slide.body, /\/design-thinking<\/code> starts DT Coach[\s\S]*Before coding[\s\S]*After coding/);
  assert.match(slide.notes, /\/design-thinking mode=rpi-handoff/);
});

test('specialist guidance gives engineers a command and a concrete prompt for each task', () => {
  const slide = byId.review;
  for (const [skill, prompt] of [
    ['/security mode=planning', 'Threat-model file uploads'],
    ['/security mode=review', 'Check this diff'],
    ['/backlog mode=decompose', 'Draft work items'],
    ['/ux-design mode=artifact op=sketch-structure', 'Sketch a dispatcher handoff screen'],
    ['/accessibility mode=review', 'Check keyboard access'],
    ['/responsible-ai mode=review', 'Can people review and override'],
  ]) assert.ok(slide.body.includes(`<code>${skill}</code></td><td>${prompt}`), skill);
  assert.match(slide.notes, /A qualified owner still reviews/);
});

test('the Apex demonstration builds a plausible feature, then tests the original problem', () => {
  assert.match(byId['apex-decision'].body, /before the next radio call/);
  assert.match(byId['apex-baseline'].body, /npm run dev[\s\S]*apex-signal-feed-baseline\.png[\s\S]*Mock data/);
  assert.match(byId['demo-rpi'].body, /\/rpi phase=full mode=manual[\s\S]*Mark as read[\s\S]*Unread only/);
  assert.match(byId['demo-rpi'].notes, /explicitly approve/);
  assert.match(byId['demo-rpi'].notes, /labelled prepared results/);
  assert.match(byId['demo-handoff'].body, /Unread only hides it[\s\S]*assignment still needs action/);
  assert.match(byId['demo-handoff'].body, /\/design-thinking project-slug=kaiju-dispatch-handoff/);
  assert.match(byId['demo-handoff'].notes, /A coach response is not user validation/);
  assert.match(byId.recap.body, /Feature check[\s\S]*User check[\s\S]*Needs action/);
  const demoText = slides.filter(({ part }) => part === 'demos').map(({ title, body, notes }) =>
    `${title} ${body} ${notes}`).join(' ');
  assert.doesNotMatch(demoText, /Single-Save|chooseCityToSave|Bremerton|Olympia|which city/i);
});

test('the baseline screenshot and its license ship locally', async () => {
  const image = await readFile(new URL('./dist/images/apex-signal-feed-baseline.png', import.meta.url));
  assert.equal(image.toString('ascii', 1, 4), 'PNG');
  assert.match(byId['apex-baseline'].body, /alt="Apex Signal Feed with mock updates[^"]+"/);
  const license = await readFile(new URL('./dist/images/apex-signal-feed-license.txt', import.meta.url), 'utf8');
  assert.match(license, /MIT License\r?\n\r?\nCopyright \(c\) 2026 Apex Dynamics Response Systems/);
});

test('assumption motion shows a business decision carried into later implementation', async () => {
  const slide = byId['feedback-window'];
  assert.equal(slide.minutes, 1.5);
  assert.equal(slide.title, 'Unanswered questions become<br><em>business decisions in code.</em>');
  const content = text(slide.body);
  for (const phrase of ['Business question', 'Still open', 'PM / SME / customer',
    'Design + planning', 'Implementation + testing', 'More decisions.', 'Validation lags.',
    'Developer / agent', 'Agent makes an assumption', 'Business rule in code',
    'Unvalidated rule', 'Same assumption spreads', 'Reused as the starting point',
    'Product behaviour', 'Tests', 'Later increments',
    'The question is still open.', 'The product already contains an answer.']) {
    assert.ok(content.includes(phrase), phrase);
  }
  assert.equal((slide.body.match(/class="business-question"/g) ?? []).length, 1);
  assert.equal((slide.body.match(/class="cycle-runner"/g) ?? []).length, 2);
  assert.equal((slide.body.match(/class="rule-output"/g) ?? []).length, 3);
  assert.equal((slide.body.match(/class="rule-tag">Unvalidated rule/g) ?? []).length, 4);
  assert.equal((slide.body.match(/class="rule-copy"/g) ?? []).length, 9);
  assert.match(slide.body, /class="pending-stop"/);
  assert.equal((slide.body.match(/class="rule-branch"/g) ?? []).length, 3);
  assert.match(slide.body, /class="rule-return"/);
  const returnBranches = slide.body.match(/class="rule-return-branches" d="([^"]+)"/)[1];
  assert.equal((returnBranches.match(/M/g) ?? []).length, 3);
  const returnPath = slide.body.match(/class="rule-return" d="([^"]+)"/)[1];
  assert.equal((returnPath.match(/Q/g) ?? []).length, 2);
  assert.match(returnPath, /M1148 76V284Q1148 324 1108 324H614Q574 324 574 284V246/);
  assert.match(slide.body, /class="rule-heads" d="M568 256L574 246L580 256"/);
  const slideTheme = await readFile(new URL('./theme.css', import.meta.url), 'utf8');
  assert.match(slideTheme, /\.amplification-diagram \.rule-choice \{[^}]*top: 258px;[^}]*height: 58px;/);
  assert.match(slide.body, /data-amplification data-copies="3"/);
  assert.doesNotMatch(slide.body, /choice-icon|lane-row|decision-transfer|Chooses a default/);
  assert.doesNotMatch(slide.body, /Illustrative|not to scale|Keep useful ceremonies|Direct route|Customer decision owner|time \+ authority|fragment|Friday|Monday|chatbot|carrier/i);
  assert.doesNotMatch(slide.notes, /Friday|Monday|order-status|carrier|chatbot/i);
  const theme = await readFile(new URL('./theme.css', import.meta.url), 'utf8');
  assert.match(theme, /\.amplification-diagram \{ position: relative; width: 1152px; height: 332px;/);
  assert.match(theme, /\.amplification-diagram \.loop-build \{ left: 574px; --diameter: 156px;/);
  const rendered = renderSlides().match(/<section id="feedback-window"[\s\S]*?<\/section>/)[0];
  assert.match(rendered, /data-amplification-action="replay"/);
  assert.match(rendered, /data-amplification-action="pause"/);
});

test('readiness motion shows late checks, excess arrivals, and rework', async () => {
  const slide = byId['production-early'];
  assert.equal(slide.title, 'Features arrive faster.<br><em>Production readiness falls behind.</em>');
  assert.equal(slide.minutes, 1.25);
  assert.match(slide.body, /data-readiness data-pending="7"/);
  assert.equal((slide.body.match(/class="cycle-runner"/g) ?? []).length, 2);
  assert.equal((slide.body.match(/class="queued-feature"/g) ?? []).length, 7);
  for (const phrase of [
    'Waiting features', 'Acceptance tests', 'Assurance checks', 'Release readiness', 'Work still arrives late',
    'Faster arrivals', 'Value waits', 'Late rework', 'More unfinished readiness work.',
  ]) assert.ok(text(slide.body).includes(phrase), phrase);
  assert.match(slide.body, /class="readiness-return" d="M920 260V300Q920 320 900 320H204Q184 320 184 300V226"/);
  assert.match(slide.body, /class="feature-caption"><span>Faster arrivals<\/span>/);
  assert.match(slide.body, /class="readiness-caption"><span>Work still arrives late<\/span>/);
  assert.doesNotMatch(slide.body, /Illustrative|not to scale|Involved from the start|Shift assurance|participate throughout|Security \+ ops|Release \+ SRE/);
  const rendered = renderSlides().match(/<section id="production-early"[\s\S]*?<\/section>/)[0];
  assert.match(rendered, /data-readiness-action="replay"/);
  assert.match(rendered, /data-readiness-action="pause"/);
  const theme = await readFile(new URL('./theme.css', import.meta.url), 'utf8');
  assert.match(theme, /\.readiness-diagram :is\(\.loop-name, \.backlog-heading\) \{ top: 10px;/);
  assert.match(theme, /\.readiness-diagram :is\(\.feature-caption, \.backlog-caption, \.readiness-caption\) \{ top: 274px;/);
  assert.match(theme, /\.readiness-diagram \.rework-caption \{[^}]*background: var\(--paper\)/);
  assert.match(theme, /\.readiness-diagram :is\(\.feature-caption, \.readiness-caption\) span \{[^}]*background: var\(--paper\)/);
});

test('the HVE model uses the selected large circular learning loop', async () => {
  const slide = byId['hve-model'];
  assert.equal(slide.title,
    'Hypervelocity Engineering<br><em>How we change the delivery operating model</em>');
  assert.equal((slide.body.match(/class="model-step fragment"/g) ?? []).length, 1);
  assert.match(slide.body, /data-fragment-index="0"/);
  assert.match(slide.body, /data-operating-model data-stage="complete"/);
  assert.match(slide.body, /class="learning-circle" cx="576" cy="182" r="166"/);
  assert.equal((slide.body.match(/class="model-arrowhead"/g) ?? []).length, 4);
  for (const angle of [0, 90, 180, 270]) {
    assert.ok(slide.body.includes(
      `class="model-arrowhead" d="M566 6L576 16L566 26" transform="rotate(${angle} 576 182)"`,
    ));
  }
  assert.doesNotMatch(slide.body, /model-sweep/);
  assert.match(slide.body, /viewBox="0 0 1152 364"/);
  assert.match(text(slide.body), /Customer \+ expert crew/);
  assert.match(text(slide.body), /Short feedback cycles/);
  for (const name of ['Product + design', 'Engineering + testing', 'Security + operations', 'Release + service']) {
    assert.ok(text(slide.body).includes(name));
  }
  assert.doesNotMatch(slide.body, /model-assurance|AI \+ prepared foundations|Continuous assurance/);
  assert.doesNotMatch(slide.body, /HVE-Core|GitHub Copilot|Multidisciplinary teams|Design Thinking/);
  assert.doesNotMatch(slide.notes, /six active seconds|Motion pauses/);
  for (const file of ['operating-model.mjs']) {
    assert.equal(
      await readFile(new URL(`./dist/${file}`, import.meta.url), 'utf8'),
      await readFile(new URL(`./${file}`, import.meta.url), 'utf8'),
    );
  }
  const presentation = await readFile(new URL('./presentation.mjs', import.meta.url), 'utf8');
  assert.match(presentation, /setupOperatingModel\(deck\)/);
  const theme = await readFile(new URL('./theme.css', import.meta.url), 'utf8');
  assert.match(theme, /\.operating-model \.learning-centre \{[^}]*width: 220px; height: 220px;/);
  assert.match(theme, /#hve-model h2 em \{ font-size: 36px; font-weight: 500;/);
  assert.match(theme, /\.operating-model \.model-arrowhead \{ stroke: var\(--purple\); stroke-width: 4;/);
  assert.match(theme, /\.operating-model \.learning-stage\.validation \{[^}]*background: transparent;/);
  assert.doesNotMatch(theme, /\.operating-model \.model-sweep/);
});

test('the pillar overview reveals four unnumbered structural pillars', async () => {
  const slide = byId['constraints-pillars'];
  assert.equal(slide.title, 'Four pillars address<br><em>the challenges exposed by AI-accelerated delivery.</em>');
  assert.equal((slide.body.match(/class="pillar-column fragment"/g) ?? []).length, 4);
  assert.deepEqual([...slide.body.matchAll(/data-fragment-index="(\d)"/g)].map(match => Number(match[1])), [0, 1, 2, 3]);
  assert.equal((slide.body.match(/class="pillar-practice"/g) ?? []).length, 4);
  assert.doesNotMatch(slide.body, /column-number|pillar-number|class="grid pair"/);
  for (const pillar of ['Multidisciplinary teams', 'Design Thinking', 'Reusable accelerators', 'AI throughout']) {
    assert.ok(text(slide.body).includes(pillar));
  }
  assert.doesNotMatch(slide.body, /Inspect|Compare practices|Adapt|Then inspect again|class="strip"/);
  const theme = await readFile(new URL('./theme.css', import.meta.url), 'utf8');
  assert.match(theme, /#constraints-pillars \.pillar-practice strong \{[^}]*font-size: 27px/);
  assert.match(theme, /#constraints-pillars \.pillar-practice \{[^}]*padding: 20px 24px/);
  assert.match(theme, /border-left: 1px dashed var\(--edge\)/);
  assert.match(theme, /body:not\(\.deck-ready\) #constraints-pillars \.pillar-column.fragment/);
  assert.match(theme, /\.reveal.overview #constraints-pillars \.pillar-column.fragment/);
  assert.match(theme, /html.print-pdf #constraints-pillars \.pillar-column.fragment \{ opacity: 1; visibility: visible; transition: none;/);
  assert.doesNotMatch(slide.title, /constraints/i);
  assert.match(slide.body, /Established practices, refined through Microsoft ISE delivery/);
  assert.match(slide.body, /customer co-engineering and Forward Deployed Engineering experience/);
  assert.doesNotMatch(slide.body, /proven|guaranteed/i);
  assert.ok(slide.sources.includes('fde'));
});

test('pillar details share the approved bottom-left number and numbered introduction headings', async () => {
  const html = renderSlides();
  const pillars = [
    ['teams', 1], ['design-thinking', 2], ['accelerators', 3], ['accelerator-example', 3], ['lifecycle-ai', 4],
    ['team-example', 1], ['design-example', 2], ['lifecycle-example', 4],
  ];
  assert.equal((html.match(/class="pillar-backdrop"/g) ?? []).length, pillars.length);
  for (const [id, number] of pillars) {
    const section = html.match(new RegExp(`<section id="${id}"[\\s\\S]*?</section>`))[0];
    assert.match(section, new RegExp(`font-size="585" font-weight="650">${number}</text>`));
    assert.match(section, /class="pillar-backdrop"[^>]*aria-hidden="true" focusable="false"/);
    assert.match(section, /x="64" y="700" text-anchor="start"/);
    assert.ok(section.indexOf('class="slide-wave"') < section.indexOf('class="pillar-backdrop"'));
    assert.ok(section.indexOf('class="pillar-backdrop"') < section.indexOf('<h2>'));
    if (byId[id].part === 'leadership' && id !== 'accelerator-example') {
      const separator = id === 'design-thinking' ? ' ' : '<br>';
      assert.match(byId[id].title, new RegExp(`^Pillar ${number}: [^<]+\\.${separator}<em>[^<]+\\.</em>$`));
    }
  }
  const theme = await readFile(new URL('./theme.css', import.meta.url), 'utf8');
  assert.match(theme, /\.pillar-backdrop \{[^}]*z-index: 1;[^}]*opacity: 0.07;[^}]*pointer-events: none;/);
  assert.match(theme, /\.pillar-backdrop ~ \.slide-content \{ z-index: 2; \}/);
});

test('the handoffs slide keeps the three sweeping loops and assurance', () => {
  const slide = byId.handoffs;
  assert.equal(slide.title, 'Development got faster.<br><em>The operating model did not.</em>');
  const content = text(slide.body);
  for (const phrase of ['Planning + decisions', 'Implementation + testing', 'Review + learning',
    'Human handoff', 'Decision wait', 'Review queue', 'Security, quality, and operations checks stay.',
    'Illustrative rhythms, not measured durations.',
    'Faster implementation needs faster learning and decisions, not fewer checks.']) {
    assert.ok(content.includes(phrase), phrase);
  }
  assert.equal((slide.body.match(/class="cycle-runner"/g) ?? []).length, 3);
  assert.equal((slide.body.match(/class="increment"/g) ?? []).length, 3);
  assert.match(slide.body, /data-cadence data-phase="2"/);
  assert.match(slide.body, /class="former-disc"/);
  assert.deepEqual([...slide.body.matchAll(/data-fragment-index="(\d)" data-cadence-phase="(\d)"/g)]
    .map(([, index, phase]) => [Number(index), Number(phase)]), [[0, 1], [1, 2]]);
  assert.equal(byId['ai-implementation'], undefined);
  assert.equal(byId['outcome-waiting'], undefined);
  assert.doesNotMatch(slide.body, /class="lane|Time saved|\d+%/);
});

function motionTarget() {
  const listeners = new Map();
  const classes = new Set();
  return {
    dataset: {},
    attributes: {},
    style: {},
    classList: {
      add: value => classes.add(value),
      remove: value => classes.delete(value),
      contains: value => classes.has(value),
      toggle(value, enabled) { enabled ? classes.add(value) : classes.delete(value); },
    },
    setAttribute(name, value) { this.attributes[name] = value; },
    addEventListener(name, callback) {
      const callbacks = listeners.get(name) ?? [];
      callbacks.push(callback);
      listeners.set(name, callbacks);
    },
    emit(name, event = {}) { listeners.get(name)?.forEach(callback => callback(event)); },
  };
}

function operatingModelHarness({ reducedMotion = false, pdf = false } = {}) {
  const step = motionTarget();
  const serial = motionTarget();
  const learning = motionTarget();
  const figure = motionTarget();
  figure.querySelector = selector => ({
    '.model-step': step, '.serial': serial, '.model-learning': learning,
  })[selector];
  const slide = { querySelector: selector => ({
    '[data-operating-model]': figure,
  })[selector] };
  const document = Object.assign(motionTarget(), {
    documentElement: motionTarget(), querySelector: () => slide, hidden: false,
  });
  if (pdf) document.documentElement.classList.add('print-pdf');
  const reduced = Object.assign(motionTarget(), { matches: reducedMotion });
  const view = Object.assign(motionTarget(), { document, matchMedia: () => reduced });
  const deck = Object.assign(motionTarget(), {
    current: slide, overview: false, paused: false,
    getCurrentSlide() { return this.current; },
    isOverview() { return this.overview; },
    isPaused() { return this.paused; },
  });
  deck.on = deck.addEventListener;
  setupOperatingModel(deck, view);
  return { deck, view, reduced, step, serial, learning, figure, slide };
}

test('operating model uses one native fragment to replace serial handoffs with shared learning', () => {
  const h = operatingModelHarness();
  assert.equal(h.figure.dataset.stage, 'serial');
  assert.equal(h.learning.attributes['aria-hidden'], 'true');
  h.step.classList.add('visible');
  h.deck.emit('fragmentshown');
  assert.equal(h.figure.dataset.stage, 'learning');
  assert.equal(h.serial.attributes['aria-hidden'], 'true');
  assert.equal(h.learning.attributes['aria-hidden'], 'false');
  h.step.classList.remove('visible');
  h.deck.emit('fragmenthidden');
  assert.equal(h.figure.dataset.stage, 'serial');
});

test('operating model static modes show both views and preserve native fragment state', () => {
  for (const options of [{ reducedMotion: true }, { pdf: true }]) {
    const h = operatingModelHarness(options);
    assert.equal(h.figure.dataset.stage, 'complete');
    assert.equal(h.step.classList.contains('disabled'), true);
    assert.equal(h.serial.attributes['aria-hidden'], 'false');
    assert.equal(h.learning.attributes['aria-hidden'], 'false');
  }
  const h = operatingModelHarness();
  h.step.classList.add('visible');
  h.deck.emit('fragmentshown');
  h.deck.overview = true;
  h.deck.emit('overviewshown');
  assert.equal(h.figure.dataset.stage, 'complete');
  h.deck.overview = false;
  h.deck.emit('overviewhidden');
  assert.equal(h.figure.dataset.stage, 'learning');
  h.view.emit('beforeprint');
  assert.equal(h.figure.dataset.stage, 'complete');
  assert.equal(h.step.classList.contains('disabled'), true);
  h.view.emit('afterprint');
  assert.equal(h.figure.dataset.stage, 'learning');
  assert.equal(h.step.classList.contains('disabled'), false);
  h.reduced.matches = true;
  h.reduced.emit('change');
  assert.equal(h.figure.dataset.stage, 'complete');
  h.reduced.matches = false;
  h.reduced.emit('change');
  assert.equal(h.figure.dataset.stage, 'learning');
  h.deck.current = {};
  h.deck.emit('slidechanged');
  assert.equal(h.figure.dataset.stage, 'complete');
  h.deck.current = h.slide;
  h.deck.emit('slidechanged');
  assert.equal(h.figure.dataset.stage, 'learning');
});

test('operating model keeps its static circle across pause, visibility and page lifecycle changes', async () => {
  const source = await readFile(new URL('./operating-model.mjs', import.meta.url), 'utf8');
  assert.doesNotMatch(source, /\.animate\(|requestAnimationFrame|setInterval|model-sweep/);
  const h = operatingModelHarness();
  h.step.classList.add('visible');
  h.deck.emit('fragmentshown');
  assert.equal(h.figure.dataset.stage, 'learning');
  h.deck.paused = true;
  h.deck.emit('paused');
  assert.equal(h.figure.dataset.stage, 'learning');
  h.deck.paused = false;
  h.deck.emit('resumed');
  assert.equal(h.figure.dataset.stage, 'learning');
  h.view.document.hidden = true;
  h.view.document.emit('visibilitychange');
  assert.equal(h.figure.dataset.stage, 'learning');
  h.view.document.hidden = false;
  h.view.document.emit('visibilitychange');
  assert.equal(h.figure.dataset.stage, 'learning');
  h.view.emit('pagehide');
  assert.equal(h.figure.dataset.stage, 'complete');
  assert.equal(h.step.classList.contains('disabled'), true);
  h.view.emit('pageshow');
  assert.equal(h.figure.dataset.stage, 'learning');
  assert.equal(h.step.classList.contains('disabled'), false);
});

function cadenceHarness({ reducedMotion = false, pdf = false } = {}) {
  const target = motionTarget;
  const animations = [];
  const captionCues = [];
  const runners = Array.from({ length: 3 }, () => ({
    animate(keyframes, options) {
      assert.equal(options.duration, 6000);
      assert.equal(options.iterations, Infinity);
      assert.deepEqual(keyframes, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }]);
      const animation = {
        playbackRate: 1,
        playState: 'running',
        play() { this.playState = 'running'; },
        pause() { this.playState = 'paused'; },
        cancel() { this.playState = 'idle'; },
        updatePlaybackRate(rate) { this.playbackRate = rate; },
      };
      animations.push(animation);
      return animation;
    },
  }));
  const figure = target();
  const caption = target();
  caption.replaceChildren = (...children) => {
    caption.children = children;
    caption.textContent = children.map(child => child.textContent).join('');
  };
  caption.animate = (keyframes, options) => {
    const animation = {
      keyframes,
      options,
      playState: 'running',
      play() { this.playState = 'running'; },
      pause() { this.playState = 'paused'; },
      cancel() { this.playState = 'idle'; },
    };
    captionCues.push(animation);
    return animation;
  };
  const replay = target();
  const pause = target();
  const steps = [1, 2].map(phase => Object.assign(target(), { dataset: { cadencePhase: String(phase) } }));
  figure.querySelector = selector => selector === '.phase-caption' ? caption : null;
  figure.querySelectorAll = selector => ({ '.cadence-step': steps, '.cycle-runner': runners })[selector] ?? [];
  const slide = {
    querySelector: selector => ({
      '[data-cadence]': figure,
      '[data-cadence-action="replay"]': replay,
      '[data-cadence-action="pause"]': pause,
    })[selector] ?? null,
  };
  const document = Object.assign(target(), {
    hidden: false,
    documentElement: target(),
    querySelector: selector => selector === '#handoffs' ? slide : null,
    createElement: name => Object.assign(target(), { tagName: name.toUpperCase() }),
    createTextNode: textContent => ({ textContent }),
  });
  if (pdf) document.documentElement.classList.add('print-pdf');
  const reduced = Object.assign(target(), { matches: reducedMotion });
  const frames = new Map();
  let nextFrame = 0;
  let now = 0;
  const view = Object.assign(target(), {
    document,
    matchMedia: () => reduced,
    requestAnimationFrame(callback) { frames.set(++nextFrame, callback); return nextFrame; },
    cancelAnimationFrame(id) { frames.delete(id); },
  });
  const deck = Object.assign(target(), {
    current: slide,
    overview: false,
    paused: false,
    getCurrentSlide() { return this.current; },
    isOverview() { return this.overview; },
    isPaused() { return this.paused; },
  });
  deck.on = deck.addEventListener;
  setupCadence(deck, view);
  return {
    deck, view, document, reduced, figure, caption, steps, replay, pause, animations, captionCues, slide, frames,
    advance(milliseconds) {
      now += milliseconds;
      const pending = [...frames.values()];
      frames.clear();
      pending.forEach(callback => callback(now));
    },
    phase(value) {
      steps.forEach((step, index) => step.classList.toggle('visible', index < value));
      deck.emit(value ? 'fragmentshown' : 'fragmenthidden');
    },
  };
}

test('phase captions keep their words and emphasize the selected phrases without a counter', () => {
  const h = cadenceHarness();
  const phrases = ['Long build cycles', 'Implementation accelerates.',
    'Decision waits, review queues, and handoff overhead'];
  assert.equal(h.captionCues.length, 0);
  for (let phase = 0; phase < 3; phase++) {
    h.phase(phase);
    assert.equal(h.caption.children[0].tagName, 'STRONG');
    assert.equal(h.caption.children[0].textContent, phrases[phase]);
    assert.doesNotMatch(h.caption.textContent, /\d/);
  }
  assert.equal(h.captionCues.length, 2);
  for (const cue of h.captionCues) {
    assert.deepEqual(cue.keyframes, [{ opacity: .7 }, { opacity: 1 }]);
    assert.deepEqual(cue.options, { duration: 260, easing: 'ease-out' });
  }
  h.deck.emit('fragmentshown');
  h.replay.emit('click');
  assert.equal(h.captionCues.length, 2);
  assert.match(byId.handoffs.body, /<strong>Decision waits, review queues, and handoff overhead<\/strong> now set the pace/);
  assert.doesNotMatch(byId.handoffs.body, /phase-count|caption-row|1\s*\/\s*3/);
});

test('caption cues pause with the deck and remain absent in complete static views', () => {
  const h = cadenceHarness();
  h.phase(1);
  const cue = h.captionCues.at(-1);
  h.pause.emit('click');
  assert.equal(cue.playState, 'paused');
  h.pause.emit('click');
  assert.equal(cue.playState, 'running');
  cue.playState = 'finished';
  h.document.emit('visibilitychange');
  assert.equal(cue.playState, 'finished');
  h.view.emit('beforeprint');
  assert.equal(cue.playState, 'idle');
  assert.equal(h.captionCues.length, 1);
  assert.match(h.caption.textContent, /^Decision waits/);
  for (const options of [{ reducedMotion: true }, { pdf: true }]) {
    assert.equal(cadenceHarness(options).captionCues.length, 0);
  }
});

test('native fragment changes preserve rotation position and only accelerate implementation', () => {
  const h = cadenceHarness();
  assert.equal(h.figure.dataset.phase, '0');
  assert.match(h.caption.textContent, /^Long build cycles/);
  const original = [...h.animations];
  assert.deepEqual(h.animations.map(animation => animation.playbackRate), [1, 1, 1]);
  for (const phase of [1, 2, 1, 0]) {
    h.phase(phase);
    assert.equal(h.figure.dataset.phase, String(phase));
    assert.deepEqual(h.animations, original);
    assert.deepEqual(h.animations.map(animation => animation.playbackRate), [1, phase ? 5 : 1, 1]);
  }
  h.phase(2);
  assert.match(h.caption.textContent, /^Decision waits, review queues/);
});

test('each loop phase settles after six active seconds and replay preserves its phase', () => {
  const h = cadenceHarness();
  h.phase(2);
  h.advance(0);
  h.advance(5999);
  assert.equal(h.pause.disabled, false);
  h.advance(1);
  assert.ok(h.animations.every(animation => animation.playState === 'paused'));
  assert.equal(h.pause.disabled, true);
  assert.equal(h.frames.size, 0);
  h.replay.emit('click');
  assert.equal(h.figure.dataset.phase, '2');
  assert.ok(h.animations.every(animation => animation.currentTime === 0 && animation.playState === 'running'));
  assert.equal(h.pause.disabled, false);
});

test('manual pause, hidden pages, and deck pause freeze motion and its time budget', () => {
  const h = cadenceHarness();
  h.advance(0);
  h.advance(1000);
  h.pause.emit('click');
  assert.equal(h.pause.textContent, 'Resume motion');
  assert.equal(h.pause.attributes['aria-pressed'], 'true');
  assert.equal(h.frames.size, 0);
  h.advance(10000);
  h.pause.emit('click');
  h.advance(0);
  h.advance(1000);
  h.document.hidden = true;
  h.document.emit('visibilitychange');
  assert.equal(h.frames.size, 0);
  assert.ok(h.animations.every(animation => animation.playState === 'paused'));
  h.advance(10000);
  h.document.hidden = false;
  h.document.emit('visibilitychange');
  h.advance(0);
  h.deck.paused = true;
  h.deck.emit('paused');
  assert.equal(h.frames.size, 0);
  h.advance(10000);
  h.deck.paused = false;
  h.deck.emit('resumed');
  h.advance(0);
  h.advance(3999);
  assert.equal(h.pause.disabled, false);
  h.advance(1);
  assert.equal(h.pause.disabled, true);
});

test('overview and print show the full comparison and restore the presenter phase', () => {
  const h = cadenceHarness();
  h.phase(1);
  h.deck.overview = true;
  h.deck.emit('overviewshown');
  assert.equal(h.figure.dataset.phase, '2');
  assert.equal(h.replay.hidden, true);
  assert.equal(h.frames.size, 0);
  h.deck.overview = false;
  h.deck.emit('overviewhidden');
  assert.equal(h.figure.dataset.phase, '1');
  assert.equal(h.replay.hidden, false);
  h.pause.emit('click');
  h.view.emit('beforeprint');
  assert.equal(h.figure.dataset.phase, '2');
  assert.ok(h.steps.every(step => step.classList.contains('disabled')));
  h.view.emit('afterprint');
  assert.equal(h.figure.dataset.phase, '1');
  assert.equal(h.pause.textContent, 'Resume motion');
  assert.equal(h.frames.size, 0);
  assert.ok(h.steps.every(step => !step.classList.contains('disabled')));
});

test('reduced motion and PDF layout have a complete static view without extra phase steps', () => {
  for (const options of [{ reducedMotion: true }, { pdf: true }]) {
    const h = cadenceHarness(options);
    assert.equal(h.figure.dataset.phase, '2');
    assert.equal(h.animations.length, 0);
    assert.equal(h.frames.size, 0);
    assert.equal(h.pause.hidden, true);
    assert.ok(h.steps.every(step => step.classList.contains('disabled')));
  }
  const h = cadenceHarness({ reducedMotion: true });
  h.reduced.matches = false;
  h.reduced.emit('change');
  assert.equal(h.figure.dataset.phase, '0');
  assert.equal(h.animations.length, 3);
  h.reduced.matches = true;
  h.reduced.emit('change');
  assert.equal(h.figure.dataset.phase, '2');
  assert.equal(h.frames.size, 0);
  assert.ok(h.animations.every(animation => animation.playState === 'paused'));
});

test('leaving the slide or page cancels motion and re-entry restores native fragment state', () => {
  const h = cadenceHarness();
  h.phase(2);
  h.deck.current = {};
  h.deck.emit('slidechanged');
  assert.equal(h.frames.size, 0);
  assert.ok(h.animations.every(animation => animation.playState === 'idle'));
  h.deck.current = h.slide;
  h.deck.emit('slidechanged');
  assert.equal(h.figure.dataset.phase, '2');
  assert.equal(h.animations.length, 6);
  h.view.emit('pagehide');
  assert.equal(h.frames.size, 0);
  assert.ok(h.animations.every(animation => animation.playState === 'idle'));
  h.view.emit('pageshow', { persisted: true });
  assert.equal(h.animations.length, 9);
  assert.equal(h.figure.dataset.phase, '2');
});

test('merged slide hashes preserve the corresponding phase without adding sections', async () => {
  assert.equal(mergedSlideHash('#/ai-implementation'), '#/handoffs/0');
  assert.equal(mergedSlideHash('#/outcome-waiting'), '#/handoffs/1');
  assert.equal(mergedSlideHash('#/cost'), '#/recap');
  assert.equal(mergedSlideHash('#/outcome-measures'), '#/recap');
  assert.equal(mergedSlideHash('#/adoption-commitments'), '#/review');
  assert.equal(mergedSlideHash('#/team-pass'), '#/recap');
  for (const [previous, replacement] of [
    ['handoff-contract', 'demo-rpi'], ['toolkit', 'plugin-model'], ['context', 'rpi'],
    ['demo-route', 'apex-decision'], ['demo-install', 'demo-setup'], ['demo-discovery', 'demo-handoff'],
  ]) {
    assert.equal(mergedSlideHash(`#/${previous}`), `#/${replacement}`);
    assert.ok(byId[replacement]);
  }
  assert.equal(mergedSlideHash('#/practitioner-workflow'), '#/dt-coach');
  for (const hash of ['', '#/outcomes-question', '#/handoffs', '#/handoffs/0', '#/teams', '#/unknown', '#/cost/0',
    '#/dt-coach']) {
    assert.equal(mergedSlideHash(hash), hash);
  }
  const presentation = await readFile(new URL('./presentation.mjs', import.meta.url), 'utf8');
  assert.ok(presentation.indexOf("window.addEventListener('hashchange', canonicalizeHash)") <
    presentation.indexOf('const deck = new Reveal'));
  assert.match(presentation, /setupCadence\(deck\)/);
  assert.match(presentation, /setupAmplification\(deck\)/);
});

function amplificationHarness({ reducedMotion = false, pdf = false, readiness = false } = {}) {
  const target = motionTarget;
  const runners = [target(), target()];
  const tokens = [target(), target(), target()];
  const copies = Array.from({ length: readiness ? 7 : 9 }, (_, index) =>
    Object.assign(target(), { dataset: { pass: String(index % 3 + 1) } }));
  const path = () => Object.assign(target(), {
    getTotalLength: () => 100,
    getPointAtLength: value => ({ x: value, y: value / 2 }),
  });
  const branches = [path(), path(), path()];
  const returnPath = path();
  const returnToken = target();
  const figure = target();
  figure.querySelectorAll = selector => ({
    '.cycle-runner': runners, '.rule-branch': branches, '.rule-token': tokens, '.rule-copy': copies,
    '.queued-feature': copies,
  })[selector] ?? [];
  figure.querySelector = selector => ({
    '.rule-return': returnPath, '.return-token': returnToken,
    '.feature-arrival': branches[0], '.arrival-token': tokens[0],
    '.readiness-route': branches[1], '.readiness-token': tokens[1],
    '.readiness-return': returnPath, '.rework-token': returnToken,
  })[selector];
  const replay = target();
  const pause = target();
  const controls = readiness ? 'readiness' : 'amplification';
  const slide = { querySelector: selector => ({
    [`[data-${controls}]`]: figure,
    [`[data-${controls}-action="replay"]`]: replay,
    [`[data-${controls}-action="pause"]`]: pause,
  })[selector] };
  const document = Object.assign(target(), {
    hidden: false, documentElement: target(), querySelector: () => slide,
  });
  if (pdf) document.documentElement.classList.add('print-pdf');
  const reduced = Object.assign(target(), { matches: reducedMotion });
  const frames = new Map();
  let id = 0;
  let now = 0;
  const view = Object.assign(target(), {
    document, matchMedia: () => reduced,
    requestAnimationFrame(callback) { frames.set(++id, callback); return id; },
    cancelAnimationFrame(key) { frames.delete(key); },
  });
  const deck = Object.assign(target(), {
    current: slide, overview: false, paused: false,
    getCurrentSlide() { return this.current; },
    isOverview() { return this.overview; },
    isPaused() { return this.paused; },
  });
  deck.on = deck.addEventListener;
  (readiness ? setupReadiness : setupAmplification)(deck, view);
  return {
    deck, view, document, figure, runners, tokens, copies, returnToken, replay, pause, reduced, frames, slide,
    advance(milliseconds) {
      now += milliseconds;
      const pending = [...frames.values()];
      frames.clear();
      pending.forEach(callback => callback(now));
    },
  };
}

test('amplification copies one rule on each fast turn and returns it before the next emission', () => {
  for (const [time, count] of [[0, 0], [999, 0], [1000, 1], [2999, 1], [3000, 2], [5000, 3], [6000, 3]]) {
    assert.equal(amplificationFrame(time).copies, count);
  }
  assert.equal(amplificationFrame(750).outward, .5);
  assert.equal(amplificationFrame(1400).returning, .5);
  assert.equal(amplificationFrame(1800).returning, null);
  assert.equal(amplificationFrame(2500).outward, 0);
  assert.deepEqual(amplificationFrame(6000), {
    planningAngle: 90, implementationAngle: 1080, copies: 3, outward: null, returning: null,
  });
  assert.deepEqual(amplificationFrame(16000), amplificationFrame(6000));
});

test('amplification moves matching tokens, accumulates copies, freezes, and replays', () => {
  const h = amplificationHarness();
  h.advance(0);
  h.advance(750);
  assert.ok(h.tokens.every(token => token.style.opacity === '1' && token.style.transform === 'translate(50px, 25px)'));
  assert.equal(h.figure.dataset.copies, '0');
  h.advance(650);
  assert.equal(h.figure.dataset.copies, '1');
  assert.equal(h.copies.filter(copy => copy.style.opacity === '1').length, 3);
  assert.equal(h.returnToken.style.transform, 'translate(50px, 25px)');
  h.advance(4600);
  assert.equal(h.figure.dataset.copies, '3');
  assert.ok(h.copies.every(copy => copy.style.opacity === '1'));
  assert.equal(h.runners[0].style.transform, 'rotate(90deg)');
  assert.equal(h.runners[1].style.transform, 'rotate(1080deg)');
  assert.equal(h.frames.size, 0);
  assert.equal(h.pause.disabled, true);
  h.replay.emit('click');
  assert.equal(h.figure.dataset.copies, '0');
  assert.equal(h.pause.disabled, false);
  assert.equal(h.frames.size, 1);
});

test('amplification pauses the whole scene and excludes hidden or paused time', () => {
  const h = amplificationHarness();
  h.advance(0);
  h.advance(1000);
  const position = h.runners[1].style.transform;
  h.pause.emit('click');
  assert.equal(h.pause.textContent, 'Resume motion');
  assert.equal(h.frames.size, 0);
  h.advance(10000);
  assert.equal(h.runners[1].style.transform, position);
  h.pause.emit('click');
  h.advance(0);
  h.document.hidden = true;
  h.document.emit('visibilitychange');
  h.advance(10000);
  assert.equal(h.frames.size, 0);
  h.document.hidden = false;
  h.document.emit('visibilitychange');
  h.advance(0);
  h.deck.paused = true;
  h.deck.emit('paused');
  h.advance(10000);
  assert.equal(h.frames.size, 0);
  h.deck.paused = false;
  h.deck.emit('resumed');
  h.advance(0);
  h.advance(4999);
  assert.equal(h.pause.disabled, false);
  h.advance(1);
  assert.equal(h.pause.disabled, true);
});

test('amplification static modes show all consequences and restore the saved sequence', () => {
  for (const options of [{ reducedMotion: true }, { pdf: true }]) {
    const h = amplificationHarness(options);
    assert.equal(h.figure.dataset.copies, '3');
    assert.equal(h.frames.size, 0);
    assert.equal(h.replay.hidden, true);
    assert.ok(h.copies.every(copy => copy.style.opacity === '1'));
    h.replay.emit('click');
    assert.equal(h.frames.size, 0);
  }
  const h = amplificationHarness();
  h.advance(0);
  h.advance(1400);
  h.pause.emit('click');
  const position = h.runners[1].style.transform;
  h.deck.overview = true;
  h.deck.emit('overviewshown');
  assert.equal(h.figure.dataset.copies, '3');
  h.deck.overview = false;
  h.deck.emit('overviewhidden');
  assert.equal(h.figure.dataset.copies, '1');
  assert.equal(h.runners[1].style.transform, position);
  h.view.emit('beforeprint');
  assert.equal(h.figure.dataset.copies, '3');
  h.view.emit('afterprint');
  assert.equal(h.figure.dataset.copies, '1');
  assert.equal(h.pause.textContent, 'Resume motion');
  h.reduced.matches = true;
  h.reduced.emit('change');
  assert.equal(h.figure.dataset.copies, '3');
  assert.equal(h.frames.size, 0);
  h.reduced.matches = false;
  h.reduced.emit('change');
  assert.equal(h.figure.dataset.copies, '1');
  assert.equal(h.frames.size, 0);
});

test('amplification stops on exit and restarts on slide or persisted-page re-entry', () => {
  const h = amplificationHarness();
  h.advance(0);
  h.advance(1400);
  h.deck.current = {};
  h.deck.emit('slidechanged');
  assert.equal(h.frames.size, 0);
  assert.equal(h.figure.dataset.copies, '3');
  h.deck.current = h.slide;
  h.deck.emit('slidechanged');
  assert.equal(h.figure.dataset.copies, '0');
  assert.equal(h.frames.size, 1);
  h.view.emit('pagehide');
  assert.equal(h.frames.size, 0);
  assert.equal(h.figure.dataset.copies, '3');
  h.view.emit('pageshow', { persisted: true });
  assert.equal(h.figure.dataset.copies, '0');
  assert.equal(h.frames.size, 1);
});

test('amplification has a complete no-script view and its controller is built locally', async () => {
  const body = byId['feedback-window'].body;
  assert.match(body, /data-copies="3"/);
  assert.equal((body.match(/class="rule-copy"/g) ?? []).length, 9);
  const theme = await readFile(new URL('./theme.css', import.meta.url), 'utf8');
  assert.doesNotMatch(theme, /\.rule-copy[^{}]*\{[^}]*opacity:\s*0/);
  const source = await readFile(new URL('./amplification.mjs', import.meta.url), 'utf8');
  const built = await readFile(new URL('./dist/amplification.mjs', import.meta.url), 'utf8');
  assert.equal(built, source);
});

test('readiness arrivals exceed service capacity and preserve feature accounting', () => {
  assert.equal(readinessFrame(425).incoming, .5);
  assert.equal(readinessFrame(599).pending, 0);
  assert.equal(readinessFrame(600).pending, 1);
  assert.equal(readinessFrame(4200).servicing, .5);
  assert.equal(readinessFrame(5000).returning, .5);
  for (let time = 0; time <= 6000; time += 50) {
    const state = readinessFrame(time);
    assert.ok(state.pending >= 0 && state.pending <= 7);
    assert.equal(state.arrived, state.pending + state.completed + (state.servicing === null ? 0 : 1));
  }
  assert.deepEqual(readinessFrame(6000), {
    implementationAngle: 2880, readinessAngle: 240, arrived: 8, pending: 7, completed: 1,
    incoming: null, servicing: null, returning: null,
  });
  assert.deepEqual(readinessFrame(-1), readinessFrame(0));
  assert.deepEqual(readinessFrame(16000), readinessFrame(6000));
});

test('readiness moves features and rework, accumulates a backlog, freezes, and replays', () => {
  const h = amplificationHarness({ readiness: true });
  h.advance(0);
  h.advance(425);
  assert.equal(h.tokens[0].style.transform, 'translate(50px, 25px)');
  assert.equal(h.figure.dataset.pending, '0');
  h.advance(1775);
  assert.equal(h.figure.dataset.pending, '3');
  assert.equal(h.copies.filter(copy => copy.style.opacity === '1').length, 3);
  h.advance(2000);
  assert.equal(h.tokens[1].style.transform, 'translate(50px, 25px)');
  h.advance(800);
  assert.equal(h.returnToken.style.transform, 'translate(50px, 25px)');
  h.advance(1000);
  assert.equal(h.figure.dataset.pending, '7');
  assert.ok(h.copies.every(copy => copy.style.opacity === '1'));
  assert.equal(h.runners[0].style.transform, 'rotate(2880deg)');
  assert.equal(h.runners[1].style.transform, 'rotate(240deg)');
  assert.equal(h.frames.size, 0);
  assert.equal(h.pause.disabled, true);
  h.replay.emit('click');
  assert.equal(h.figure.dataset.pending, '0');
  assert.equal(h.frames.size, 1);
  h.advance(0);
  h.advance(1000);
  h.pause.emit('click');
  const angle = h.runners[0].style.transform;
  h.advance(10000);
  assert.equal(h.runners[0].style.transform, angle);
  assert.equal(h.frames.size, 0);
  assert.equal(h.pause.textContent, 'Resume motion');
});

test('readiness static modes retain the backlog and restore saved active time', () => {
  for (const options of [{ reducedMotion: true }, { pdf: true }]) {
    const h = amplificationHarness({ readiness: true, ...options });
    assert.equal(h.figure.dataset.pending, '7');
    assert.equal(h.frames.size, 0);
    assert.equal(h.replay.hidden, true);
    assert.ok(h.copies.every(copy => copy.style.opacity === '1'));
  }
  const h = amplificationHarness({ readiness: true });
  h.advance(0);
  h.advance(2200);
  h.deck.overview = true;
  h.deck.emit('overviewshown');
  assert.equal(h.figure.dataset.pending, '7');
  h.deck.overview = false;
  h.deck.emit('overviewhidden');
  assert.equal(h.figure.dataset.pending, '3');
  h.view.emit('beforeprint');
  assert.equal(h.figure.dataset.pending, '7');
  h.view.emit('afterprint');
  assert.equal(h.figure.dataset.pending, '3');
  h.advance(0);
  h.document.hidden = true;
  h.document.emit('visibilitychange');
  h.advance(10000);
  assert.equal(h.frames.size, 0);
  h.document.hidden = false;
  h.document.emit('visibilitychange');
  h.advance(0);
  h.advance(3800);
  assert.equal(h.figure.dataset.pending, '7');
  assert.equal(h.pause.disabled, true);
  h.deck.current = {};
  h.deck.emit('slidechanged');
  assert.equal(h.frames.size, 0);
  h.deck.current = h.slide;
  h.deck.emit('slidechanged');
  assert.equal(h.figure.dataset.pending, '0');
  h.view.emit('pagehide');
  assert.equal(h.frames.size, 0);
  h.view.emit('pageshow', { persisted: true });
  assert.equal(h.figure.dataset.pending, '0');
  assert.equal(h.frames.size, 1);
});

test('readiness and shared motion ship locally with complete no-script meaning', async () => {
  const theme = await readFile(new URL('./theme.css', import.meta.url), 'utf8');
  assert.doesNotMatch(theme, /\.queued-feature[^{}]*\{[^}]*opacity:\s*0/);
  for (const file of ['readiness.mjs', 'finite-motion.mjs']) {
    const source = await readFile(new URL(`./${file}`, import.meta.url), 'utf8');
    const built = await readFile(new URL(`./dist/${file}`, import.meta.url), 'utf8');
    assert.equal(built, source);
  }
  const presentation = await readFile(new URL('./presentation.mjs', import.meta.url), 'utf8');
  assert.match(presentation, /setupReadiness\(deck\)/);
});

test('presentation title, shared headers, and single-subtitle cover match source and build', async () => {
  const title = 'Hypervelocity Engineering - Why adding AI to the SDLC is not enough';
  const headerTitle = 'Hypervelocity Engineering • Why adding AI to the SDLC is not enough';
  const checkHeaders = html => {
    const headers = [...html.matchAll(/<a class="wordmark" href="#\/hve">([\s\S]*?)<\/a>/g)];
    assert.equal(headers.length, slides.length - 1);
    for (const [, label] of headers) assert.equal(text(label).replace(/\s+/g, ' '), headerTitle);
    assert.doesNotMatch(html, /Expert teams\. Shared outcomes\./);
  };
  const pkg = JSON.parse(await readFile(new URL('./package.json', import.meta.url), 'utf8'));
  assert.equal(pkg.presentation.title, title);
  assert.equal(text(byId.hve.title).replace(/\s+/g, ' '), 'Hypervelocity Engineering Why adding AI to the SDLC is not enough');
  const theme = await readFile(new URL('./theme.css', import.meta.url), 'utf8');
  assert.match(theme, /\.opening h2 em\s*\{[^}]*font-style:\s*normal;/);
  const heading = `<h2>${byId.hve.title}</h2>`;
  assert.ok(renderSlides().includes(heading));
  checkHeaders(renderSlides());
  for (const file of ['./index.html', './dist/index.html']) {
    const html = await readFile(new URL(file, import.meta.url), 'utf8');
    assert.equal(html.match(/<title>([^<]+)<\/title>/)?.[1], title, file);
    if (file === './dist/index.html') {
      assert.ok(html.includes(heading));
      checkHeaders(html);
    }
  }
});

test('the cover includes the Microsoft mark and a locally built presenter photo', async () => {
  const opening = renderSlides().match(/<section id="hve"[\s\S]*?<\/section>/)?.[0];
  assert.match(opening, /class="cover-brand" role="img" aria-label="Microsoft"/);
  for (const color of ['#F25022', '#7FBA00', '#00A4EF', '#FFB900']) assert.ok(opening.includes(color));
  assert.match(opening, /src="\.\/images\/daniel-scott-raynsford\.jpg" alt="Daniel Scott-Raynsford"/);
  assert.doesNotMatch(opening, /https:\/\/avatars\.githubusercontent\.com/);
  const original = await readFile(new URL('./images/daniel-scott-raynsford.jpg', import.meta.url));
  const built = await readFile(new URL('./dist/images/daniel-scott-raynsford.jpg', import.meta.url));
  assert.deepEqual(built, original);
  assert.deepEqual([...built.subarray(0, 3)], [0xff, 0xd8, 0xff]);
});

test('chapter labels mark leadership dividers and open the HVE-Core section', () => {
  assert.deepEqual(chapters, ['The outcome gap', 'How HVE changes the work', 'Making it real']);
  const rendered = renderSlides();
  assert.equal((presenterMarkup().match(/<a href="#\/hve"[^>]*>Introduction to HVE<\/a>/g) ?? []).length, 1);
  assert.doesNotMatch(rendered, /<nav aria-label="Presentation sections">/);
  assert.doesNotMatch(rendered, /href="#\/hve"[^>]*>Leadership<\/a>/);
  const section = id => rendered.match(new RegExp(`<section id="${id}"[\\s\\S]*?</section>`))[0];
  const chapterOf = new Map();
  slides.slice(1, 5).forEach(slide => chapterOf.set(slide.id, 1));
  slides.slice(5, 13).forEach(slide => chapterOf.set(slide.id, 2));
  slides.slice(13, 16).forEach(slide => chapterOf.set(slide.id, 3));
  assert.equal(chapterOf.size, 15);
  for (const [id, chapter] of chapterOf) {
    const html = section(id);
    const header = html.match(/<header class="chrome-top">[\s\S]*?<\/header>/)[0];
    assert.equal(text(header.match(/<span class="part-label">([\s\S]*?)<\/span>/)[1]).replace(/\s+/g, ' '),
      `Chapter ${chapter} of 3 · ${chapters[chapter - 1]}`, id);
    assert.equal((header.match(/<u class="on"><\/u>/g) ?? []).length, chapter, `${id}: filled marks`);
    assert.equal((header.match(/<u/g) ?? []).length, 3, `${id}: total marks`);
    assert.match(header, /<i class="hdr-bar" aria-hidden="true">/);
  }
  for (const [id, chapter] of [['outcomes-question', 1], ['outcomes-response', 2], ['outcomes-action', 3]]) {
    const html = section(id);
    const kicker = html.match(/<p class="kicker">([\s\S]*?)<\/p>/)[1];
    assert.equal(text(kicker.match(/<b>([\s\S]*?)<\/b>/)[1]), `Chapter ${chapter} of 3`);
    assert.equal((kicker.match(/<u class="on"><\/u>/g) ?? []).length, 1);
    assert.match(kicker, /^<b>[^<]+<\/b><i class="kicker-bar" aria-hidden="true">(?:<u(?: class="on")?><\/u>){3}<\/i>$/);
    assert.equal((kicker.match(/<u/g) ?? []).length, 3);
    assert.ok(html.indexOf('class="kicker"') < html.indexOf('<h2>'));
    assert.equal(byId[id].className, 'section-divider');
  }
  assert.equal((rendered.match(/<p class="kicker"><b>Chapter/g) ?? []).length, 3);
  for (const [id, number] of [['deep-dive', 2], ['apex-decision', 3]]) {
    const html = section(id);
    assert.match(byId[id].className, /\bsection-divider\b/);
    assert.match(html, new RegExp(`<p class="kicker"><b>Section ${number}</b>`));
    assert.doesNotMatch(html, /Chapter/);
    const header = html.match(/<header class="chrome-top">[\s\S]*?<\/header>/)[0];
    assert.doesNotMatch(header, /hdr-bar|Chapter \d of 3/);
  }
  assert.match(section('hve'), /class="cover-brand"/);
  assert.doesNotMatch(section('hve'), /class="chrome-top"|class="kicker"/);
  assert.match(presenterMarkup(), /<a href="#\/deep-dive"[^>]*>HVE-Core: A practical starter guide<\/a>/);
  assert.match(presenterMarkup(), /<a href="#\/apex-decision"[^>]*>Putting it all together<\/a>/);
  assert.doesNotMatch(rendered, /Optional HVE-Core/);
});

test('the chapter header, kicker, and wrap slide styles ship in the theme', async () => {
  const theme = await readFile(new URL('./theme.css', import.meta.url), 'utf8');
  for (const selector of ['.hdr-bar', '.hdr-bar u.on', '.section-divider .kicker', '.kicker-bar', '.kicker-bar u.on',
    '#hve-core-open .wr-scene',
    '#hve-core-open .wr-qr', '#hve-core-open .wr-code svg', '#hve-core-open .wr-facts', '.guide-visual']) {
    assert.ok(theme.includes(selector), `theme defines ${selector}`);
  }
  assert.doesNotMatch(theme, /leadership-close/);
  assert.match(theme, /\.chrome-top\s*\{[^}]*font-size:\s*14px;/);
});

test('the leadership wrap keeps two QR codes and explains who can use the toolkit', () => {
  const slide = byId['hve-core-open'];
  assert.equal(slide.part, 'leadership');
  assert.equal(slide.className, 'closing');
  assert.equal(slide.title, 'HVE-Core is open source.<br><em>Make it yours.</em>');
  assert.deepEqual(slide.sources, ['repo', 'core', 'guide', 'roles']);
  assert.equal(sources.repo[1], 'https://github.com/microsoft/hve-core');
  const content = text(slide.body);
  for (const phrase of ['GitHub repo', 'Docs site', 'github.com', '/microsoft/hve-core', 'microsoft.github.io',
    '/hve-core/docs', 'Open source', 'Maintained by Microsoft. Pull requests welcome.', 'Support the whole team',
    'Product, design, engineering, and operations can start with assets they adapt.', 'Make it yours',
    'Use what helps. Drop the rest. Keep your spec-driven and other workflows.']) {
    assert.ok(content.includes(phrase), `wrap slide names "${phrase}"`);
  }
  assert.equal((slide.body.match(/<svg class="qr"/g) ?? []).length, 2);
  assert.equal((slide.body.match(/class="wr-qr /g) ?? []).length, 2);
  assert.equal((slide.body.match(/class="wr-fact /g) ?? []).length, 3);
  assert.ok(slide.body.includes('aria-label="QR code for the HVE-Core repository on GitHub"'));
  assert.ok(slide.body.includes('aria-label="QR code for the HVE-Core documentation site"'));
  for (const route of ['href="#/deep-dive"', 'HVE-Core: A practical starter guide', 'data-action="pause"']) {
    assert.ok(slide.body.includes(route), `wrap slide includes ${route}`);
  }
  assert.ok(text(`${slide.title} ${slide.body}`).split(/\s+/).length <= 85);
  assert.doesNotMatch(`${slide.title} ${slide.body} ${slide.notes}`, /dashed|certified|guarantee[sd]?\s+(results|savings)|—/i);
  assert.doesNotMatch(slide.notes, /Scan the left code|Scan the right code/);
});

test('the leadership action question opens chapter three as a quiet divider', () => {
  const slide = byId['outcomes-action'];
  assert.equal(slide.part, 'leadership');
  assert.equal(slide.className, 'section-divider');
  assert.equal(slide.body, '');
  assert.equal(text(slide.title).replace(/\s+/g, ' '), 'How do we make HVE real in our teams?');
  assert.match(slide.title, /<strong>real in our teams\?<\/strong>/);
  assert.doesNotMatch(slide.title, /<br|fragment/);
});

test('the encoder draws valid QR codes without a package dependency', async () => {
  const digest = value => createHash('sha256').update(value).digest('hex');
  const rows = ({ modules }) => modules.map(row => row.map(dark => (dark ? '1' : '0')).join('')).join('\n');
  const fixtures = [
    ['https://github.com/microsoft/hve-core', 3, 29, 0, '26b85f59f274695081588cd53e9c8bb9fd9971a520afe50761658fe38a70aa71'],
    ['https://microsoft.github.io/hve-core/docs/', 3, 29, 3, 'dd608c6403860e02a837a7c7ad2c8932f56558c3ec19e7a02128b1e133d48fb1'],
  ];
  for (const [url, version, size, mask, hash] of fixtures) {
    const matrix = qrMatrix(url);
    assert.equal(matrix.version, version);
    assert.equal(matrix.size, size);
    assert.equal(matrix.mask, mask);
    assert.equal(digest(rows(matrix)), hash, url);
    assert.equal(rows(qrMatrix(url, { mask })), rows(matrix));
  }
  const { modules, size } = qrMatrix('https://example.com/');
  const dark = (row, col) => modules[row][col];
  for (const [top, left] of [[0, 0], [0, size - 7], [size - 7, 0]]) {
    for (let i = 0; i < 7; i++) {
      for (const [r, c] of [[top, left + i], [top + 6, left + i], [top + i, left], [top + i, left + 6]]) {
        assert.ok(dark(r, c), `finder ring at ${r},${c}`);
      }
    }
    assert.ok(dark(top + 3, left + 3));
    assert.ok(!dark(top + 1, left + 1));
  }
  for (let i = 8; i < size - 8; i++) {
    assert.equal(dark(6, i), i % 2 === 0, `row timing at ${i}`);
    assert.equal(dark(i, 6), i % 2 === 0, `column timing at ${i}`);
  }
  assert.ok(dark(size - 8, 8), 'dark module');
  const generatorBits = 0b10100110111;
  const remainder = value => {
    let result = value << 10;
    for (let bit = 14; bit >= 10; bit--) if ((result >>> bit) & 1) result ^= generatorBits << (bit - 10);
    return result;
  };
  for (const mask of [0, 3, 7]) {
    const { modules: grid } = qrMatrix('https://example.com/', { mask });
    let bits = 0;
    for (let i = 0; i < 15; i++) {
      const [row, col] = i < 6 ? [i, 8] : i < 8 ? [i + 1, 8] : i === 8 ? [8, 7] : [8, 14 - i];
      bits |= (grid[row][col] ? 1 : 0) << i;
    }
    const word = bits ^ 0b101010000010010;
    assert.equal(remainder(word >>> 10) ^ (word & 0x3ff), 0, `format information for mask ${mask}`);
    assert.equal((word >>> 13) & 0b11, 0b00, 'error correction level M');
    assert.equal((word >>> 10) & 0b111, mask);
  }
  assert.equal(qrMatrix('a'.repeat(14)).version, 1);
  assert.equal(qrMatrix('a'.repeat(15)).version, 2);
  assert.equal(qrMatrix('a'.repeat(106)).version, 6);
  assert.throws(() => qrMatrix('a'.repeat(107)), RangeError);
  for (const mask of [-1, 8, 1.5, '1']) assert.throws(() => qrMatrix('hello', { mask }), RangeError);
  const svg = qrSvg('https://example.com/?a=1&b="2"', { label: 'A <b> & "c"' });
  assert.match(svg, /^<svg class="qr" [^>]*role="img" aria-label="A &#60;b&#62; &#38; &#34;c&#34;"/);
  assert.match(svg, /viewBox="0 0 37 37"/);
  assert.match(qrSvg('https://example.com/'), /aria-label="QR code for https:\/\/example\.com\/"/);
  assert.match(qrSvg('https://example.com/', { quiet: 2 }), /viewBox="0 0 29 29"/);
  for (const file of ['bodies-leadership.mjs', 'deck.mjs', 'qr.mjs', 'build.mjs', 'slides.mjs']) {
    const source = await readFile(new URL(`./${file}`, import.meta.url), 'utf8');
    assert.doesNotMatch(source, /from ['"](?:qrcode|uqr|qrcode-generator|qr-image)['"]/, file);
  }
});

test('the selected Flowing blend uses haze and fine ribbons on every slide', async () => {
  const rendered = renderSlides();
  for (const preset of ['cover-cradle', 'split-diagonal', 'stream-progression', 'center-halo', 'dual-column-contrast', 'rising-twist']) {
    assert.match(rendered, new RegExp(`slide-wave-${preset}|data-wave="${preset}"`));
  }
  assert.equal((rendered.match(/data-style="flowing-blend"/g) ?? []).length, slides.length);
  assert.match(rendered, /stop-color="#f8c49c" stop-opacity="\.36"/);
  assert.match(rendered, /stop-color="#c9b3ed" stop-opacity="\.36"/);
  assert.match(rendered, /<feGaussianBlur stdDeviation="30"\/>/);
  assert.match(rendered, /stroke-width="1\.5" opacity="\.95"/);
  assert.doesNotMatch(rendered, /<animate|<set\b/);
  const theme = await readFile(new URL('./theme.css', import.meta.url), 'utf8');
  assert.match(theme, /prefers-reduced-motion/);
});

test('background SVG definitions are unique and resolve inside each slide', () => {
  const rendered = renderSlides();
  const ids = [...rendered.matchAll(/id="(wave-[^"]+)"/g)].map(([, id]) => id);
  assert.equal(ids.length, slides.length * 5);
  assert.equal(new Set(ids).size, ids.length);
  const backgrounds = [...rendered.matchAll(/<svg class="slide-wave"[\s\S]*?<\/svg>/g)];
  assert.equal(backgrounds.length, slides.length);
  for (const [html] of backgrounds) {
    const definitions = new Set([...html.matchAll(/id="([^"]+)"/g)].map(([, id]) => id));
    for (const [, reference] of html.matchAll(/url\(#([^)]+)\)/g)) assert.ok(definitions.has(reference), reference);
    assert.match(html, /aria-hidden="true"/);
  }
  assert.throws(() => waveBackground('unknown'), /Unknown wave preset/);
  assert.throws(() => waveBackground('__proto__'), /Unknown wave preset/);
  assert.throws(() => waveBackground('cover-cradle', 'bad" id'), /Wave instance id/);
});

test('PDF layout keeps the full canvas for positioned titles and slide numbers', async () => {
  const css = await readFile(new URL('./dist/theme.css', import.meta.url), 'utf8');
  const runtime = await readFile(new URL('./presentation.mjs', import.meta.url), 'utf8');
  const height = runtime.match(/height:\s*(\d+)/)[1];
  assert.match(css, new RegExp(
    `html\\.print-pdf \\.reveal \\.slides section\\s*\\{\\s*height: ${height}px !important;\\s*\\}`,
  ));
});

test('visible content is concise and every slide has notes and public sources', () => {
  for (const item of slides) {
    const words = text(`${item.title} ${item.body}`).split(/\s+/);
    assert.ok(words.length <= 85, `${item.id}: ${words.length} visible words`);
    assert.ok(item.notes.length >= 100, `${item.id}: speaker notes are missing`);
    assert.ok(item.sources.length > 0);
    for (const key of item.sources) assert.ok(sources[key]?.[1].startsWith('https://'));
  }
  assert.doesNotMatch(renderedContent(), /vibe.?cod|OneDrive|20261006_|pasted-text/i);
  assert.equal((renderSlides().match(/<aside class="notes">/g) ?? []).length, slides.length);
});

function renderedContent() {
  return renderSlides();
}

test('slide timings match the approved outline allocations', async () => {
  const outline = await readFile(new URL('./OUTLINE.md', import.meta.url), 'utf8');
  const currentOutline = outline.split('## Appendix:')[0];
  const numberedRows = [...currentOutline.matchAll(/^\| (\d+) \|/gm)].map(([, number]) => Number(number));
  const slideNumbers = slides.flatMap((slide, index) => slide.part === 'appendix' ? [] : [index + 1]);
  assert.deepEqual(numberedRows, slideNumbers);
  for (const [letter, part] of [['A', 'leadership'], ['B', 'deep-dive'], ['C', 'demos']]) {
    const section = outline.split(`## Part ${letter}:`)[1].split('\n## ')[0];
    const timings = section.split('\n').filter(row => /^\| \d+ \|/.test(row))
      .map(row => Number(row.split('|').at(part === 'leadership' ? 3 : -2).trim()));
    assert.deepEqual(slides.filter(item => item.part === part).map(item => item.minutes), timings);
  }
});

test('internal routes resolve to actual slides', () => {
  const ids = new Set(slides.map(item => item.id));
  for (const [, id] of renderSlides().matchAll(/href="#\/([^"]+)"/g)) assert.ok(ids.has(id), id);
});

test('speaker notes escape text and the build uses local runtime assets', async () => {
  assert.equal(escapeHtml('<&"\'>'), '&lt;&amp;&quot;&#39;&gt;');
  const html = await readFile(new URL('./dist/index.html', import.meta.url), 'utf8');
  assert.equal((html.match(/<section id=/g) ?? []).length, slides.length);
  assert.doesNotMatch(html, /<!-- SLIDES -->|<script[^>]+src="https?:|<link[^>]+href="https?:/);
  const assets = [
    'vendor/reveal.mjs',
    'vendor/reveal.css',
    'vendor/plugin/notes.mjs',
    'vendor/LICENSE',
    'theme.css',
    'presenter-controls.css',
    'flowing-dark.css',
    'github-octocat.css',
    'presenter-controls.mjs',
    'presentation.mjs',
    'annotations.mjs',
    'speaker-window.mjs',
    'cadence.mjs',
  ];
  for (const asset of assets) {
    assert.ok((await readFile(new URL(`./dist/${asset}`, import.meta.url))).length > 0, asset);
  }
  const presentation = await readFile(new URL('./presentation.mjs', import.meta.url), 'utf8');
  assert.match(presentation, /trackRelativeWindowPosition\(window, speakerWindow\)/);
  assert.match(presentation, /if \(!speakerWindow\) \{\s+toggleNotesPanel\(true\)/);
  const lock = JSON.parse(await readFile(new URL('./package-lock.json', import.meta.url), 'utf8'));
  assert.equal(lock.packages['node_modules/reveal.js'].version, '6.0.2');
  assert.ok(Object.values(lock.packages).every(pkg => !('resolved' in pkg)));
});

test('the optional clip has a local question and watch link without an embedded request', async () => {
  const html = await readFile(new URL('./dist/index.html', import.meta.url), 'utf8');
  assert.doesNotMatch(html, /<iframe|youtube\.com\/embed/);
  const slide = html.match(/<section id="design-thinking"[\s\S]*?<\/section>/)[0];
  assert.match(slide, /What would show that the fast option helps the customer\?/);
  assert.match(slide, /href="https:\/\/www\.youtube\.com\/watch\?v=7P0JM3h7IQk"/);
  assert.match(slide, /data-max-power aria-controls="max-power-player" aria-expanded="false" hidden/);
});

test('speaker popup follows deck movement and preserves its initial offset', () => {
  const sourceWindow = { screenX: 100, screenY: 70, closed: false };
  const moves = [];
  const speakerWindow = {
    screenX: 420,
    screenY: 90,
    closed: false,
    moveTo: (x, y) => moves.push([x, y]),
  };
  let tick;
  let timerId;
  let cancelledTimerId;
  const stop = trackRelativeWindowPosition(sourceWindow, speakerWindow, (callback, delay) => {
    assert.equal(delay, 100);
    tick = callback;
    timerId = 7;
    return timerId;
  }, id => {
    cancelledTimerId = id;
  });

  tick();
  assert.deepEqual(moves, []);
  sourceWindow.screenX = 160;
  sourceWindow.screenY = 95;
  tick();
  assert.deepEqual(moves, [[480, 115]]);
  tick();
  assert.deepEqual(moves, [[480, 115]]);
  stop();
  assert.equal(cancelledTimerId, timerId);
});

test('speaker popup tracking stops when either window closes', () => {
  for (const closedWindow of ['sourceWindow', 'speakerWindow']) {
    const sourceWindow = { screenX: 0, screenY: 0, closed: false };
    const speakerWindow = {
      screenX: 10,
      screenY: 10,
      closed: false,
      moveTo() { assert.fail('closed window must not move'); },
    };
    let tick;
    let cancelled = false;
    const windows = { sourceWindow, speakerWindow };
    const stop = trackRelativeWindowPosition(sourceWindow, speakerWindow, callback => {
      tick = callback;
      return 1;
    }, () => {
      cancelled = true;
    });

    windows[closedWindow].closed = true;
    tick();
    assert.equal(cancelled, true);
    stop();
  }
});

test('presentation tools map pointer positions to slide units at any scale', () => {
  assert.deepEqual(toSlidePoint(960, 540, { left: 0, top: 0, width: 1920, height: 1080 }), { x: 640, y: 360 });
  assert.deepEqual(toSlidePoint(420, 230, { left: 100, top: 50, width: 640, height: 360 }), { x: 640, y: 360 });
  assert.deepEqual(normalizeRect({ x: 50, y: 90 }, { x: 10, y: 20 }), { x: 10, y: 20, width: 40, height: 70 });
});

test('preview serves HTML and modules, rejects missing files, bad URLs, and writes', async t => {
  const server = createPreviewServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise(resolve => {
    server.close(resolve);
    server.closeAllConnections();
  }));
  const base = `http://127.0.0.1:${server.address().port}`;
  const home = await fetch(`${base}/?print-pdf`);
  assert.equal(home.status, 200);
  assert.match(await home.text(), /Hypervelocity/);
  const module = await fetch(`${base}/vendor/reveal.mjs`);
  assert.equal(module.status, 200);
  assert.match(module.headers.get('content-type'), /javascript/);
  const photo = await fetch(`${base}/images/daniel-scott-raynsford.jpg`);
  assert.equal(photo.status, 200);
  assert.match(photo.headers.get('content-type'), /image\/jpeg/);
  assert.deepEqual(Buffer.from(await photo.arrayBuffer()),
    await readFile(new URL('./dist/images/daniel-scott-raynsford.jpg', import.meta.url)));
  for (const name of ['my-part-is-done.png', 'shared-goal.png']) {
    const image = await fetch(`${base}/images/${name}`);
    assert.equal(image.status, 200);
    assert.equal(image.headers.get('content-type'), 'image/png');
    assert.deepEqual(Buffer.from(await image.arrayBuffer()),
      await readFile(new URL(`./dist/images/${name}`, import.meta.url)));
    const head = await fetch(`${base}/images/${name}`, { method: 'HEAD' });
    assert.equal(head.status, 200);
    assert.equal(head.headers.get('content-type'), 'image/png');
    assert.equal((await head.arrayBuffer()).byteLength, 0);
  }
  for (const path of ['/vendor%2freveal.mjs', '/vendor%5creveal.mjs']) {
    const asset = await fetch(`${base}${path}`);
    assert.equal(asset.status, 200, path);
    assert.match(asset.headers.get('content-type'), /javascript/);
    assert.equal(await asset.text(), await readFile(new URL('./dist/vendor/reveal.mjs', import.meta.url), 'utf8'));
    const head = await fetch(`${base}${path}`, { method: 'HEAD' });
    assert.equal(head.status, 200, path);
    assert.match(head.headers.get('content-type'), /javascript/);
    assert.equal(await head.text(), '');
  }
  assert.equal((await fetch(`${base}/missing-file`)).status, 404);
  assert.equal((await fetch(`${base}/`, { method: 'POST' })).status, 405);
  const invalidUrlLog = t.mock.method(console, 'error', () => {});
  try {
    assert.equal((await fetch(`${base}/%zz`)).status, 400);
    assert.equal(invalidUrlLog.mock.callCount(), 1);
    assert.equal(invalidUrlLog.mock.calls[0].arguments[0], 'Invalid preview request URL:');
  } finally {
    invalidUrlLog.mock.restore();
  }
  for (const path of [
    '/..%5cpackage.json',
    '/..%2fpackage.json',
    '/vendor%5c..%2f..%5cpackage.json',
    '/..%2fdist-sibling%2findex.html',
  ]) {
    for (const method of ['GET', 'HEAD']) {
      const response = await fetch(`${base}${path}`, { method });
      assert.equal(response.status, 403, `${method} ${path}`);
      assert.equal(await response.text(), method === 'HEAD' ? '' : 'Path is outside the presentation');
    }
  }
});
