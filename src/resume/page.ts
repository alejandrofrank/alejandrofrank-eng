import { experienceAppearance, experienceNavigation } from '../experience-appearance';
import type { PortfolioView } from '../appearance';
import { styles } from '../styles';
import { FAVICON } from '../favicon';
import { FONTS_LINK } from '../ui';
import { SITE } from '../content';
import { esc } from '../panels/helpers';
import { RECENT_SCENES, FREELANCE_SCENES } from './data/scenes.generated';

const listStyles = `
.resumewrap .experience-toolbar { width:100%; max-width:860px; margin:0 auto 18px; }
.experience-list-page { width:100%; max-width:860px; margin:0 auto; padding-bottom:48px; }
.experience-list-page h1 { font-size:30px; line-height:1.25; margin:12px 0; }
.experience-list-intro { color:var(--muted); line-height:1.6; margin:0 0 28px; }
.experience-list { list-style:none; padding:0; margin:0; }
.experience-entry { padding:26px 0; border-top:1px solid var(--line); scroll-margin-top:24px; }
.experience-entry:target { outline:2px solid var(--accent); outline-offset:8px; }
.experience-entry header { display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:8px 24px; }
.experience-entry h2 { font-size:21px; line-height:1.3; margin:0; }
.experience-entry .role-dates { color:var(--muted); font-size:14px; font-variant-numeric:tabular-nums; }
.experience-entry .role-title { font-weight:600; margin:8px 0; }
.experience-entry .role-via { font:500 12px/1 var(--mono); color:var(--muted); margin-left:8px; }
.experience-entry .role-summary { max-width:72ch; line-height:1.65; margin:0 0 12px; }
.experience-entry a { display:inline-flex; align-items:center; min-height:40px; color:var(--accent); text-decoration:none; font-weight:500; text-underline-offset:4px; }
.experience-entry a:hover { text-decoration:underline; }
.freelance-list-section { margin-top:34px; padding-top:28px; border-top:1px solid var(--line); }
.freelance-list-section h2 { font-size:24px; line-height:1.25; margin:0 0 8px; }
.freelance-list-section .experience-list-intro { margin-bottom:20px; }
.freelance-list { list-style:none; padding:0; margin:0; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px; }
.freelance-list-item { padding:20px; border:1px solid var(--line); border-radius:14px; background:color-mix(in srgb,var(--fg) 4%,transparent); scroll-margin-top:24px; }
.freelance-list-item:target { outline:2px solid var(--accent); outline-offset:4px; }
.freelance-list-item h3 { font-size:18px; line-height:1.3; margin:0 0 4px; }
.freelance-list-item .role-title { font:500 12px/1.4 var(--mono); color:var(--accent); text-transform:uppercase; letter-spacing:.05em; margin:0 0 10px; }
.freelance-list-item .role-summary { font-size:14px; color:var(--muted); line-height:1.6; margin:0 0 10px; }
.freelance-list-item a { display:inline-flex; align-items:center; min-height:36px; font-size:14px; color:var(--accent); text-decoration:none; font-weight:500; }
.freelance-list-item a:hover { text-decoration:underline; }
.personal .experience-list-page { background:rgba(15,22,20,.82); -webkit-backdrop-filter:blur(20px) saturate(120%); backdrop-filter:blur(20px) saturate(120%); padding:28px 34px 40px; border:1px solid rgba(255,246,232,.14); border-radius:20px; box-shadow:inset 0 1px 0 rgba(255,248,236,.08),0 24px 64px rgba(6,12,10,.38); }
@media (max-width:680px) { .freelance-list { grid-template-columns:1fr; } }
@media (max-width:600px) { .personal .experience-list-page { padding:20px 18px; }.experience-entry header { display:block; }.role-dates { display:block; margin-top:6px; } }
@media print { body,.personal .experience-list-page { background:white!important; color:#111!important; }.experience-entry,.freelance-list-item { break-inside:avoid; border-color:#bbb; }.experience-entry a,.freelance-list-item a,.skip-link { display:none; }.experience-entry .role-dates,.experience-list-intro,.freelance-list-item .role-summary { color:#444; }.personal .experience-list-page { border:0; padding:0; } }
`;

/** A complete reading path, available before scripts load. Diagrams remain optional. */
export function renderResumePage(view: PortfolioView = 'original'): string {
  const appearance = experienceAppearance(view);
  return `<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="${appearance.color}">${FAVICON}${FONTS_LINK}
<title>${esc(SITE.name)} · Experience</title><meta name="description" content="Roles, dates and engineering work by ${esc(SITE.name)}.">
<style>${styles}${appearance.styles}${listStyles}</style></head>
<body class="${appearance.bodyClass}" data-view="${view}">${appearance.background}
<a class="skip-link" href="#main">Skip to content</a><div class="wrap resumewrap">
${experienceNavigation(view, '/resume')}
<main id="main" class="experience-list-page"><h1>Experience</h1><p class="experience-list-intro">${RECENT_SCENES.length} roles, most recent first. Open any role to explore the systems behind it.</p>
<ol class="experience-list">${RECENT_SCENES.map(scene => `<li class="experience-entry" id="${esc(scene.id)}"><article aria-labelledby="role-${esc(scene.id)}"><header><h2 id="role-${esc(scene.id)}">${esc(scene.title)}</h2><span class="role-dates">${esc(scene.period)}</span></header><p class="role-title">${esc(scene.role)}${scene.via ? `<span class="role-via">· via ${esc(scene.via)}</span>` : ''}</p><p class="role-summary">${esc(scene.summary)}</p><a href="/timeline#${encodeURIComponent(scene.id)}">Explore this role →</a></article></li>`).join('')}</ol>
<section class="freelance-list-section" aria-labelledby="freelance-list-heading"><h2 id="freelance-list-heading">Freelance clients</h2><p class="experience-list-intro">Focused data &amp; AI engagements delivered through CortexLabs.</p>
<ul class="freelance-list">${FREELANCE_SCENES.map(client => `<li class="freelance-list-item" id="${esc(client.id)}"><article aria-labelledby="role-${esc(client.id)}"><h3 id="role-${esc(client.id)}">${esc(client.title)}</h3><p class="role-title">${esc(client.role)}</p><p class="role-summary">${esc(client.summary)}</p><a href="/timeline#${encodeURIComponent(client.id)}">Explore this project →</a></article></li>`).join('')}</ul></section>
</main></div><script type="module" src="/appearance.mjs"></script></body></html>`;
}
