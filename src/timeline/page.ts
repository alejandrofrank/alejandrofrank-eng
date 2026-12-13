import { experienceAppearance, experienceNavigation } from "../experience-appearance";
import type { PortfolioView } from "../appearance";
// ----------------------------------------------------------------------------
// /timeline — the career timeline as the centerpiece. A big horizontal
// blueprint axis (years across, companies placed by date). Click a company and
// its keynote opens in a modal, animated by the shared SceneEngine.
// ----------------------------------------------------------------------------

import { styles } from "../styles";
import { FAVICON } from "../favicon";
import { FONTS_LINK, sectionLabel, media } from "../ui";
import { SITE } from "../content";
import { SCENES, FREELANCE_SCENES } from "../resume/data/scenes.generated";
import { esc } from "../panels/helpers";
import { SCENE_STYLES, SCENE_ENGINE_SCRIPT, playButton } from "../scene-engine";
import { renderFullText, FULLTEXT_STYLES, FULLTEXT_SCRIPT } from "../resume/fulltext";
import { PRINT_STYLES, PRINT_SCRIPT } from "../print";
import { timelineRunner, runnerStyles } from "./runner";

const TIMELINE_STYLES = `
  .tlp-wrap { max-width: 1240px; }
  .tlp-scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; }
  .tlp { position: relative; width: 100%; height: 320px; min-height: 280px; }
  body[data-view="arcade"] .tlp { height: 54vh; min-height: 460px; }
  .tlp-grid { position: absolute; width: 1px; background: var(--dim); opacity: .35; transform: translateX(-50%); z-index: 1; }
  .tlp-umbrella-zone { position: absolute; z-index: 0; pointer-events: none; border-left: 1px dashed rgba(230,198,117,.32); border-right: 1px dashed rgba(230,198,117,.32); border-radius: 6px 6px 0 0; background: linear-gradient(180deg, rgba(230,198,117,.14) 0%, rgba(230,198,117,.04) 80%, rgba(230,198,117,.01) 100%); }
  .tlp-line { position: absolute; height: 1px; background: var(--dim); z-index: 1; }
  .tlp-line::before, .tlp-line::after { content: ""; position: absolute; top: -6px; height: 13px; width: 1px; background: var(--dim); }
  .tlp-line::before { left: 0; } .tlp-line::after { right: 0; }
  .tlp-tick { position: absolute; width: 1px; background: var(--dim); transform: translateX(-50%); z-index: 1; }
  .tlp-year { position: absolute; transform: translateX(-50%); color: var(--muted); font: 500 11px/1 var(--mono); font-variant-numeric: tabular-nums; z-index: 1; }
  .tlp-bar { position: absolute; height: 12px; border: 0; cursor: pointer; padding: 0; overflow: visible; z-index: 2; transition: background .2s, box-shadow .2s; }
  .tlp-bar::after { content: ""; position: absolute; inset: -10px -6px; } /* bigger touch target */
  .tlp-bar.job { background: var(--orange); }
  .tlp-bar.job:hover { background: #ff7040; }
  .tlp-bar.contract { background: var(--cream); }
  .tlp-bar.contract:hover { background: #fff; }
  .tlp-bar.project { background: transparent; box-shadow: inset 0 0 0 1px var(--cream); }
  .tlp-bar.project:hover { background: rgba(233,226,211,.2); }
  .tlp-bar-name { position: absolute; left: 0; top: -20px; white-space: nowrap; color: var(--fg); font: 500 13px/1 var(--sans); }
  .tlp-bar-name small { color: var(--muted); font: 500 10px/1 var(--mono); letter-spacing: .04em; margin-left: 7px; }
  .tlp-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; }
  .tlp-head .page-lede { margin-bottom: 8px; }
  .tlp-legend { display: flex; flex-direction: column; gap: 7px; flex: none; margin-bottom: 8px; }
  .tlp-legend .lg { display: flex; align-items: center; gap: 9px; font: 500 10px/1 var(--mono); text-transform: uppercase; letter-spacing: .12em; color: var(--muted); }
  .tlp-legend .lg i { width: 10px; height: 10px; display: inline-block; flex: none; }
  .tlp-legend .lg.job i { background: var(--orange); }
  .tlp-legend .lg.contract i { background: var(--cream); }
  .tlp-legend .lg.project i { box-shadow: inset 0 0 0 1px var(--cream); }
  .tlp-foot { display: flex; align-items: center; justify-content: space-between; margin-top: 10px; padding-bottom: 18px; }
  .tlp-foot span { color: var(--muted); font: 500 10px/1 var(--mono); text-transform: uppercase; letter-spacing: .12em; }
  .tlp-foot a { color: var(--muted); text-decoration: none; font: 500 11px/1 var(--mono); text-transform: uppercase; letter-spacing: .14em; }
  .tlp-foot a:hover { color: var(--cream); }
  .freelance-block { margin-top: 22px; padding-bottom: 44px; }
  .freelance-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px 16px; margin-bottom: 14px; }
  .freelance-head h2 { margin: 0; font-size: 20px; font-weight: 600; letter-spacing: -.02em; }
  .freelance-head p { margin: 0; font-size: 13px; color: var(--muted); }
  .freelance-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
  .freelance-card { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; width: 100%; padding: 18px 18px 16px; border: 1px solid var(--line); border-radius: 14px; background: var(--surface, var(--panel)); color: var(--fg); text-align: left; font: inherit; cursor: pointer; transition: border-color .18s, background-color .18s, transform .18s; }
  .freelance-card:hover, .freelance-card:focus-visible { border-color: var(--accent); transform: translateY(-2px); }
  .freelance-card-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%; }
  .freelance-card strong { font-size: 16px; font-weight: 600; letter-spacing: -.015em; }
  .freelance-card-arrow { font: 400 13px/1 var(--mono); color: var(--muted); transition: transform .18s, color .18s; }
  .freelance-card:hover .freelance-card-arrow { color: var(--accent); transform: translate(2px, -2px); }
  .freelance-card-role { font: 500 11px/1.4 var(--mono); color: var(--accent); letter-spacing: .04em; text-transform: uppercase; }
  .freelance-card-summary { margin: 4px 0 0; font-size: 13px; line-height: 1.5; color: var(--muted); }
  @media (max-width: 960px) { .freelance-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 560px) { .freelance-grid { grid-template-columns: 1fr; } }
  @media (prefers-reduced-motion: reduce) { .freelance-card, .freelance-card-arrow { transition: none; } .freelance-card:hover, .freelance-card:focus-visible { transform: none; } }
  .tlp-read-role { display:inline-flex; align-items:center; min-height:40px; margin-bottom:10px; color:var(--accent); text-decoration:none; font-weight:500; text-underline-offset:4px; }
  .tlp-read-role:hover { text-decoration:underline; }
  .tlp-hint-mobile { display: none; }
  @media (max-width: 700px) {
    .tlp { min-width: 780px; height: 320px; min-height: 280px; }
    body[data-view="arcade"] .tlp { height: 56vh; min-height: 430px; }
    /* tilt year labels so they never crowd each other on small screens */
    .tlp-year { transform: rotate(35deg); transform-origin: 0 0; font-size: 10px; }
    .tlp-hint-desktop { display: none; }
    .tlp-hint-mobile { display: inline; }
    .tlp-head { flex-direction: column; align-items: flex-start; gap: 8px; }
    .tlp-legend { flex-direction: row; flex-wrap: wrap; gap: 14px; }
  }
  /* modal */
  .tlp-modal { position:fixed; inset:0; z-index:50; display:none; width:100vw; max-width:none; height:100dvh; max-height:none; margin:0; padding:0; border:0; background:transparent; color:inherit; }
  .tlp-modal[open] { display:block; }
  .tlp-modal::backdrop { background:transparent; }
  body:has(.tlp-modal[open]) { overflow:hidden; }
  .tlp-backdrop { position: absolute; inset: 0; background: rgba(22,21,15,.72); backdrop-filter: blur(2px); }
  .tlp-dialog { position: relative; width: min(1000px, calc(100% - 20px)); margin: 4vh auto; padding: 22px 26px 26px; max-height: 92vh; overflow: auto; }
  @media (max-width: 700px) {
    .tlp-dialog { margin: 2.5vh auto; padding: 18px 14px; max-height: 95vh; }
    .tlp-role { padding-right: 30px; } /* keep clear of the close button */
  }
  .tlp-close { position: absolute; top: 10px; right: 10px; min-width:44px; min-height:44px; background: none; border: none; color: var(--muted); font-size: 26px; line-height: 1; cursor: pointer; }
  .tlp-close:hover { color: var(--accent); }
  .tlp-role { font-size: 20px; font-weight: 600; letter-spacing: -0.02em; }
  .tlp-meta { font: 500 10px/1 var(--mono); text-transform: uppercase; letter-spacing: .14em; color: var(--muted); margin: 6px 0 16px; }
  .tlp-controls { display: flex; align-items: center; justify-content: center; gap: 16px; margin: 14px 0 0; }
  .tlp-dialog .ft-panel { max-width: none; }
  .tlp-dialog .stage { margin: 12px 0 0; padding: 0; }
  .tlp-cap { margin-top: 16px; min-height: 52px; }
  .tlp-cap-title { color: var(--fg); font-weight: 600; }
  .tlp-cap-text { color: var(--muted); margin-top: 5px; line-height: 1.55; max-width: 74ch; }
`;

