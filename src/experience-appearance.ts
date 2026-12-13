import { appearanceStyles, type ExperiencePath, type PortfolioView } from './appearance';
import { navigationStyles, portfolioNavigation } from './navigation';
import { gradientMarkup } from './gradient';
import { personalStyles } from './personal-styles';

// Server-render the selected view so direct links, refresh and no-JS navigation
// use the saved appearance before the first paint.
export function experienceAppearance(view: PortfolioView) {
  return {
    bodyClass: `${view === 'original' ? 'personal' : 'experience-themed'} experience-page`,
    color: { original: '#192822', tech: '#10151c', arcade: '#11121b' }[view],
    background: view === 'original' ? gradientMarkup : '',
    styles: `${view === 'original' ? personalStyles : themedStyles}${appearanceStyles}${toolbarStyles}${navigationStyles}`,
  };
}

export function experienceNavigation(view: PortfolioView, path: ExperiencePath): string {
  const timelineTab = path === '/timeline'
    ? '<span class="exp-tab" aria-current="page">Timeline</span>'
    : '<a class="exp-tab" href="/timeline" data-keep-fragment>Timeline</a>';
  const listTab = path === '/resume'
    ? '<span class="exp-tab" aria-current="page">List</span>'
    : '<a class="exp-tab" href="/resume" data-keep-fragment>List</a>';
  return `${portfolioNavigation(view, 'experience', '', path)}<nav class="experience-toolbar" aria-label="Experience navigation"><div class="exp-switch">${timelineTab}${listTab}</div></nav>`;
}

const toolbarStyles = `
.skip-link { position:absolute; top:-80px; left:20px; padding:12px; background:var(--fg); color:var(--bg); }
.skip-link:focus { top:8px; }
.experience-toolbar { display:flex; align-items:center; flex-wrap:wrap; gap:12px 24px; padding:2px 0 0; margin:0 0 18px; }
.exp-switch { display:inline-flex; align-items:center; padding:4px; gap:3px; border:1px solid var(--line); border-radius:12px; background:color-mix(in srgb,var(--surface,var(--bg)) 88%,transparent); }
.exp-tab { display:inline-flex; align-items:center; justify-content:center; min-height:38px; padding:0 16px; border:1px solid transparent; border-radius:8px; color:var(--muted); font:550 13px/1 var(--sans); text-decoration:none; transition:background-color .18s,border-color .18s,color .18s; }
a.exp-tab:hover { color:var(--fg); background:color-mix(in srgb,var(--fg) 8%,transparent); text-decoration:none; }
.exp-tab[aria-current=page] { color:var(--fg); border-color:color-mix(in srgb,var(--accent) 36%,transparent); background:color-mix(in srgb,var(--accent) 16%,var(--bg)); }
.personal .exp-switch { background:rgba(13,20,18,.36); -webkit-backdrop-filter:blur(14px); backdrop-filter:blur(14px); border-color:rgba(255,246,232,.18); box-shadow:inset 0 1px 0 rgba(255,249,238,.10); }
.personal .exp-tab { color:rgba(245,238,224,.76); }
.personal a.exp-tab:hover { color:#fff8ee; background:rgba(255,247,234,.10); }
.personal .exp-tab[aria-current=page] { color:#151e1b; background:#f5ede0; border-color:#f5ede0; font-weight:600; }
@media print { .experience-toolbar { display:none; } }
`;

