'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const config = window.TRACEWAM_CONFIG || {};
let videoObserver = null;
const number = value => value === null ? '—' : (Number.isInteger(value * 10) ? value.toFixed(1) : String(value));

// Metadata is optional and never rendered as placeholder authors or dead links.
if (config.authors?.length) {
  const element = $('#authors');
  config.authors.forEach(author => {
    const node = document.createElement(author.url ? 'a' : 'span');
    node.textContent = author.name;
    if (author.url) { node.href = author.url; node.target = '_blank'; node.rel = 'noopener'; }
    if (author.affiliation) { const sup = document.createElement('sup'); sup.textContent = author.affiliation; node.append(sup); }
    element.append(node);
  });
  element.hidden = false;
}
if (config.affiliations?.length) {
  const element = $('#affiliations');
  for (const group of [config.affiliations.slice(0, 3), config.affiliations.slice(3)]) {
    if (!group.length) continue;
    const row = document.createElement('div'); row.className = 'affiliation-row';
    group.forEach(label => {
      const item = document.createElement('span');
      const match = label.match(/^(\d+) (.+)$/);
      if (match) { const sup = document.createElement('sup'); sup.textContent = match[1]; item.append(sup, document.createTextNode(' ' + match[2])); }
      else item.textContent = label;
      row.append(item);
    });
    element.append(row);
  }
  element.hidden = false;
}
if (config.paperUrl) $$('.paper-link').forEach(a => { a.href = config.paperUrl; });
for (const [key, label] of [['codeUrl','Code ↗'], ['arxivUrl','arXiv ↗']]) {
  if (!config[key]) continue;
  const a = document.createElement('a'); a.className = 'button secondary'; a.href = config[key]; a.textContent = label; a.target = '_blank'; a.rel = 'noopener'; $('#extra-links').append(a);
}
if (config.bibtex) { $('#citation').hidden = false; $('#bibtex').textContent = config.bibtex; }
$('#copy-citation').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(config.bibtex); $('#copy-status').textContent = 'Copied.'; }
  catch { $('#copy-status').textContent = 'Select the citation above to copy it.'; }
});

const selectedRolloutCategory = {};
function showRolloutCategory(key, categoryId) {
  const dataset = window.TRACEWAM_ROLLOUTS[key];
  if (!dataset?.categories.length) return;
  const category = dataset.categories.find(c => c.id === categoryId) || dataset.categories[0];
  selectedRolloutCategory[key] = category.id;
  const panel = $(`#sim-${key}`);
  $$('video', panel).forEach(video => { video.pause(); if (videoObserver) videoObserver.unobserve(video); });
  const filters = $('.rollout-filters', panel); filters.replaceChildren();
  dataset.categories.forEach(c => {
    const button = document.createElement('button'); button.type = 'button'; button.textContent = c.label;
    button.dataset.category = c.id; button.classList.toggle('active', c.id === category.id);
    button.setAttribute('aria-pressed', String(c.id === category.id));
    button.addEventListener('click', () => { showRolloutCategory(key, c.id); $(`[data-category="${c.id}"]`, panel).focus(); }); filters.append(button);
  });
  $('.rollout-caption h3', panel).textContent = `${dataset.label} · ${category.label}`;
  $('.rollout-caption p', panel).textContent = category.note || 'Native 768 × 768 renders · Continuous rollout at 20 fps';
  const grid = $('.rollout-grid', panel); grid.replaceChildren();
  category.clips.forEach(clip => {
    const article = document.createElement('article'); article.className = 'video-card';
    const frame = document.createElement('div'); frame.className = 'video-frame';
    const video = document.createElement('video'); video.controls = true; video.muted = true; video.loop = true; video.playsInline = true; video.preload = 'none';
    video.setAttribute('playsinline',''); video.setAttribute('muted',''); video.poster = clip.poster; video.setAttribute('aria-label',clip.instruction);
    const source = document.createElement('source'); source.src = clip.video; source.type = 'video/mp4'; video.append(source); frame.append(video);
    const heading = document.createElement('h3'); heading.textContent = clip.instruction;
    const caption = document.createElement('p'); caption.textContent = clip.detail;
    article.append(frame,heading,caption);grid.append(article);
    if (videoObserver) videoObserver.observe(video);
  });
}
$$('[data-sim]').forEach(button => button.addEventListener('click', () => {
  $$('[data-sim]').forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); });
  ['gr1','libero','plus'].forEach(key => { const panel = $(`#sim-${key}`); panel.hidden = key !== button.dataset.sim; if (panel.hidden) $$('video',panel).forEach(v => v.pause()); });
  if (button.dataset.sim !== 'gr1') showRolloutCategory(button.dataset.sim, selectedRolloutCategory[button.dataset.sim]);
}));