const TIMELINE_SCRIPT = `<script>
(function () {
  var scenes = window.__SCENES__ || [];
  var freelance = window.__FREELANCE__ || [];
  if (!scenes.length || !window.SceneEngine) return;
  var allScenes = scenes.concat(freelance);

  var tlp = document.getElementById('tlp');
  var modal = document.getElementById('tlpModal');
  var backdrop = document.getElementById('tlpBackdrop');
  var closeBtn = document.getElementById('tlpClose');
  var roleEl = document.getElementById('tlpRole');
  var metaEl = document.getElementById('tlpMeta');
  var fullEl = modal.querySelector('.fulltext');
  var els = {
    svg: document.getElementById('tlpScene'),
    dots: document.getElementById('tlpDots'),
    capTitle: document.getElementById('tlpCapTitle'),
    capText: document.getElementById('tlpCapText'),
    play: document.getElementById('tlpPlay')
  };
  var controller = null;

  // Bar colour comes from the scene's own category (set in resume/scenes/*.py),
  // so a new role can't quietly land in the wrong colour.
  function catOf(s) { return s.category || 'project'; }

  var frac = window.SceneEngine.period;
  function yrLabel(period) {
    var str = String(period || '');
    var m = str.match(/\\d{4}/g);
    if (!m) return '';
    if (/\\b(?:present|today|now)\\b/i.test(str)) return m[0] + '\\u2013Present';
    return m[0] === m[m.length - 1] ? m[0] : (m[0] + '\\u2013' + m[m.length - 1]);
  }

  var minY = Infinity, maxY = -Infinity, items = [];
  for (var i = 0; i < scenes.length; i++) {
    var f = frac(scenes[i].period); if (!f) continue;
    if (f[0] < minY) minY = f[0];
    if (f[1] > maxY) maxY = f[1];
    items.push({ i: i, title: scenes[i].title, mid: (f[0] + f[1]) / 2 });
  }
  minY = Math.floor(minY); maxY = Math.ceil(maxY);
  items.sort(function (a, b) { return a.mid - b.mid; });

  function build() {
    if (tlp.dataset.runnerActive === 'true') return;
    while (tlp.firstChild) tlp.removeChild(tlp.firstChild);
    var W = tlp.clientWidth || 900;
    var padX = 48;
    var innerW = Math.max(1, W - padX * 2);
    function xf(y) { return padX + (y - minY) / (maxY - minY) * innerW; }

    // Pack standard roles into lower lanes, then crown any umbrella studio role above its engagements.
    var standard = [], umbrellas = [];
    for (var ri = 0; ri < scenes.length; ri++) {
      var f = frac(scenes[ri].period); if (!f) continue;
      var s = f[0], e = f[1];
      if (e <= s) { s = Math.floor(s); e = s + 1; } // year-only -> full-year block
      var entry = { i: ri, title: scenes[ri].title, s: s, e: e, umbrella: !!scenes[ri].umbrella };
      if (entry.umbrella) umbrellas.push(entry); else standard.push(entry);
    }
    standard.sort(function (a, b) { return a.s - b.s; });
    umbrellas.sort(function (a, b) { return a.s - b.s; });

    var lanes = [], laneH = 44, barH = 12, gap = 10, placed = [];
    for (var k = 0; k < standard.length; k++) {
      var it = standard[k];
      var sx = xf(it.s), ex = xf(it.e);
      var barW = Math.max(12, ex - sx);
      var yr = yrLabel(scenes[it.i].period);
      var nameW = it.title.length * 8 + yr.length * 7 + 22;
      var alignRight = sx + nameW > W - 18;
      var labelLeft = alignRight ? Math.max(padX, ex - nameW) : sx;
      var occL = Math.min(sx, labelLeft);
      var occR = Math.max(sx + barW, labelLeft + nameW);
      var lane = -1;
      for (var r = 0; r < lanes.length; r++) { if (lanes[r] + gap <= occL) { lane = r; break; } }
      if (lane === -1) { lane = lanes.length; lanes.push(0); }
      lanes[lane] = occR;
      placed.push({ it: it, sx: sx, barW: barW, lane: lane, alignRight: alignRight, extraTop: 0 });
    }

    var maxLane = lanes.length ? lanes.length - 1 : 0;
    for (var u = 0; u < umbrellas.length; u++) {
      var umb = umbrellas[u];
      var usx = xf(umb.s), uex = xf(umb.e);
      var ubarW = Math.max(12, uex - usx);
      var uyr = yrLabel(scenes[umb.i].period);
      var unameW = umb.title.length * 8 + uyr.length * 7 + 72;
      var uAlignRight = usx + unameW > W - 18;
      var underMax = -1;
      for (var j = 0; j < placed.length; j++) {
        var existing = placed[j].it;
        if (existing.s < umb.e && existing.e > umb.s) {
          if (placed[j].lane > underMax) underMax = placed[j].lane;
        }
      }
      var crownLane = Math.max(1, underMax + 1);
      if (crownLane > maxLane) maxLane = crownLane;
      placed.push({ it: umb, sx: usx, barW: ubarW, lane: crownLane, alignRight: uAlignRight, extraTop: 14 });
    }

    var isArcade = document.body.dataset.view === 'arcade';
    var bottomPad = window.innerWidth <= 700 ? 54 : 44;
    var H;
    if (isArcade) {
      tlp.style.height = '';
      H = tlp.clientHeight || 480;
    } else {
      H = Math.max(260, (maxLane + 1) * laneH + bottomPad + (umbrellas.length ? 92 : 78));
      tlp.style.height = H + 'px';
    }
    var baseY = H - bottomPad;

    // shaded umbrella backdrop behind bars
    for (var pz = 0; pz < placed.length; pz++) {
      if (!placed[pz].it.umbrella) continue;
      var zItem = placed[pz];
      var zTop = baseY - 34 - zItem.lane * laneH - zItem.extraTop + 4;
      var zone = document.createElement('div');
      zone.className = 'tlp-umbrella-zone';
      zone.setAttribute('aria-hidden', 'true');
      zone.style.left = zItem.sx + 'px';
      zone.style.width = zItem.barW + 'px';
      zone.style.top = zTop + 'px';
      zone.style.height = Math.max(0, baseY - zTop) + 'px';
      tlp.appendChild(zone);
    }

    // faint vertical gridline per year
    for (var gy = minY; gy <= maxY; gy++) {
      var grid = document.createElement('div');
      grid.className = 'tlp-grid';
      grid.style.left = xf(gy) + 'px'; grid.style.top = '10px'; grid.style.height = (baseY - 10) + 'px';
      tlp.appendChild(grid);
    }

    // baseline + year ticks/labels
    var line = document.createElement('div');
    line.className = 'tlp-line';
    line.style.left = padX + 'px'; line.style.right = padX + 'px'; line.style.top = baseY + 'px';
    tlp.appendChild(line);
    for (var y = minY; y <= maxY; y++) {
      var tx = xf(y);
      var tick = document.createElement('div');
      tick.className = 'tlp-tick';
      tick.style.left = tx + 'px'; tick.style.top = (baseY - 5) + 'px'; tick.style.height = '11px';
      tlp.appendChild(tick);
      var yl = document.createElement('div');
      yl.className = 'tlp-year';
      yl.style.left = tx + 'px'; yl.style.top = (baseY + 12) + 'px';
      yl.textContent = y;
      tlp.appendChild(yl);
    }

    for (var p = 0; p < placed.length; p++) {
      var item = placed[p];
      var role = item.it;
      var barTop = baseY - 34 - item.lane * laneH - item.extraTop;
      var bar = document.createElement('button');
      bar.type = 'button';
      bar.setAttribute('aria-label', role.title + ', ' + yrLabel(scenes[role.i].period));
      bar.className = 'tlp-bar ' + catOf(scenes[role.i]) + (role.umbrella ? ' is-umbrella' : '');
      bar.dataset.role = scenes[role.i].id;
      bar.dataset.title = role.title;
      bar.style.left = item.sx + 'px'; bar.style.width = item.barW + 'px'; bar.style.top = barTop + 'px'; bar.style.height = barH + 'px';
      var name = document.createElement('span');
      name.className = 'tlp-bar-name';
      if (item.alignRight) { name.style.left = 'auto'; name.style.right = '0'; }
      var suffix = yrLabel(scenes[role.i].period) + (role.umbrella ? ' \\u00B7 Founder' : '');
      name.innerHTML = role.title + ' <small>' + suffix + '</small>';
      bar.appendChild(name);
      (function (sceneObj) { bar.addEventListener('click', function () { openScene(sceneObj); }); })(scenes[role.i]);
      tlp.appendChild(bar);
    }
  }

  var lastFocus = null;
  function openScene(s) {
    roleEl.textContent = s.role;
    var meta = [s.title];
    if (s.period) meta.push(s.period);
    else meta.push('Freelance client');
    if (s.via) meta.push('via ' + s.via);
    metaEl.textContent = meta.join(' \\u00B7 ');
    document.getElementById('tlpReadRole').href = '/resume#' + encodeURIComponent(s.id);
    if (window.FullText) window.FullText.show(fullEl, s.id);
    lastFocus = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    if (!modal.open) modal.showModal();
    history.replaceState(null, '', '#' + s.id);
    closeBtn.focus();
    if (controller) controller.stop();
    controller = window.SceneEngine.mount(s, els);
  }
  function close() {
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    modal.close();
    history.replaceState(null, '', location.pathname + location.search);
    if (controller) { controller.stop(); controller = null; }
    if (lastFocus && lastFocus.focus) { lastFocus.focus(); lastFocus = null; }
  }
  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);
  modal.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
  if (window.FullText) window.FullText.wire(fullEl, function () { if (controller) controller.pause(); });

  document.querySelectorAll('[data-freelance-id]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-freelance-id');
      var target = freelance.find(function (s) { return s.id === id; });
      if (target) openScene(target);
    });
  });

  build();
  function openLinkedRole() {
    var id = location.hash.slice(1);
    var target = allScenes.find(function (scene) { return scene.id === id; });
    if (target) openScene(target);
  }
  openLinkedRole();
  window.addEventListener('hashchange', openLinkedRole);
  tlp.addEventListener('runner-exit', build);
  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(build, 150); });
})();
</script>`;