// Screen-only tokens leave the existing readable, ink-on-white print layout intact.
const themedStyles = `
@media screen {
  .experience-themed,.experience-themed .on-cream {
    color-scheme:dark;
    --bg:#10151c; --surface:#171f29; --line:#354352;
    --fg:#e6edf3; --muted:#b4c1d0; --accent:#8cbcff;
    --panel:var(--surface); --dim:var(--line);
    --job:var(--accent); --contract:#e9b878; --project:#91cbb3;
    background:var(--bg); color:var(--fg);
  }
  .experience-themed[data-view=arcade],.experience-themed[data-view=arcade] .on-cream {
    --bg:#11121b; --surface:#1a1c28; --line:#363749;
    --fg:#f1edde; --muted:#b1afbf; --accent:#c5a2f6;
  }
  .experience-themed .on-cream {
    --bg:var(--surface); background:var(--surface);
  }
  .experience-themed .wrap { max-width:1240px; padding:0 36px; }
  .experience-themed .page-h1 { font-size:30px; line-height:1.25; margin:12px 0; }
  .experience-themed .page-lede { font-size:16px; line-height:1.65; }
  .experience-themed .subnav a:hover,.experience-themed .tlp-foot a:hover { color:var(--accent); }
  .experience-themed :is(a,button,summary):focus-visible { outline:2px solid var(--accent); outline-offset:5px; }
  .experience-themed .tlp-scroll { margin-top:22px; border:1px solid var(--line); border-radius:12px; background:var(--surface); }
  .experience-themed .tlp { height:320px; min-height:280px; }
  .experience-themed[data-view=arcade] .tlp { height:54vh; min-height:460px; }
  .experience-themed .tlp-bar.job,.experience-themed .lg.job i { background:var(--job); }
  .experience-themed .tlp-bar.contract,.experience-themed .lg.contract i { background:var(--contract); }
  .experience-themed .tlp-bar.project,.experience-themed .lg.project i { background:transparent; box-shadow:inset 0 0 0 1px var(--project); }
  .experience-themed .tlp-bar.project.is-umbrella { background:color-mix(in srgb,var(--project) 26%,transparent); box-shadow:inset 0 0 0 1px var(--project); }
  .experience-themed .tlp-umbrella-zone { border-color:color-mix(in srgb,var(--project) 34%,transparent); background:linear-gradient(180deg,color-mix(in srgb,var(--project) 14%,transparent) 0%,color-mix(in srgb,var(--project) 3%,transparent) 85%,transparent 100%); }
  .experience-themed .tlp-bar:hover { filter:brightness(1.2); box-shadow:0 0 0 3px var(--surface),0 0 0 5px var(--fg); }
  .experience-themed .tlp-dialog { border:1px solid var(--line); border-radius:12px; clip-path:none; box-shadow:0 20px 80px #0008; }
  .experience-themed .tlp-backdrop { background:#050811b8; backdrop-filter:blur(8px); }
  .experience-themed .tlp-role { padding-right:36px; }
  .experience-themed .tlp-close { min-width:44px; min-height:44px; }
  .experience-themed .stage { border:1px solid var(--line); border-radius:10px; clip-path:none; }
  .experience-themed .tabs { justify-content:flex-start; gap:8px; }
  .experience-themed :is(.tab,.pp,.ft-toggle) { border:1px solid var(--line); border-radius:7px; clip-path:none; min-height:40px; }
  .experience-themed .tab.on { background:var(--accent); border-color:var(--accent); color:var(--bg); }
  .experience-themed .caption { padding-bottom:48px; }
  .experience-themed[data-view=arcade] :is(.tlp-scroll,.tlp-dialog,.stage,.freelance-card) { border-radius:4px; border-top:3px solid var(--accent); }
  .experience-themed[data-view=arcade] :is(.tlp-bar-name,.page-h1,.jd-role,.tlp-role,.freelance-head h2,.freelance-card strong) { font-family:var(--mono); }
  .experience-themed[data-view=arcade] .page-h1 { font-size:28px; }
  .experience-themed[data-view=arcade] .tab.on { box-shadow:3px 3px 0 #080911; }
}
@media screen and (max-width:700px) {
  .experience-themed .wrap { padding:0 16px; }
  .experience-themed .tlp { height:320px; min-height:280px; }
  .experience-themed[data-view=arcade] .tlp { height:56vh; min-height:430px; }
  .experience-themed .page-h1 { font-size:26px; }
}
`;
