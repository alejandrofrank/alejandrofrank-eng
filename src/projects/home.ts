import { SITE, LINKS } from '../content';
import { esc } from '../panels/helpers';
import { RECENT_SCENES } from '../resume/data/scenes.generated';
import { PROJECTS, projectPath } from './catalog';
import { readingShell, projectState } from './page';

const homeStyles = `
.tech-home-intro { padding:32px 0 36px; }
.tech-home-intro h1 { font-size:clamp(30px,3.6vw,40px); letter-spacing:-.03em; }
.tech-home-location { margin-top:8px; color:var(--muted); font:500 12px/1.5 var(--mono); letter-spacing:.08em; text-transform:uppercase; }
.tech-home-intro>p:last-of-type { max-width:62ch; margin-top:18px; color:var(--muted); font-size:17px; line-height:1.58; }
.tech-home-choices { display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-top:24px; }
.tech-home-choices>a,.tech-home-choices summary { display:inline-flex; align-items:center; min-height:42px; padding:0 16px; border:1px solid var(--line); border-radius:999px; background:var(--surface); color:var(--fg); font:500 14px/1 var(--sans); cursor:pointer; text-decoration:none; transition:border-color .18s,background-color .18s,color .18s; }
.tech-home-choices>a:hover,.tech-home-choices summary:hover { border-color:var(--accent); color:var(--accent); background:color-mix(in srgb,var(--accent) 10%,var(--surface)); }
.tech-home-choices details { display:contents; }
.tech-home-choices details:not([open]) .tech-home-reveal { display:none; }
.tech-home-choices details[open] summary { border-color:var(--accent); background:color-mix(in srgb,var(--accent) 16%,var(--surface)); color:var(--accent); }
.tech-home-choices summary { list-style:none; }
.tech-home-choices summary::-webkit-details-marker { display:none; }
.tech-home-choices summary::after { content:'+'; margin-left:9px; font:400 15px/1 var(--mono); opacity:.72; }
.tech-home-choices details[open] summary::after { content:'−'; opacity:1; }
.tech-home-reveal { order:1; flex-basis:100%; margin-top:6px; padding:22px 24px; background:var(--surface); border:1px solid var(--line); border-radius:10px; }
.tech-home-reveal p { max-width:68ch; color:var(--muted); }
.tech-home-reveal .tech-about-contact { margin-top:18px; padding-top:16px; border-top:1px solid var(--line); }
.tech-home-reveal .tech-about-contact h2 { font-size:14px; color:var(--muted); font-weight:500; margin:0 0 6px; }
.tech-home-reveal .footer-links { margin:0; }
.tech-home-reveal a { display:inline-flex; align-items:center; min-height:40px; margin-top:6px; color:var(--accent); text-decoration:none; font-size:14px; font-weight:500; }
.tech-home-reveal a:hover { text-decoration:underline; }
.tech-home-work { border-top:1px solid var(--line); padding-top:32px; }
.tech-home-heading { display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:12px; margin-bottom:14px; }
.tech-home-heading h2 { font-size:21px; }
.tech-home-heading>a { display:inline-flex; align-items:center; min-height:40px; font-size:14px; color:var(--accent); text-decoration:none; font-weight:500; }
.tech-home-heading>a:hover { text-decoration:underline; }
.tech-work-list { list-style:none; padding:0; margin:0; }
.tech-work-list li { border-bottom:1px solid var(--line); }
.tech-work-list article { display:grid; grid-template-columns:220px minmax(0,1fr) auto; align-items:start; gap:16px 28px; padding:22px 16px; margin:0 -16px; border-radius:10px; transition:background-color .18s ease; }
.tech-work-list article:hover { background:color-mix(in srgb,var(--surface) 78%,transparent); }
.tech-work-list h3 { font-size:18px; margin:0 0 8px; }
.tech-work-list h3 a { text-decoration:none; color:var(--fg); }
.tech-work-list h3 a:hover { color:var(--accent); }
.tech-work-list p { color:var(--muted); font-size:15px; max-width:64ch; }
.tech-work-list .stack { display:block; margin-top:10px; }
.tech-work-list .read-link { display:inline-flex; align-items:center; min-height:44px; color:var(--accent); text-decoration:none; font-weight:500; }
.tech-work-list .read-link:hover { text-decoration:underline; }
.tech-recent { padding-top:40px; }
.tech-recent-list { list-style:none; padding:0; margin:0; display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:16px; }
.tech-recent-list li { padding:20px; border:1px solid var(--line); border-radius:10px; background:var(--surface); display:flex; flex-direction:column; }
.tech-recent-list h3 { font-size:17px; }
.tech-recent-list .role-period { display:block; color:var(--muted); font:12px/1.6 var(--mono); margin-top:6px; }
.tech-recent-list p { font-size:14px; color:var(--muted); margin:12px 0 14px; flex:1; }
.tech-recent-list a { display:inline-flex; align-items:center; min-height:38px; font-size:14px; color:var(--accent); text-decoration:none; font-weight:500; }
.tech-recent-list a:hover { text-decoration:underline; }
@media (max-width:780px) { .tech-work-list article { grid-template-columns:1fr auto; gap:8px 20px; margin:0 -10px; padding:20px 10px; }.tech-work-list article>div:nth-child(2) { grid-column:1; }.tech-work-list .read-link { grid-column:2; grid-row:1 / 3; align-self:center; }.tech-recent-list { grid-template-columns:1fr; gap:12px; } }
@media (max-width:480px) { .tech-home-intro h1 { font-size:28px; }.tech-home-choices { gap:8px; }.tech-work-list article { display:block; margin:0; padding:20px 0; }.tech-work-list article:hover { background:transparent; }.tech-work-list article>div:nth-child(2) { margin-top:12px; }.tech-work-list .read-link { margin-top:8px; }.tech-home-reveal { padding:16px; } }
`;