export function renderTimelinePage(view: PortfolioView = 'original'): string {
  const data = JSON.stringify(SCENES).replace(/</g, "\\u003c");
  const freelanceData = JSON.stringify(FREELANCE_SCENES).replace(/</g, "\\u003c");
  const appearance = experienceAppearance(view);

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="theme-color" content="${appearance.color}" />
${FAVICON}
${FONTS_LINK}
<title>${SITE.name} · timeline</title>
<meta name="description" content="A career timeline you can walk through, role by role." />
<style>${styles}${SCENE_STYLES}${FULLTEXT_STYLES}${TIMELINE_STYLES}${appearance.styles}${view === 'arcade' ? runnerStyles : ''}${PRINT_STYLES}</style>
</head>
<body class="${appearance.bodyClass}" data-view="${view}">
  ${appearance.background}
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="wrap tlp-wrap">
    ${experienceNavigation(view, '/timeline')}
    <main id="main">
    ${sectionLabel("Timeline", `${SCENES.length} roles · ${FREELANCE_SCENES.length} freelance clients`)}
    <div class="tlp-head">
      <div>
        <h1 class="page-h1">My experience over the years</h1>
        <p class="page-lede">Every role on one line. Click any company to watch how it was built.</p>
      </div>
      <div class="tlp-legend">
        <span class="lg job"><i></i> Regular job</span>
        <span class="lg contract"><i></i> Contractor</span>
        <span class="lg project"><i></i> Founder</span>
      </div>
    </div>
    ${view === 'arcade' ? '<div class="timeline-stage" data-timeline-stage>' : ''}
    <div class="tlp-scroll">
      <div class="tlp" id="tlp"></div>
    </div>
    ${view === 'arcade' ? timelineRunner() + '</div>' : ''}
    <div class="tlp-foot">
      <span class="tlp-hint-desktop">click a company</span>
      <span class="tlp-hint-mobile">swipe ↔ · tap a company</span>
      <a href="/resume" data-keep-fragment>List view</a>
    </div>
    <section class="freelance-block" aria-labelledby="freelance-clients-title">
      <div class="freelance-head">
        <h2 id="freelance-clients-title">Freelance clients</h2>
        <p>Focused data &amp; AI engagements delivered through CortexLabs. Click any client to view the architecture.</p>
      </div>
      <div class="freelance-grid">
        ${FREELANCE_SCENES.map(client => `<button type="button" class="freelance-card" data-freelance-id="${esc(client.id)}"><span class="freelance-card-top"><strong>${esc(client.title)}</strong><span class="freelance-card-arrow" aria-hidden="true">↗</span></span><span class="freelance-card-role">${esc(client.role)}</span><p class="freelance-card-summary">${esc(client.summary)}</p></button>`).join('')}
      </div>
    </section>
    </main>
  </div>

  <dialog class="tlp-modal" id="tlpModal" aria-hidden="true" aria-labelledby="tlpRole">
    <div class="tlp-backdrop" id="tlpBackdrop"></div>
    <div class="tlp-dialog on-cream chamfer">
      <button class="tlp-close" id="tlpClose" aria-label="close">×</button>
      <div class="tlp-role" id="tlpRole"></div>
      <div class="tlp-meta" id="tlpMeta"></div>
      <a class="tlp-read-role" id="tlpReadRole" href="/resume">Read this role as text →</a>
      ${renderFullText([...SCENES, ...FREELANCE_SCENES])}
      <div class="stage">
        ${media(
          `<div class="scene-scroll"><svg id="tlpScene" class="scene-svg" viewBox="0 0 1180 560" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Systems diagram"></svg></div>`
        )}
      </div>
      <div class="tlp-controls">
        ${playButton("tlpPlay")}
        <div class="beat-dots" id="tlpDots"></div>
      </div>
      <div class="tlp-cap" aria-live="polite">
        <div class="tlp-cap-title" id="tlpCapTitle"></div>
        <div class="tlp-cap-text" id="tlpCapText"></div>
      </div>
    </div>
  </dialog>

  <script>window.__SCENES__ = ${data};window.__FREELANCE__ = ${freelanceData};</script>
  ${SCENE_ENGINE_SCRIPT}
  ${FULLTEXT_SCRIPT}
  ${PRINT_SCRIPT}
  ${TIMELINE_SCRIPT}
  ${view === 'arcade' ? '<script type="module">import { initTimelineRunner } from "/timeline/runner.mjs"; initTimelineRunner();</script>' : ''}
  <script type="module" src="/appearance.mjs"></script>
</body>
</html>`;
}
