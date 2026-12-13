// ----------------------------------------------------------------------------
// Shared scene engine — the SVG keynote renderer used by BOTH the resume page
// and the timeline modal. One source of truth for the animation.
//
//   window.SceneEngine.mount(scene, { svg, dots, capTitle, capText, play })
//     -> { stop, pause, play }
//   window.SceneEngine.period("May 2019 – Mar 2021") -> [2019.33, 2021.16]
//
// Builds the scene into `svg`, wires the beat dots, autoplays through the beats
// and holds on the last one (glowing). Touching a dot or swiping pauses — once
// you take control the captions stop moving under you; the play button (if the
// page supplies one) resumes. Call the returned .stop() to halt entirely (e.g.
// when a modal closes). Reduced-motion jumps straight to the final frame.
//
// The diagram is drawn on a cream media panel, so every colour below is an
// on-surface token (see styles.ts) and reads on that ground.
// ----------------------------------------------------------------------------

export const SCENE_STYLES = `
  .scene-svg { width: 100%; height: auto; display: block; }
  .node-box { fill: var(--bg); stroke-width: 1.5; }
  .node-label { font-family: var(--sans); font-size: 16px; font-weight: 600; fill: var(--fg); letter-spacing: -0.01em; }
  .node-sub { font-family: var(--mono); font-size: 10px; fill: var(--muted); letter-spacing: .04em; }
  .node .node-inner { opacity: 0; transform: scale(.82); transform-box: fill-box; transform-origin: center; transition: opacity .5s ease, transform .5s cubic-bezier(.2,.8,.2,1); }
  .node.on .node-inner { opacity: 1; transform: scale(1); }
  .flow-path { fill: none; stroke: var(--flow-color, var(--muted)); stroke-width: 1.6; stroke-dasharray: 1; stroke-dashoffset: 1; opacity: .45; transition: stroke-dashoffset .8s ease, opacity .5s ease; }
  .flow.on .flow-path { stroke-dashoffset: 0; }
  .flow.on.active .flow-path { opacity: 1; }
  .flow.glow .flow-path { stroke: var(--accent); stroke-width: 2.2; }
  .flow.glow.on .flow-path { opacity: .82; }
  .flow.glow.on.active .flow-path { opacity: 1; }
  .flow-pulse { fill: var(--accent); opacity: 0; }
  @keyframes flowGlow { 0%, 100% { opacity: .5; } 50% { opacity: 1; } }
  .done .flow.on .flow-path { stroke: var(--accent); animation: flowGlow 2.6s ease-in-out infinite; }
  @media (prefers-reduced-motion: reduce) { .done .flow.on .flow-path { animation: none; } }
  .beat-dots { display: flex; gap: 10px; }
  .beat-dot { width: 9px; height: 9px; background: var(--dim); border: none; cursor: pointer; padding: 0; transform: rotate(45deg); }
  .beat-dot.on { background: var(--accent); }
  /* play/pause — the engine unhides it, so no-JS never sees a dead button */
  .pp { display: inline-flex; align-items: center; gap: 8px; font: 500 10px/1 var(--mono); text-transform: uppercase; letter-spacing: .14em; background: var(--panel); color: var(--fg); border: 0; padding: 10px 14px; cursor: pointer; --c: 7px; }
  .pp[hidden] { display: none; } /* author \`display\` would beat the UA [hidden] rule */
  .pp:hover { color: var(--accent); }
  .pp svg { width: 9px; height: 9px; fill: currentColor; display: block; }
  .pp .ic-pause, .pp.playing .ic-play { display: none; }
  .pp.playing .ic-pause { display: block; }
  /* The diagram sits on a bracketed cream panel. */
  .stage { padding: 10px; }
  .stage .media-inner { padding: 10px; }
  /* On phones the diagram scrolls sideways instead of shrinking to unreadable. */
  .scene-scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; }
  @media (max-width: 700px) {
    .scene-scroll .scene-svg { min-width: 640px; }
  }
  @media (pointer: coarse) {
    .beat-dots { gap: 14px; }
    .beat-dot { width: 13px; height: 13px; }
    .pp { padding: 12px 16px; }
  }
`;

