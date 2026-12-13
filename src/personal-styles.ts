// Homepage branding is scoped so the experience player keeps its own palette.
export const personalStyles = `
body.personal {
  --ink:#f5f6fa; --cream:#172132; --near:#172132; --orange:#4c60d9;
  --bg:#f5f6fa; --fg:#172132; --muted:#626c80; --dim:#a6afc0;
  --panel:#eef0f8; --line:#dde2ed; --accent:#4c60d9;
  --hm0:#e8ebf4; --hm1:#c9d1fa; --hm2:#9cacf1; --hm3:#7284e8; --hm4:#485dc6;
  color-scheme:light; background:#f5f6fa; color:var(--fg);
}
.personal .wrap { max-width:1160px; padding:0 36px; }
.personal .topnav { padding:28px 0; border-bottom:1px solid var(--line); }
.personal .topnav-brand { font-size:18px; letter-spacing:-.04em; }
.personal .topnav-links { gap:24px; }
.personal .topnav-links > a:not(.btn), .personal .email-pop > summary { font:500 12px var(--sans); text-transform:none; letter-spacing:0; }
.personal .chamfer { clip-path:none; border-radius:10px; }
.personal .btn { text-transform:none; letter-spacing:0; font:500 12px var(--sans); padding:12px 18px; }
.personal .btn.primary { background:#253044; color:white; }
.personal .btn.primary:hover { background:#4c60d9; }
.personal .btn.secondary { color:#35415a; background:#e9edf5; }
.personal .hero { position:relative; isolation:isolate; min-height:530px; display:flex; align-items:center; padding:75px 0 85px; }
.personal .hero-copy { width:60%; position:relative; z-index:1; }
.personal .hero-eyebrow { color:#64728a; font-size:10px; letter-spacing:.12em; }
.personal .hero h1 { font-size:clamp(46px,5.7vw,76px); max-width:680px; line-height:1.02; color:#172132; margin:24px 0; letter-spacing:-.055em; text-wrap:initial; }
.personal .hero h1 em { font-style:normal; color:#5469d7; }
.personal .hero .sub { color:#5c687d; font-size:17px; max-width:40ch; }
.hero-actions { display:flex; gap:22px; align-items:center; margin-top:28px; }
.hero-actions a { color:#344674; font-size:13px; font-weight:500; text-decoration:none; }
.hero-actions a:first-child { background:#253044; color:white; padding:13px 19px; border-radius:7px; }
.wave-field { position:absolute; z-index:0; pointer-events:none; width:68%; height:100%; right:-65px; top:0; overflow:hidden; mask-image:linear-gradient(90deg,transparent,#000 26%,#000 88%,transparent); background:radial-gradient(ellipse at 60% 55%,#dfe2ff88,transparent 67%); }
.wave-field canvas,.wave-fallback { width:100%; height:100%; position:absolute; inset:0; }
.wave-ready .wave-fallback { display:none; }
.personal .outcomes { gap:0; margin:0 0 64px; border-top:1px solid var(--line); border-bottom:1px solid var(--line); }
.personal .outcome { background:transparent; padding:24px 22px; border-radius:0; min-height:105px; }
.personal .outcome + .outcome { border-left:1px solid var(--line); }
.personal .outcome-idx { display:none; }
.personal .outcome b { font-size:27px; }
.personal .outcome .lab { font-size:9px; letter-spacing:.05em; }
.personal .sec-label { margin-bottom:22px; letter-spacing:.12em; }
.personal .sec-label svg,.personal .grip,.personal .card-idx,.personal .bracket,.personal .dotgrid { display:none; }
.personal .leader { height:1px; background:var(--line); }
.personal .grid { gap:20px; }
.personal .on-cream,.personal .on-orange { --bg:#f2eadc; --panel:#e9e1d5; --line:#e1e6ef; --fg:#172132; --muted:#606d81; --dim:#b1b9c9; --accent:#4c60d9; background:var(--bg); color:var(--fg); }
.personal .card { gap:0; border:1px solid #e0e5ef; border-radius:12px; overflow:hidden; background:#f2eadc; }
.personal .block { border-radius:0; }
.personal .block.main { padding:27px; }
.personal .block.foot { border-top:1px solid #edf0f6; height:auto; min-height:46px; padding:14px 27px; }
.personal .foot-l { white-space:normal; overflow:visible; line-height:1.7; }
.personal .card-head { margin-bottom:23px; }
.personal .card-head h3 { font-size:21px; }
.personal .card-shell.has-node::after { display:none; }
.personal .card-shell:active .card,.personal .card-shell:hover .card { transform:none; }
.personal #bakiano .block.main { background:radial-gradient(ellipse at 100% 0,#e4e8ff,transparent 60%),#fff; }
.personal #bakiano .card-head h3 { font-size:28px; }
.personal .v-headline { font-size:34px; max-width:none; }
.personal .v-blurb { max-width:75ch; font-size:14px; }
.personal .vset { border:1px solid #e0e5f1; background:#f6f8fd; }
.personal .vset-flag.live { background:#e0e7fd; color:#3e55b9; }
.personal .v-stats { gap:45px; margin-top:26px; }
.personal .vprods { gap:24px; }
.personal .media { border-radius:6px; }
.personal #jev .block.main { background:linear-gradient(115deg,#edf0ff,#fafaff 70%); padding:32px; }
.project-eyebrow { font:500 10px var(--mono); letter-spacing:.1em; text-transform:uppercase; color:#5364aa; }
.project-copy { font-size:18px; color:#54617b; max-width:55ch; margin:10px 0 0; }
.personal footer.site { color:#647086; font-size:9px; }
.personal footer.site a { color:#344674; }
.personal a:focus-visible,.personal button:focus-visible,.personal summary:focus-visible { outline:2px solid #526bda; outline-offset:4px; }
@media(max-width:760px) {
 .personal .wrap { padding:0 22px; }
 .personal .topnav { gap:18px; }
 .personal .topnav-links { gap:16px; }
 .personal .hero { min-height:640px; align-items:flex-start; padding:48px 0 250px; }
 .personal .hero-copy { width:100%; }
 .personal .hero h1 { font-size:clamp(43px,8.5vw,62px); max-width:600px; }
 .wave-field { top:auto; bottom:-12px; right:-22px; width:calc(100% + 44px); height:290px; mask-image:linear-gradient(180deg,transparent,#000 20%,#000 90%,transparent); }
 .personal .outcomes { margin-bottom:40px; }
 .personal .outcome { padding:19px 12px; }
 .personal .block.main { padding:22px; }
 .personal .v-headline { font-size:28px; }
}
@media(max-width:640px) {
 .personal .outcome:nth-child(3) { border-left:0; }
 .personal .outcome:nth-child(n+3) { border-top:1px solid var(--line); }
 .personal .sec-label > span:last-child:not(.leader) { display:none; }
 .personal .topnav-links { gap:12px; width:100%; justify-content:space-between; }
 .personal .btn { padding:10px 12px; }
}

/* Human: a quiet foreground over a saturated moving landscape. */
body.personal { background:#192822; color:#201c32; --fg:#201c32; }
.personal .wrap { position:relative; z-index:1; max-width:1100px; min-height:100svh; display:flex; flex-direction:column; }
.color-world { position:fixed; inset:0; overflow:hidden; pointer-events:none; z-index:0; background:linear-gradient(145deg,#142b24 0%,#263027 42%,#37291f 100%); }
.color-motion { position:absolute; inset:0; }
.color-motion.is-rippling { filter:url(#cursor-waves); }
.color-band {
 position:absolute; width:140%; height:140%; left:-20%; top:-20%;
 filter:blur(38px); animation:field-turn 46s ease-in-out infinite alternate;
}
.color-band i { display:block; position:absolute; inset:0; border-radius:0; will-change:transform; }
.color-band i:nth-child(1) {
 background:radial-gradient(ellipse at 28% 65%,#e98142 0%,#c76632 15%,#a6432380 30%,transparent 52%);
 animation:ember-roam 23s ease-in-out infinite alternate;
}
.color-band i:nth-child(2) {
 background:radial-gradient(ellipse at 73% 46%,#168c93 0%,#398c80 17%,#276b6170 31%,transparent 53%);
 animation:teal-roam 29s ease-in-out -8s infinite alternate;
}
.color-band i:nth-child(3) {
 background:radial-gradient(ellipse at 52% 62%,#d8b68dd9 0%,#b4bca099 15%,#b4bca030 29%,transparent 45%);
 animation:cream-roam 31s ease-in-out -4s infinite alternate;
}
@keyframes field-turn {
 0% { transform:rotate(-8deg) scale(1.04); }
 50% { transform:rotate(12deg) scale(1.12); }
 100% { transform:rotate(-18deg) scale(1.04); }
}
@keyframes ember-roam {
 0% { transform:translate(0,8%) scale(1.05); }
 35% { transform:translate(20%,-26%) scale(1.13,.95); }
 70% { transform:translate(35%,-8%) scale(.98,1.15); }
 100% { transform:translate(5%,-32%) scale(1.08); }
}
@keyframes teal-roam {
 0% { transform:translate(0,18%) scale(1.1); }
 35% { transform:translate(-22%,-12%) scale(1.08,1.2); }
 70% { transform:translate(-35%,15%) scale(1.2,.95); }
 100% { transform:translate(-8%,-24%) scale(1.05); }
}
@keyframes cream-roam {
 0% { transform:translate(8%,10%) scale(.95); }
 40% { transform:translate(-12%,-30%) scale(1.08); }
 75% { transform:translate(18%,-16%) scale(.9,1.2); }
 100% { transform:translate(-16%,12%) scale(1.1); }
}
@media(prefers-reduced-motion:reduce) { .color-band,.color-band i:nth-child(n) { animation:none; } }
.color-world[data-effects=light] .color-motion { filter:none; }
.color-world[data-effects=light] .color-band,.color-world[data-effects=light] .color-band i { animation:none; filter:none; will-change:auto; }
.performance-hint { position:fixed; z-index:40; right:16px; bottom:16px; width:min(340px,calc(100vw - 32px)); padding:18px; border:1px solid rgba(255,246,232,.2); border-radius:16px; background:rgba(15,22,20,.9); -webkit-backdrop-filter:blur(16px); backdrop-filter:blur(16px); color:#f1ecdf; box-shadow:0 16px 42px rgba(6,12,10,.42); font:14px/1.5 var(--sans); }
.performance-hint p { margin:0 0 10px; }
.performance-hint p:first-child { font-weight:600; }
.performance-hint-actions { display:flex; flex-wrap:wrap; gap:8px; margin:14px 0; }
.performance-hint button { padding:10px 14px; min-height:42px; border:1px solid rgba(255,246,232,.2); border-radius:999px; background:rgba(255,248,236,.08); color:#f1ecdf; font:500 13px/1.3 var(--sans); cursor:pointer; transition:background-color .2s,border-color .2s,color .2s; }
.performance-hint button:hover { background:rgba(255,248,236,.16); border-color:rgba(255,246,232,.38); }
.performance-hint [data-use-light] { background:#f5ede0; color:#151e1b; border-color:#f5ede0; font-weight:600; }
.performance-hint [data-use-light]:hover { background:#fff8ee; border-color:#fff8ee; }
.performance-hint summary { cursor:pointer; text-decoration:underline; text-underline-offset:3px; font-size:12px; }
.performance-hint details p { margin:10px 0 0; font-size:12px; }
.effects-restore { position:fixed; z-index:39; right:16px; bottom:16px; min-height:36px; padding:7px 14px; border:1px solid rgba(255,246,232,.18); border-radius:999px; background:rgba(13,20,18,.48); -webkit-backdrop-filter:blur(12px); backdrop-filter:blur(12px); color:rgba(245,238,224,.82); font:500 12px/1.2 var(--sans); cursor:pointer; box-shadow:0 6px 20px rgba(6,12,10,.22); transition:background-color .2s,border-color .2s,color .2s; }
.effects-restore:hover,.effects-restore:focus-visible { background:rgba(13,20,18,.74); border-color:rgba(255,246,232,.36); color:#fff8ee; }
.performance-hint[hidden],.effects-restore[hidden] { display:none; }
@media print { .performance-hint,.effects-restore { display:none; } }
.human-hero { padding:clamp(68px,12vh,128px) 0 42px; text-align:center; }
.human-hero h1 { font-size:clamp(42px,5.2vw,60px); line-height:1.06; font-weight:600; letter-spacing:-.036em; margin:0 0 12px; }
.human-role { margin:0; font-size:clamp(19px,2.2vw,24px); line-height:1.35; font-weight:450; letter-spacing:-.015em; }
.human-location { margin:9px 0 0; font:500 12px/1.5 var(--mono); letter-spacing:.1em; text-transform:uppercase; }
.explore { display:grid; grid-template-columns:repeat(3,max-content); justify-content:center; gap:12px; padding-bottom:96px; }
.reveal { display:contents; }
.reveal::details-content { display:contents; }
.reveal:not([open]) .reveal-body { display:none; }
.color-world::after { content:""; position:absolute; inset:0; background:#10251c26; }
.reveal > summary,.explore-link { grid-row:1; list-style:none; display:flex; gap:27px; justify-content:space-between; align-items:center; padding:15px 22px; background:#f2eadc; color:#282138; border:1px solid #d9c8d3; border-radius:999px; text-decoration:none; cursor:pointer; font:500 14px var(--sans); box-shadow:0 3px 10px #41124208; transition:background .2s,transform .2s; }
.reveal > summary::-webkit-details-marker { display:none; }
.reveal-body { grid-column:1/-1; grid-row:2; width:min(100%,1000px); padding:34px; background:#f2eadc; border:1px solid #e5d9e4; border-radius:22px; margin-top:24px; box-shadow:0 18px 60px #47275619; }
.reveal-body h2 { font-size:32px; line-height:1.1; margin:0 0 20px; }
.about-copy { font-size:20px; max-width:52ch; line-height:1.5; }
.personal .reveal-body .outcomes { margin:26px 0; }
.text-link { color:#5d35a5; }
.contact-links { display:flex; flex-wrap:wrap; align-items:center; gap:24px; }
.contact-links > a { color:#482677; }
.personal .contact-links .btn.primary,.personal .contact-links .btn.secondary { background:#cbd9b7; color:#25382c; font-weight:650; justify-content:center; }
.personal .contact-links .btn:hover { background:#efbe95; color:#34271f; }
.personal .email-copy { background:#251d32; color:#f2eadc; font-weight:700; }
.personal .email-copy:hover,.personal .email-copy:focus-visible { background:#482d63; color:#fff7ed; }
.personal .contact-links .email-box { right:auto; left:0; background:#f2eadc; border:1px solid #ddd; }
.personal footer.site { margin-top:auto; padding:32px 0; justify-content:space-between; color:#251d32; font:500 11px var(--sans); text-transform:none; letter-spacing:0; }
.personal footer.site a { color:#251d32; }
.personal .projects-body { width:100%; }
.personal #bakiano .block.main { background:linear-gradient(125deg,#fff0d8,#ffe2d6); }
.personal #jev .block.main { background:linear-gradient(125deg,#f0ddff,#e2eaff); }
.personal .card { border-color:#e1cfdb; }
.personal .reveal-body .block.foot { background:#fff; }
.personal .reveal-body .vset { background:#f2eadcb8; }
@media(min-width:761px) { .explore:has(.reveal[open]) { grid-template-columns:repeat(4,1fr); } }
@media(max-width:760px) {
 .human-hero { padding:52px 0 30px; }
 .human-hero h1 { font-size:clamp(34px,9.5vw,44px); }
 .human-role { font-size:19px; }
 .human-location { font-size:11px; }
 .explore { grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
 .reveal > summary,.explore-link { grid-row:auto; padding:13px 16px; font-size:13.5px; }
 .reveal-body { grid-row:3; padding:22px 16px; min-width:0; }
 .reveal-body h2 { font-size:26px; }
 .color-band { top:-20%; width:180%; left:-40%; height:140%; filter:blur(28px); }
 .personal .reveal-body .outcomes { grid-template-columns:1fr 1fr; }
 .personal .reveal-body .vsets { grid-template-columns:1fr 1fr; }
 .personal .reveal-body .vprods { grid-template-columns:1fr; }
}
/* Centered action dock with full-width drawers opening directly below. */
@media(min-width:761px) {
 .explore,.explore:has(.reveal[open]) { grid-template-columns:minmax(0,1fr) repeat(3,max-content) minmax(0,1fr); gap:12px; }
 #about > summary { grid-column:2; }
 #projects > summary { grid-column:3; }
 .explore-link { grid-column:4; }
 .reveal-body { grid-column:1/-1; grid-row:2; width:min(100%,960px); justify-self:center; }
}
.ambient-calendar { grid-column:1/-1; grid-row:2; display:block; width:min(100%,720px); justify-self:center; margin:40px 0 0; padding:16px 20px; border-radius:16px; text-decoration:none; color:#241c35; opacity:1; transition:background-color .25s,border-color .25s,color .25s,box-shadow .25s;
 --hm0:#f2eadc40; --hm1:#f6d7ec; --hm2:#d1a0e9; --hm3:#8f50b8; --hm4:#472468;
}
.calendar-caption { display:flex; justify-content:space-between; gap:12px; margin-bottom:10px; font:500 10px/1.5 var(--mono); }
.ambient-calendar .hm-d { border-radius:2px; }
.ambient-calendar:hover,.ambient-calendar:focus-visible { opacity:1; background:#f2eadcf0; box-shadow:0 8px 35px #52225212; --hm0:#e8dce8; }
.calendar-unavailable { font-size:12px; opacity:.82; }
@media(max-width:760px) {
 #about > summary { grid-column:1; grid-row:1; }
 #projects > summary { grid-column:2; grid-row:1; }
 .explore-link { grid-column:1/-1; grid-row:2; justify-self:center; min-width:calc(50% - 5px); }
 .ambient-calendar { grid-row:3; margin-top:24px; padding:14px 16px; }
 .reveal-body { grid-row:3; }
 .calendar-caption { font-size:9.5px; flex-wrap:wrap; gap:4px 10px; }
 .ambient-calendar .hm-col:nth-child(n) { display:flex; }
 .ambient-calendar .hm,.ambient-calendar .hm-col { gap:2px; }
}
@media(hover:none) { .ambient-calendar { opacity:.92; } }
/* Shared secondary pages: color around the content, opaque reading surfaces. */
.personal.experience-page .wrap { max-width:1240px; min-width:0; padding-bottom:84px; }
.personal.experience-page .subnav { margin:8px 0 24px; gap:10px; flex-wrap:wrap; }
.personal.experience-page .subnav a,.personal.experience-page .tlp-foot a {
 display:inline-flex; align-items:center; justify-content:center; gap:8px; min-width:110px; text-align:center;
 color:#fff7ea; background:rgba(13,20,18,.36); -webkit-backdrop-filter:blur(12px); backdrop-filter:blur(12px);
 border:1px solid rgba(255,246,232,.2); padding:10px 18px; border-radius:999px;
 font:550 13px/1 var(--sans); text-transform:none; letter-spacing:-.01em;
 transition:background-color .22s ease,border-color .22s ease,color .22s ease,transform .22s ease;
}
.personal.experience-page .subnav a:is(:hover,:focus-visible),.personal.experience-page .tlp-foot a:is(:hover,:focus-visible) {
 color:#fffaf2; background:rgba(255,247,234,.16); border-color:rgba(255,239,214,.48); transform:translateY(-1px);
}
@media(prefers-reduced-motion:reduce) {
 .personal.experience-page .subnav a,.personal.experience-page .tlp-foot a { transition:none; }
 .personal.experience-page .subnav a:is(:hover,:focus-visible),.personal.experience-page .tlp-foot a:is(:hover,:focus-visible) { transform:none; }
}
.personal.experience-page .page-h1 { font-size:clamp(34px,4.4vw,54px); letter-spacing:-.04em; }
.personal.experience-page .page-lede { color:rgba(246,238,224,.82); }
.personal.experience-page .tlp-scroll { background:#f2eadcf5; border:1px solid #ead6df; border-radius:20px; margin-top:20px; box-shadow:0 16px 60px #3b193514; }
.personal.experience-page .tlp { height:auto; min-height:300px; --dim:#99889e; --muted:#68566f; }
.personal.experience-page .tlp-bar { border-radius:6px; }
.personal.experience-page .tlp-bar.job,.personal.experience-page .lg.job i { background:#58bfb2; }
.personal.experience-page .tlp-bar.contract,.personal.experience-page .lg.contract i { background:#eb874b; }
.personal.experience-page .tlp-bar.project,.personal.experience-page .lg.project i { background:#e6c675; box-shadow:inset 0 0 0 1px rgba(255,248,236,.3); }
.personal.experience-page .tlp-bar:hover { filter:brightness(1.14); }
.personal.experience-page .tlp-legend { background:#f2eadc; padding:14px 18px; border-radius:14px; border:1px solid #ead6df; }
.personal.experience-page .tlp-foot { gap:12px; flex-wrap:wrap; margin-top:20px; }
.personal.experience-page .tlp-foot span { color:#201c32; background:#f2eadc; padding:9px 12px; border-radius:8px; }
.personal.experience-page .tlp-dialog { background:#f2eadc; border:1px solid #ead6df; border-radius:22px; box-shadow:0 25px 90px #20122a55; }
.personal.experience-page .tlp-backdrop { background:#23132d80; backdrop-filter:blur(10px); }
.personal.experience-page .media { background:#f3eaf8; }
.personal.experience-page .pp,.personal.experience-page .tab { background:#f2eadc; color:#111; font-weight:700; border-radius:999px; }
.personal.experience-page .tab.on { background:#e5d8c4; box-shadow:inset 0 0 0 2px #9a8871; }
.personal.experience-page .resume { width:100%; background:#f2eadcf5; padding:0 30px 24px; border-radius:0 0 22px 22px; }
.personal.experience-page .log-item { background:#f2eadcf5; border:1px solid #ead6df; border-radius:16px; padding:24px; }
.personal.experience-page .wrap.narrow { max-width:850px; }
@media(max-width:700px) { .personal.experience-page .resume { padding:0 14px 18px; } .personal.experience-page .tlp { min-height:280px; } }
@media(hover:hover) and (pointer:fine) {
 body.personal,body.personal * { cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 18 18'%3E%3Ccircle cx='9' cy='9' r='7' fill='%23e24938'/%3E%3C/svg%3E") 9 9,auto; }
}
@media print { .color-world { display:none; } .personal.experience-page { background:white; } .personal.experience-page .resume { background:white; padding:0; } }
@media(prefers-reduced-motion:reduce) { .color-band { animation:none; } .reveal > summary,.explore-link,.ambient-calendar,.effects-restore { transition:none; } .reveal > summary:hover,.explore-link:hover,.reveal > summary:focus-visible,.explore-link:focus-visible { transform:none; } }
/* Light lettering over the deep forest and ember gradient. */
.human-hero h1 { color:#fff8ee; text-shadow:0 2px 24px rgba(10,20,16,.28); }
.human-role { color:rgba(255,247,236,.92); text-shadow:0 1px 12px rgba(10,20,16,.24); }
.human-location { color:rgba(246,238,224,.74); text-shadow:0 1px 8px rgba(10,20,16,.22); }
.personal footer.site,.personal footer.site a { color:#f2eadc; text-shadow:0 1px 5px #192822; }
.personal.experience-page .page-h1 { color:#fff8ee; text-shadow:0 2px 18px rgba(10,20,16,.22); }
.personal.experience-page .page-lede { color:rgba(246,238,224,.82); }
.project-list { display:flex; flex-direction:column; gap:10px; }
.project-dropdown { border:1px solid rgba(255,246,232,.14); border-radius:14px; overflow:hidden; }
.project-dropdown > summary { display:flex; align-items:center; justify-content:space-between; gap:18px; padding:18px 20px; background:rgba(255,248,236,.045); color:#f5efe3; font-size:17px; font-weight:600; list-style:none; cursor:pointer; transition:background-color .18s ease; }
.project-dropdown > summary::-webkit-details-marker { display:none; }
.project-dropdown > summary::after { content:"+"; font:400 22px/1 var(--mono); opacity:.68; flex:none; }
.project-dropdown[open] > summary::after { content:"−"; }
.project-dropdown > summary:hover { background:rgba(235,176,124,.14); }
.project-details { padding:12px; }
.project-dropdown:not([open]) .project-details { display:none; }
.project-details .card-head { display:none; }
/* Smoked obsidian glass surfaces let the ember-and-teal gradient lead. */
@media screen {
 body.personal,.personal .on-cream,.personal .on-orange {
  color-scheme:dark; --bg:#141d1a; --panel:rgba(255,248,236,.055); --fg:#f1ecdf; --muted:#c2c6be; --dim:#8c968d; --line:rgba(255,246,232,.14); --accent:#ebb07c; --cream:#f1ecdf; --near:#141d1a; color:var(--fg);
 }
 body.personal .view-switcher-label { color:rgba(246,238,224,.68); }
 body.personal .view-choices { background:rgba(13,20,18,.36); -webkit-backdrop-filter:blur(14px) saturate(120%); backdrop-filter:blur(14px) saturate(120%); border-color:rgba(255,246,232,.18); box-shadow:inset 0 1px 0 rgba(255,249,238,.10); }
 body.personal .view-choice { color:rgba(245,238,224,.74); }
 body.personal .view-choice:hover { color:#fff8ee; background:rgba(255,247,234,.10); }
 body.personal .view-choice[data-view=original][aria-current=page] { color:#fff8ee; border-color:rgba(255,245,230,.30); background:rgba(255,247,234,.15); box-shadow:0 2px 8px rgba(6,12,10,.22); }
 .personal .reveal-body,.personal .card,.personal .contact-links .email-box,
 .personal.experience-page .tlp-scroll,.personal.experience-page .tlp-dialog,
 .personal.experience-page .resume,.personal.experience-page .tlp-legend,
 .personal.experience-page .log-item {
  background:rgba(15,22,20,.82); -webkit-backdrop-filter:blur(20px) saturate(120%); backdrop-filter:blur(20px) saturate(120%);
  color:#f1ecdf; border-color:rgba(255,246,232,.14);
  box-shadow:inset 0 1px 0 rgba(255,248,236,.08),0 24px 64px rgba(6,12,10,.38);
 }
 .personal .card { background:rgba(15,22,20,.56); box-shadow:none; }
 .personal #bakiano .block.main { background:linear-gradient(125deg,rgba(235,176,124,.12),rgba(15,22,20,.45)); }
 .personal #jev .block.main { background:linear-gradient(125deg,rgba(72,168,162,.12),rgba(15,22,20,.45)); }
 .personal .reveal-body .block.foot,.personal .reveal-body .vset,
 .personal .outcome,.personal.experience-page .media { background:rgba(255,248,236,.045); border-color:rgba(255,246,232,.12); }
 .personal .project-copy,.personal .project-eyebrow { color:#c2c6be; }
 .personal .vset-flag.live { background:rgba(164,218,176,.16); color:#c9ebd0; }
 .personal .text-link,.personal .contact-links > a,.personal .email-box a { color:#ebb07c; }
 .personal .project-dropdown { border-color:rgba(255,246,232,.14); background:rgba(255,248,236,.02); }
 .personal .project-dropdown > summary { background:rgba(255,248,236,.045); color:#f5efe3; }
 .personal .project-dropdown > summary:hover { background:rgba(235,176,124,.14); }
 .personal .project-dropdown[open] > summary { background:rgba(255,248,236,.08); border-bottom:1px solid rgba(255,246,232,.10); }
 .personal .reveal > summary,.personal .explore-link {
  display:inline-flex; align-items:center; justify-content:center; gap:9px; min-width:142px; min-height:48px; padding:12px 22px;
  border-radius:999px;
  background:rgba(13,20,18,.34); background-image:none;
  -webkit-backdrop-filter:blur(14px) saturate(125%); backdrop-filter:blur(14px) saturate(125%);
  border:1px solid rgba(255,246,232,.22); color:#fff7ea;
  font:550 14px/1 var(--sans); letter-spacing:-.01em;
  box-shadow:inset 0 1px 0 rgba(255,249,238,.14),0 8px 24px rgba(8,14,12,.16);
  transition:background-color .22s ease,border-color .22s ease,color .22s ease,box-shadow .25s ease,transform .22s cubic-bezier(.22,1,.36,1);
 }
 .personal .reveal > summary::after { content:"+"; font:400 15px/1 var(--mono); opacity:.62; transition:opacity .2s ease; }
 .personal .reveal[open] > summary::after { content:"−"; opacity:.75; }
 .personal .explore-link::after { content:"↗"; font:400 13px/1 var(--mono); opacity:.62; transition:transform .22s ease,opacity .2s ease; }
 .personal .explore-link:is(:hover,:focus-visible)::after { opacity:.95; transform:translate(2px,-2px); }
 .personal .reveal > summary:is(:hover,:focus-visible),.personal .explore-link:is(:hover,:focus-visible) {
  background:rgba(255,247,234,.16); border-color:rgba(255,239,214,.50); color:#fffaf2;
  box-shadow:inset 0 1px 0 rgba(255,250,242,.28),0 12px 30px rgba(8,14,12,.22); transform:translateY(-2px);
 }
 .personal .reveal[open] > summary {
  background:#f5ede0; border-color:#f5ede0; color:#151e1b;
  box-shadow:0 12px 32px rgba(8,14,12,.26); transform:none;
 }
 .personal .reveal[open] > summary:is(:hover,:focus-visible) {
  background:#fff9ef; border-color:#fff9ef; color:#151e1b;
 }
 @media(max-width:760px) { .personal .reveal > summary,.personal .explore-link { min-width:0; padding:12px 14px; font-size:13.5px; } .personal .explore-link { min-width:calc(50% - 5px); } }
 .personal .contact-links .btn.primary,.personal .contact-links .btn.secondary,
 .personal.experience-page .pp,.personal.experience-page .tab { background:rgba(255,248,236,.08); color:#f5efe3; border:1px solid rgba(255,246,232,.18); }
 .personal .contact-links .btn:hover,.personal.experience-page .tab.on { background:#f5ede0; color:#151e1b; border-color:#f5ede0; box-shadow:none; }
 .personal .email-copy { background:#f5ede0; color:#151e1b; font-weight:650; }
 .personal .email-copy:hover,.personal .email-copy:focus-visible { background:#ebb07c; color:#151e1b; }
 .personal.experience-page .tlp { --dim:rgba(255,246,232,.28); --muted:#c2c6be; }
 .personal.experience-page .tlp-foot span { color:rgba(245,238,224,.78); background:rgba(13,20,18,.38); -webkit-backdrop-filter:blur(10px); backdrop-filter:blur(10px); border:1px solid rgba(255,246,232,.14); border-radius:999px; padding:8px 14px; }
 .personal.experience-page .freelance-head h2 { color:#fff8ee; text-shadow:0 1px 12px rgba(10,20,16,.24); }
 .personal.experience-page .freelance-head p { color:rgba(246,238,224,.8); }
 .personal.experience-page .freelance-card { background:rgba(15,22,20,.78); -webkit-backdrop-filter:blur(18px) saturate(120%); backdrop-filter:blur(18px) saturate(120%); border-color:rgba(255,246,232,.15); box-shadow:inset 0 1px 0 rgba(255,248,236,.08),0 14px 36px rgba(6,12,10,.28); }
 .personal.experience-page .freelance-card:is(:hover,:focus-visible) { background:rgba(18,27,24,.90); border-color:rgba(235,176,124,.55); }
 .personal .ambient-calendar {
  color:rgba(245,238,224,.84); background:rgba(13,20,18,.32); -webkit-backdrop-filter:blur(12px); backdrop-filter:blur(12px);
  border:1px solid rgba(255,246,232,.14);
  --hm0:rgba(255,246,232,.08); --hm1:#2b6f6c; --hm2:#4c9a8d; --hm3:#c8a87e; --hm4:#e99a5d;
 }
 .personal .ambient-calendar:hover,.personal .ambient-calendar:focus-visible {
  color:#fff8ee; background:rgba(13,20,18,.58); border-color:rgba(255,246,232,.28);
  box-shadow:0 14px 36px rgba(6,12,10,.24); --hm0:rgba(255,246,232,.11);
 }
 .personal :is(a,button,summary):focus-visible { outline-color:#ebb07c; }
}

/* Every selected section opens next to its controls, ahead of activity. */
.explore .reveal-body { grid-row:2; }
.personal #about .reveal-body { padding:28px 34px; }
.personal #about .reveal-body h2 { margin-bottom:12px; }
.personal #about .reveal-body .outcomes { margin:18px 0; }
.personal #about .outcome { min-height:80px; padding:16px 18px; }
.personal .text-link { text-decoration:none; font-weight:500; }
.personal .text-link:hover { text-decoration:underline; text-underline-offset:4px; }
.about-contact { margin-top:20px; padding-top:18px; border-top:1px solid rgba(255,246,232,.12); }
.about-contact h3 { font-size:17px; font-weight:600; margin:0 0 12px; color:#fff8ee; }
.explore:has(.reveal[open]) > .ambient-calendar { grid-row:3; }
@media(max-width:760px) {
 .explore .reveal-body { grid-row:3; }
 .explore:has(.reveal[open]) > .ambient-calendar { grid-row:4; }
}
.project-summary { display:grid; gap:6px; min-width:0; }
.project-summary strong { font-size:17px; font-weight:600; }
.personal .project-summary > span { font-size:14px; line-height:1.5; font-weight:400; color:rgba(241,236,223,.88); }
.personal .project-summary small { font:500 11px/1.4 var(--mono); color:#c2c6be; letter-spacing:.02em; }
.personal .contact-links { position:relative; display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:12px; max-width:640px; margin:0; align-items:start; }
.personal .contact-links .contact-button {
 display:flex; align-items:center; justify-content:center; gap:10px; min-height:56px; padding:14px 18px;
 border:1px solid rgba(255,246,232,.16); border-radius:14px; background:rgba(255,248,236,.055); color:#f5efe3;
 font:550 14px var(--sans); letter-spacing:0; text-transform:none; text-decoration:none;
 transition:background-color .2s,border-color .2s,color .2s,transform .2s;
}
.personal .contact-links .contact-button svg { width:20px; height:20px; flex:none; }
.personal .contact-links .contact-button:hover,.personal .contact-links .email-pop[open] > summary { background:rgba(235,176,124,.18); color:#fff8ee; border-color:rgba(235,176,124,.52); }
.personal .contact-links .contact-button:hover { transform:translateY(-2px); }
.personal .contact-links .email-pop { position:static; }
.personal .contact-links .email-box { top:calc(100% + 14px); left:50%; right:auto; transform:translateX(-50%); width:max-content; max-width:100%; justify-content:center; border-color:rgba(255,246,232,.18); border-radius:12px; }
.personal .contact-links:has(.email-pop[open]) { margin-bottom:76px; }
.personal .email-box { flex-wrap:wrap; }
.email-status { flex-basis:100%; font:400 12px/1.5 var(--sans); text-align:center; max-width:38ch; }
.email-status:empty { display:none; }
@media(max-width:560px) { .personal .contact-links { grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; } .personal .contact-links .contact-button { padding:14px 10px; } .personal .contact-links:has(.email-pop[open]) { margin-bottom:105px; } }
@media(prefers-reduced-motion:reduce) { .personal .contact-links .contact-button { transition:none; } .personal .contact-links .contact-button:hover { transform:none; } }

.technical-details { margin-top:28px; border:1px solid rgba(255,246,232,.14); border-radius:14px; background:rgba(15,22,20,.52); overflow:hidden; }
.technical-details > summary { display:flex; justify-content:space-between; align-items:center; gap:16px; padding:18px 20px; color:#f1ecdf; font-size:15px; font-weight:600; list-style:none; cursor:pointer; }
.technical-details > summary::-webkit-details-marker { display:none; }
.technical-details > summary:hover { background:rgba(255,248,236,.06); }
.technical-toggle { font-size:22px; font-weight:400; transition:transform .2s; }
.technical-details[open] .technical-toggle { transform:rotate(45deg); }
.technical-body { padding:0 20px 24px; }
.technical-intro { color:#c2c6be; margin:0 0 18px; font-size:14px; }

.pipeline-stages { list-style:none; margin:0; padding:0; }
.pipeline-stages > li { position:relative; display:grid; grid-template-columns:34px minmax(0,1fr); gap:14px; padding-bottom:14px; }
.pipeline-stages > li:not(:last-child)::before { content:""; position:absolute; left:16px; top:34px; bottom:0; width:1px; background:linear-gradient(rgba(235,176,124,.55),rgba(255,246,232,.14)); }
.pipeline-number { position:relative; z-index:1; display:grid; place-items:center; width:34px; height:34px; margin-top:12px; border:1px solid rgba(235,176,124,.4); border-radius:50%; background:rgba(20,29,26,.9); color:#ebb07c; font:12px var(--mono); }
.pipeline-stage { border:1px solid rgba(255,246,232,.12); border-radius:12px; background:rgba(255,248,236,.04); }
.pipeline-stage > summary { display:flex; align-items:center; justify-content:space-between; gap:14px; padding:16px 18px; cursor:pointer; list-style:none; }
.pipeline-stage > summary::-webkit-details-marker { display:none; }
.pipeline-stage > summary:hover { background:rgba(255,248,236,.06); border-radius:12px; }
.pipeline-stage strong { display:block; font-size:15px; color:#f1ecdf; }
.pipeline-tools { display:block; font-size:12px; color:#c2c6be; line-height:1.5; margin-top:5px; }
.pipeline-toggle { color:#ebb07c; font-size:20px; transition:transform .2s; }
.pipeline-stage[open] .pipeline-toggle { transform:rotate(45deg); }
.pipeline-stage > p { margin:0; padding:0 18px 18px; color:#c2c6be; font-size:14px; line-height:1.7; max-width:78ch; }
@media(max-width:640px) { .technical-body { padding:0 12px 18px; } .pipeline-stages > li { gap:9px; } .pipeline-stage > summary { padding:14px 12px; } .pipeline-stage > p { padding:0 12px 16px; } }
@media(prefers-reduced-motion:reduce) { .pipeline-toggle { transition:none; } }
@media(prefers-reduced-motion:reduce) { .technical-toggle { transition:none; } }

`;