function renderBenchmark(key) {
  const data = window.TRACEWAM_RESULTS[key];
  $('#benchmark-title').textContent = data.title;
  $('#benchmark-description').textContent = data.description;
  $('#result-source').textContent = data.source;
  $('#method-count').textContent = `${data.rows.length} methods`;
  const table = document.createElement('table'); table.className = 'full-results-table';
  const caption = document.createElement('caption'); caption.textContent = `${data.title} · Success rate (%) ↑`; table.append(caption);
  const head = document.createElement('thead'); const tr = document.createElement('tr');
  const cell = (text, scope = 'col') => { const th = document.createElement('th'); th.scope = scope; th.textContent = text; return th; };
  const methodHeader = cell('Method'); methodHeader.className = 'method-heading'; tr.append(methodHeader);
  if (data.showPretraining) { const pt = cell('P.T.'); pt.title = 'Additional robotic pretraining'; tr.append(pt); }
  if (data.groups) {
    [...tr.children].forEach(th => th.rowSpan = 2);
    data.groups.forEach(group => { const th = cell(group.label, 'colgroup'); th.colSpan = group.span; tr.append(th); });
    head.append(tr);
    const metrics = document.createElement('tr'); data.columns.forEach(c => metrics.append(cell(c))); head.append(metrics);
  } else { data.columns.forEach(c => tr.append(cell(c))); head.append(tr); }
  table.append(head);
  const ranks = data.columns.map((_,i) => [...new Set(data.rows.map(row => row.values[i]).filter(v => v !== null))].sort((a,b) => b-a));
  const body = document.createElement('tbody');
  data.rows.forEach(row => {
    const tr = document.createElement('tr'); if (row.ours) tr.className = 'ours-row';
    tr.append(cell(row.name, 'row'));
    if (data.showPretraining) {
      const td = document.createElement('td'); td.className = 'pretraining'; td.textContent = row.pretrained ? '✓' : '×';
      td.setAttribute('aria-label', row.pretrained ? 'Additional robotic pretraining' : 'No additional robotic pretraining'); tr.append(td);
    }
    row.values.forEach((v,i) => {
      const td = document.createElement('td'); td.textContent = number(v);
      if (v !== null && v === ranks[i][0]) td.className = 'best';
      else if (v !== null && v === ranks[i][1]) td.className = 'second';
      if (v === null) td.className = 'missing';
      if (data.columns[i] === 'Average') td.classList.add('average');
      tr.append(td);
    });
    body.append(tr);
  });
  table.append(body); $('#benchmark-table').replaceChildren(table); $('#benchmark-table').scrollLeft = 0;
}
$$('[data-benchmark]').forEach(button => button.addEventListener('click', () => {
  $$('[data-benchmark]').forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed',String(b === button)); });
  renderBenchmark(button.dataset.benchmark);
}));
renderBenchmark('plus');

$$('.play-toggle').forEach(button => {
  const video = document.getElementById(button.dataset.video);
  const sync = () => { button.setAttribute('aria-label', video.paused ? 'Play hero demonstration' : 'Pause hero demonstration'); button.children[0].textContent = video.paused ? '▶' : 'Ⅱ'; button.children[1].textContent = video.paused ? 'Play demonstration' : 'Pause'; };
  button.addEventListener('click', async () => { if (video.paused) { try { await video.play(); } catch { button.children[1].textContent = 'Use video controls'; video.controls = true; } } else video.pause(); });
  video.addEventListener('play',sync);video.addEventListener('pause',sync);
});
$$('.pause-all').forEach(button => button.addEventListener('click',() => $$('video').forEach(v => v.pause())));
document.addEventListener('visibilitychange',() => { if (document.hidden) $$('video').forEach(v => v.pause()); });
// Playback is user initiated; no autoplay, including for reduced-motion users.
if ('IntersectionObserver' in window) {
  videoObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (!entry.isIntersecting) entry.target.pause(); }), {threshold:.05});
  $$('video').forEach(v => videoObserver.observe(v));
  const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {if (entry.isIntersecting) $$('.site-header nav a').forEach(a => a.classList.toggle('active',a.hash === `#${entry.target.id}`));}), {rootMargin:'-15% 0px -65% 0px'});
  $$('section[id]').forEach(section => sectionObserver.observe(section));
}

showRolloutCategory('libero');