/** Markup for the play/pause button. Pass the element to mount() as `play`. */
export function playButton(id: string): string {
  return `<button type="button" class="pp chamfer" id="${id}" hidden aria-label="pause the walkthrough">
        <svg class="ic-play" viewBox="0 0 24 24" aria-hidden="true"><polygon points="5,3 21,12 5,21"/></svg>
        <svg class="ic-pause" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="6" height="18"/><rect x="14" y="3" width="6" height="18"/></svg>
        <span class="pp-label">Pause</span>
      </button>`;
}

export const SCENE_ENGINE_SCRIPT = `<script>
window.SceneEngine = (function () {
  var NS = 'http://www.w3.org/2000/svg';
  var VB_W = 1180, VB_H = 560, PAD_X = 100, PAD_Y = 78;
  var NODE_W = 180, NODE_H = 64, NODE_C = 9, BEAT_MS = 2900;
  // Node strokes by kind, tuned for the cream panel.
  var KIND = { source: '#3b7dd8', core: '#f4551d', sink: '#c98a12', science: '#8d5fc4' };
  // Scenes may pin their own colours; these were picked for the old dark
  // ground and are mapped onto the new palette here rather than in 11 JSONs.
  var RECOLOR = { '#8ecbff': '#3b7dd8', '#9a8f80': '#8a7f70', '#6ee7b7': '#f4551d' };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function X(nx) { return PAD_X + nx * (VB_W - 2 * PAD_X); }
  function Y(ny) { return PAD_Y + ny * (VB_H - 2 * PAD_Y); }
  function el(name) { return document.createElementNS(NS, name); }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }
  function tone(c) { return c ? (RECOLOR[String(c).toLowerCase()] || c) : c; }

  // Chamfered box, centred on the origin — the same silhouette as the cards.
  function boxPath(w, h, c) {
    var l = -w / 2, t = -h / 2, r = w / 2, b = h / 2;
    return 'M' + (l + c) + ' ' + t + 'H' + (r - c) + 'L' + r + ' ' + (t + c) + 'V' + (b - c) +
      'L' + (r - c) + ' ' + b + 'H' + (l + c) + 'L' + l + ' ' + (b - c) + 'V' + (t + c) + 'Z';
  }

  // "May 2019 – Mar 2021" -> [2019.33, 2021.16]. Supports "Present" / "Today".
  // Shared by the resume rail and the timeline axis so they can't drift apart.
  function period(str) {
    var mon = { jan:0, feb:1, mar:2, apr:3, may:4, jun:5, jul:6, aug:7, sep:8, oct:9, nov:10, dec:11 };
    var re = /([A-Za-z]{3})?[a-z]*\\s*(\\d{4})/g;
    var m, pts = [];
    while ((m = re.exec(str))) {
      if (!m[2]) continue;
      var mm = m[1] ? (mon[m[1].toLowerCase()] || 0) : 0;
      pts.push(parseInt(m[2], 10) + mm / 12);
    }
    if (/\\b(?:present|today|now)\\b/i.test(str)) {
      var now = new Date();
      pts.push(now.getFullYear() + (now.getMonth() + now.getDate() / 31) / 12);
    }
    return pts.length ? [pts[0], pts[pts.length - 1]] : null;
  }

  function mount(scene, els) {
    var svg = els.svg, dotsEl = els.dots, capTitle = els.capTitle, capText = els.capText;
    var playBtn = els.play || null;
    var timer = null, nodeEls = {}, flowEls = {}, beatIdx = 0, playing = false;

    clear(svg);
    svg.setAttribute('viewBox', '0 0 ' + VB_W + ' ' + VB_H);
    svg.setAttribute('aria-label', scene.title + ' — systems diagram');

    var flowLayer = el('g'); svg.appendChild(flowLayer);
    var nodeLayer = el('g'); svg.appendChild(nodeLayer);

    var byId = {};
    for (var i = 0; i < scene.nodes.length; i++) byId[scene.nodes[i].id] = scene.nodes[i];

    for (var j = 0; j < scene.flows.length; j++) {
      var fl = scene.flows[j];
      var a = byId[fl.src], z = byId[fl.dst];
      var x1 = X(a.x) + NODE_W / 2, y1 = Y(a.y);
      var x2 = X(z.x) - NODE_W / 2, y2 = Y(z.y);
      var dx = Math.max(36, (x2 - x1) * 0.32);
      var d = 'M ' + x1 + ' ' + y1 + ' C ' + (x1 + dx) + ' ' + y1 + ', ' + (x2 - dx) + ' ' + y2 + ', ' + x2 + ' ' + y2;
      var g = el('g'); g.setAttribute('class', 'flow' + (fl.glow ? ' glow' : ''));
      var fc = tone(fl.color);
      if (fc) g.style.setProperty('--flow-color', fc);
      var path = el('path');
      path.setAttribute('d', d); path.setAttribute('pathLength', '1'); path.setAttribute('class', 'flow-path');
      g.appendChild(path);
      var pulse = el('circle');
      pulse.setAttribute('r', fl.glow ? '5' : '3.6'); pulse.setAttribute('class', 'flow-pulse');
      if (fc) pulse.style.fill = fc;
      var mo = el('animateMotion');
      mo.setAttribute('dur', '1.05s'); mo.setAttribute('begin', 'indefinite');
      mo.setAttribute('path', d); mo.setAttribute('fill', 'remove');
      (function (pl) { mo.addEventListener('endEvent', function () { pl.style.opacity = '0'; }); })(pulse);
      pulse.appendChild(mo);
      g.appendChild(pulse);
      flowLayer.appendChild(g);
      flowEls[fl.id] = { g: g, pulse: pulse, mo: mo };
    }

    for (var k = 0; k < scene.nodes.length; k++) {
      var n = scene.nodes[k];
      var color = tone(n.color) || KIND[n.kind] || '#8a7f70';
      var outer = el('g'); outer.setAttribute('class', 'node');
      outer.setAttribute('transform', 'translate(' + X(n.x) + ',' + Y(n.y) + ')');
      var inner = el('g'); inner.setAttribute('class', 'node-inner');
      var box = el('path');
      box.setAttribute('d', boxPath(NODE_W, NODE_H, NODE_C));
      box.setAttribute('class', 'node-box'); box.setAttribute('stroke', color);
      inner.appendChild(box);
      var label = el('text');
      label.setAttribute('class', 'node-label'); label.setAttribute('text-anchor', 'middle');
      label.setAttribute('y', n.sublabel ? -3 : 5);
      label.textContent = n.label;
      inner.appendChild(label);
      if (n.sublabel) {
        var sub = el('text');
        sub.setAttribute('class', 'node-sub'); sub.setAttribute('text-anchor', 'middle');
        sub.setAttribute('y', 15); sub.textContent = n.sublabel;
        inner.appendChild(sub);
      }
      outer.appendChild(inner);
      nodeLayer.appendChild(outer);
      nodeEls[n.id] = { g: outer };
    }

    function showBeat(i) {
      beatIdx = i;
      var showN = {}, showF = {};
      for (var b2 = 0; b2 <= i; b2++) {
        var bt = scene.beats[b2];
        for (var a2 = 0; a2 < bt.nodes.length; a2++) showN[bt.nodes[a2]] = 1;
        for (var c2 = 0; c2 < bt.flows.length; c2++) showF[bt.flows[c2]] = 1;
      }
      var cur = scene.beats[i];
      var activeF = {};
      for (var af = 0; af < cur.flows.length; af++) activeF[cur.flows[af]] = 1;
      for (var nid in nodeEls) nodeEls[nid].g.classList.toggle('on', !!showN[nid]);
      for (var fid in flowEls) {
        var on = !!showF[fid];
        flowEls[fid].g.classList.toggle('on', on);
        flowEls[fid].g.classList.toggle('active', !!activeF[fid]);
        if (!on) flowEls[fid].pulse.style.opacity = '0';
      }
      for (var p = 0; p < cur.flows.length; p++) {
        (function (fe) {
          if (!fe) return;
          setTimeout(function () { fe.pulse.style.opacity = '1'; try { fe.mo.beginElement(); } catch (e) {} }, 380);
        })(flowEls[cur.flows[p]]);
      }
      svg.classList.toggle('done', i === scene.beats.length - 1);
      if (dotsEl) {
        var dts = dotsEl.children;
        for (var q = 0; q < dts.length; q++) dts[q].classList.toggle('on', q === i);
      }
      if (capTitle) capTitle.textContent = cur.title;
      if (capText) capText.textContent = cur.caption;
    }

    function clearTimer() { if (timer) { clearTimeout(timer); timer = null; } }

    function setPlaying(on) {
      playing = on;
      if (!playBtn) return;
      playBtn.classList.toggle('playing', on);
      var lb = playBtn.querySelector('.pp-label');
      if (lb) lb.textContent = on ? 'Pause' : 'Play';
      playBtn.setAttribute('aria-label', (on ? 'pause' : 'play') + ' the walkthrough');
    }

    function runFrom(i) {
      clearTimer();
      showBeat(i);
      if (!reduce && i < scene.beats.length - 1) {
        setPlaying(true);
        timer = setTimeout(function () { runFrom(i + 1); }, BEAT_MS);
      } else {
        setPlaying(false);
      }
    }

    function pause() { clearTimer(); setPlaying(false); }

    function play() {
      if (beatIdx >= scene.beats.length - 1) { runFrom(0); return; } // ended -> replay
      clearTimer();
      setPlaying(true);
      timer = setTimeout(function () { runFrom(beatIdx + 1); }, BEAT_MS);
    }

    // Stepping by hand pauses: you asked for this beat, you get to read it.
    function step(i) { pause(); showBeat(i); }

    function onPlayClick() { if (playing) pause(); else play(); }
    if (playBtn && !reduce) {
      playBtn.hidden = false;
      playBtn.addEventListener('click', onPlayClick);
    }

    if (dotsEl) {
      clear(dotsEl);
      for (var di = 0; di < scene.beats.length; di++) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'beat-dot'; dot.title = scene.beats[di].title;
        dot.setAttribute('aria-label', 'beat ' + (di + 1) + ': ' + scene.beats[di].title);
        (function (idx) { dot.addEventListener('click', function () { step(idx); }); })(di);
        dotsEl.appendChild(dot);
      }
    }

    // Swipe on the diagram: left = next beat, right = previous. The scene
    // also pans horizontally inside its scroll container on small screens,
    // so a swipe only navigates when the pan already sits at the relevant
    // edge (or there's nothing to pan) — same convention as photo carousels.
    var scroller = svg.parentElement, touchState = null;
    function onTouchStart(e) {
      if (e.touches.length !== 1) return;
      touchState = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        t: Date.now(),
        atL: scroller.scrollLeft <= 2,
        atR: scroller.scrollLeft >= scroller.scrollWidth - scroller.clientWidth - 2
      };
    }
    function onTouchEnd(e) {
      var st = touchState;
      touchState = null;
      if (!st || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - st.x;
      var dy = e.changedTouches[0].clientY - st.y;
      if (Date.now() - st.t > 700 || Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      if (dx < 0 && st.atR && beatIdx < scene.beats.length - 1) step(beatIdx + 1);
      else if (dx > 0 && st.atL && beatIdx > 0) step(beatIdx - 1);
    }
    scroller.addEventListener('touchstart', onTouchStart, { passive: true });
    scroller.addEventListener('touchend', onTouchEnd, { passive: true });

    if (reduce) showBeat(scene.beats.length - 1); else runFrom(0);

    return {
      pause: pause,
      play: play,
      stop: function () {
        clearTimer();
        setPlaying(false);
        if (playBtn) playBtn.removeEventListener('click', onPlayClick);
        scroller.removeEventListener('touchstart', onTouchStart);
        scroller.removeEventListener('touchend', onTouchEnd);
      }
    };
  }

  return { mount: mount, period: period };
})();
</script>`;