/** The Tech landing page is entirely local content, available before JavaScript. */
export function renderTechHome(origin: string): string {
  const recent = RECENT_SCENES.slice(0, 3);
  return readingShell(SITE.role, SITE.subtitle, '/', origin, `
<header class="tech-home-intro"><h1>${esc(SITE.role)}</h1><p class="tech-home-location">Based in ${esc(SITE.location)}</p><p>I build data platforms, automation and AI products. Here are the systems, the decisions behind them, and the parts you can try.</p>
<nav class="tech-home-choices" aria-label="Explore the portfolio">
<details name="tech-home-info" id="about"><summary>About me</summary><div class="tech-home-reveal"><p>${esc(SITE.subtitle)} My work spans market intelligence, data ingestion, product matching and agent coordination.</p><a href="/resume">Read my experience →</a><div class="tech-about-contact" id="contact"><h2>Say hello</h2><nav class="footer-links" aria-label="Say hello">${LINKS.filter(link => !link.href.startsWith('/')).map(link => `<a href="${esc(link.href)}"${link.href.startsWith('https:') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(link.label)}${link.href.startsWith('https:') ? ' ↗' : ''}</a>`).join('')}</nav></div></div></details>
<a href="#projects">Projects</a><a href="/timeline">Experience</a>
</nav></header>
<section class="tech-home-work" id="projects" aria-labelledby="tech-work-title"><div class="tech-home-heading"><h2 id="tech-work-title">Projects</h2><a href="/tech">Open project explorer →</a></div>
<ol class="tech-work-list">${PROJECTS.map(project => `<li><article><div><h3><a href="${projectPath(project)}">${esc(project.title)}</a></h3>${projectState(project)}</div><div><p>${esc(project.summary)}</p><span class="stack">${project.stack.map(esc).join(' · ')}</span></div><a class="read-link" href="${projectPath(project)}" aria-label="Inside ${esc(project.title)}">Inside the project →</a></article></li>`).join('')}</ol></section>
<section class="tech-recent" aria-labelledby="tech-recent-title"><div class="tech-home-heading"><h2 id="tech-recent-title">Recent experience</h2><a href="/resume">All ${RECENT_SCENES.length} roles →</a></div><ol class="tech-recent-list">${recent.map(scene => `<li><h3>${esc(scene.title)}</h3><span class="role-period">${esc(scene.period)}</span><p>${esc(scene.role)}</p><a href="/resume#${encodeURIComponent(scene.id)}">Read this role →</a></li>`).join('')}</ol></section>`, homeStyles, '', 'tech');
}
