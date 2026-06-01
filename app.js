const root = document.querySelector('#demo-root');
const fixturePaths = {
  profile: './data/demo-target-profile.json',
  queue: './data/demo-ranked-queue.json',
  refresh: './data/demo-source-refresh-summary.json',
  approval: './data/demo-approval-queue.json',
  packet: './data/demo-packet-preview.json',
  config: './data/demo-app-config.json',
};

const escapeHtml = (value) => `${value ?? ''}`.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}[char]));

const loadJson = async (path) => {
  const response = await fetch(path, { cache: 'no-store' });
  if (!response.ok) throw new Error(`Could not load fixture ${path}`);
  return response.json();
};

const chip = (label, tone = '') => `<span class="chip ${tone}">${escapeHtml(label)}</span>`;
const list = (items = []) => `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;

const renderQueue = (items) => items.map((item) => `
  <article class="queue-item">
    <div class="rank">#${escapeHtml(item.rank)}</div>
    <div>
      <strong>${escapeHtml(item.company)} — ${escapeHtml(item.title)}</strong>
      <small>${escapeHtml(item.location)} · ${escapeHtml(item.target_lane)}</small>
      <div class="chip-row">${chip(item.match_classification, item.match_classification === 'strong_match' ? 'green' : 'amber')}${chip(item.source)}</div>
    </div>
    <div class="score">${escapeHtml(item.score)}</div>
  </article>
`).join('');

const render = ({ profile, queue, refresh, approval, packet, config }) => {
  const canonical = queue.items.find((item) => item.company === 'Aircall') || queue.items[0];
  const approvalItem = approval.items[0] || {};
  root.innerHTML = `
    <article class="card span-4" id="target-profile">
      <p class="eyebrow">1 · Target Profile</p>
      <h2>${escapeHtml(profile.display_name)}</h2>
      <p>${escapeHtml(profile.disclaimer)}</p>
      <div class="chip-row">${profile.role_lanes.map((lane) => chip(lane)).join('')}</div>
      <h3>Strengths</h3>
      ${list(profile.strengths)}
    </article>

    <article class="card span-4" id="source-summary">
      <p class="eyebrow">2 · Source Refresh Summary</p>
      <h2>Static source-style summary</h2>
      <p>${escapeHtml(refresh.disclaimer)}</p>
      <div class="metric-grid">
        <div class="metric"><span>Live refresh</span><strong>${escapeHtml(refresh.live_source_refresh_enabled)}</strong></div>
        <div class="metric"><span>Fixture mode</span><strong>static</strong></div>
        <div class="metric"><span>Sources shown</span><strong>${escapeHtml(refresh.sources.length)}</strong></div>
        <div class="metric"><span>Accounts</span><strong>none</strong></div>
      </div>
    </article>

    <article class="card span-4">
      <p class="eyebrow">3 · Demo Config</p>
      <h2>${escapeHtml(config.status_label)}</h2>
      <div class="chip-row">
        ${chip(`demo_mode=${config.demo_mode}`, 'green')}
        ${chip(`auth=${config.enable_auth}`, 'red')}
        ${chip(`billing=${config.enable_billing}`, 'red')}
        ${chip(`database=${config.enable_database}`, 'red')}
        ${chip(`external_actions=${config.enable_external_actions}`, 'red')}
      </div>
    </article>

    <article class="card span-7" id="ranked-queue">
      <p class="eyebrow">4 · Ranked Queue</p>
      <h2>Sanitized opportunity queue</h2>
      <div class="queue">${renderQueue(queue.items)}</div>
    </article>

    <article class="card span-5" id="canonical-role">
      <p class="eyebrow">5 · Canonical Aircall Role Detail</p>
      <h2>${escapeHtml(canonical.company)} — ${escapeHtml(canonical.title)}</h2>
      <p>${escapeHtml(canonical.fit_summary)}</p>
      <div class="chip-row">
        ${chip(`score ${canonical.score}`, 'green')}
        ${chip(canonical.match_classification, 'green')}
        ${chip(canonical.location)}
      </div>
      <h3>Match explanation</h3>
      <p>This role is the demo scenario because it connects AI solutions, forward-deployed implementation, workflow design, customer-facing context, and operator judgment.</p>
    </article>

    <article class="card span-6" id="packet-preview">
      <p class="eyebrow">6 · Packet Preview</p>
      <h2>${escapeHtml(packet.selected_role)}</h2>
      <p><strong>Match summary:</strong> ${escapeHtml(packet.materials_preview.match_summary)}</p>
      <p><strong>Role snapshot:</strong> ${escapeHtml(packet.materials_preview.role_snapshot)}</p>
      <h3>Skills to emphasize</h3>
      <div class="chip-row">${packet.materials_preview.skills_to_emphasize.map((skill) => chip(skill)).join('')}</div>
      <h3>Missing information before any real-world step</h3>
      ${list(packet.materials_preview.missing_information)}
    </article>

    <article class="card span-6" id="approval-queue">
      <p class="eyebrow">7 · Approval Queue Summary</p>
      <h2>${escapeHtml(approvalItem.company)} packet state</h2>
      <div class="metric-grid">
        <div class="metric"><span>Local decision</span><strong>${escapeHtml(approvalItem.local_decision)}</strong></div>
        <div class="metric"><span>Completeness</span><strong>${escapeHtml(approvalItem.packet_completeness_percent)}%</strong></div>
        <div class="metric"><span>Application</span><strong>${escapeHtml(approvalItem.application_submitted)}</strong></div>
        <div class="metric"><span>External message</span><strong>${escapeHtml(approvalItem.outreach_sent)}</strong></div>
      </div>
      <p>${escapeHtml(approvalItem.next_step)}</p>
    </article>

    <article class="card span-12 lock" id="approval-gate">
      <p class="eyebrow">8 · External Action Lock</p>
      <h2>Local review stops before real-world action</h2>
      <p>${escapeHtml(packet.materials_preview.external_action_lock)}</p>
      <div class="chip-row">
        ${chip('sanitized fixture data', 'green')}
        ${chip('no live account connection', 'red')}
        ${chip('no application submitted', 'red')}
        ${chip('no outreach sent', 'red')}
        ${chip('no auto-apply', 'red')}
        ${chip('not production SaaS', 'red')}
        ${chip('local demo only', 'amber')}
      </div>
    </article>
  `;
};

try {
  const [profile, queue, refresh, approval, packet, config] = await Promise.all(Object.values(fixturePaths).map(loadJson));
  render({ profile, queue, refresh, approval, packet, config });
} catch (error) {
  root.innerHTML = `<article class="card span-12"><p class="eyebrow">Demo load error</p><h2>Fixture load failed</h2><pre>${escapeHtml(error.message)}</pre></article>`;
  console.error(error);
}
