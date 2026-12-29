---
layout: splash
title: "About"
permalink: /about/
excerpt: "Raju Talukder is a cybersecurity engineer working in application security and incident response. Read his investigations and research."
author_profile: false
toc: false
share: false
comments: false
related: false
---

<!-- The site masthead and footer come from the Minimal Mistakes splash layout. -->
<style>
/* Scoped to About. The rest of the site keeps its Minimal Mistakes skin. */
#rt-bio {
  --bg:#101927; --surface:#162232; --line:#2b3a4c;
  --ink:#f5f8fc; --text:#cad4e1; --muted:#a7b8cc; --accent:#68e8d4;
  --gutter:clamp(28px,5vw,72px);
  width:100%; max-width:1176px; margin:24px auto;
  padding:0 var(--gutter) clamp(30px,4vw,56px);
  font:400 17px/1.58 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;
  text-align:left; color:var(--text); background:var(--bg);
  color-scheme:dark; border:1px solid #314154; border-radius:24px;
  overflow-wrap:break-word; text-size-adjust:100%;
}
#rt-bio,#rt-bio * { box-sizing:border-box }
#rt-bio :is(h1,h2,h3,p,ol,ul,li,img,section) {
  margin:0; padding:0; font:inherit; color:inherit; text-align:left; border:0;
}
#rt-bio :is(h1,h2,h3) { color:var(--ink); font-weight:700; line-height:1.22; letter-spacing:-.025em }
#rt-bio h1 { font-size:clamp(46px,5.7vw,74px); letter-spacing:-.055em; line-height:1.09 }
#rt-bio h2 { font-size:clamp(26px,2.65vw,33px); letter-spacing:-.036em }
#rt-bio h3 { font-size:clamp(20px,1.9vw,23px) }
#rt-bio a,#rt-bio a:visited { color:var(--ink); text-decoration:none; transition:color .18s ease,background-color .18s ease,border-color .18s ease }
#rt-bio a:hover { color:var(--accent) }
#rt-bio a:focus-visible { outline:3px solid var(--accent); outline-offset:5px; border-radius:5px }
#rt-bio a::before,#rt-bio a::after { content:none }
#rt-bio ul,#rt-bio ol { list-style:none }
#rt-bio svg { display:block; margin:0; flex:none; vertical-align:middle }
#rt-bio .rt-sr { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap }
#rt-bio .rt-i { color:inherit; fill:none; flex-shrink:0 }
#rt-bio .rt-hero {
  position:relative; isolation:isolate; display:grid; align-items:center;
  grid-template-columns:minmax(0,1fr) minmax(210px,30%); column-gap:clamp(32px,5vw,76px);
  margin:0 calc(-1 * var(--gutter)); padding:clamp(42px,5vw,70px) var(--gutter);
  overflow:hidden; border-bottom:1px solid var(--line); border-radius:23px 23px 0 0;
  background:radial-gradient(ellipse at 83% 10%,#164045 0%,transparent 49%),
    radial-gradient(ellipse at 100% 90%,#1c2c4a 0%,transparent 44%),#111d2d;
}
#rt-bio .rt-waves { z-index:-1; position:absolute; inset:0 0 0 auto; width:63%; height:100%; pointer-events:none; opacity:.72 }
#rt-bio .rt-intro { align-self:end; grid-area:1/1 }
#rt-bio .rt-eyebrow,#rt-bio .rt-lab {
  font-size:12px; line-height:1.45; font-weight:700; letter-spacing:.14em; text-transform:uppercase;
  color:var(--accent); display:flex; align-items:center; gap:11px;
}
#rt-bio .rt-eyebrow { margin-bottom:11px }
#rt-bio .rt-eyebrow:before { content:""; width:30px; height:2px; background:currentColor }
#rt-bio h1 span { color:var(--accent) }
#rt-bio .rt-copy { grid-area:2/1; max-width:620px; align-self:start; min-width:0 }
#rt-bio .rt-copy p { margin-top:14px; font-size:clamp(17px,1.42vw,19px); line-height:1.56; color:#e1e8f2 }
#rt-bio .rt-copy p+p { font-size:16px; color:#b7c6d9; margin-top:9px }
#rt-bio .rt-portrait {
  grid-area:1 / 2 / 3 / 3; width:min(92%,249px); justify-self:center; position:relative; padding:7px;
  background:linear-gradient(145deg,#68e8d455,#43547433); border-radius:50%; box-shadow:0 20px 56px #08122270;
}
#rt-bio .rt-portrait:before,#rt-bio .rt-portrait:after {
  content:""; position:absolute; inset:-7px; border-radius:50%; border:1px solid #76e5d770
}
#rt-bio .rt-portrait:after { inset:-16px; border-color:#71f2df transparent #7aaaed transparent; transform:rotate(-25deg); border-width:2px }
#rt-bio .rt-portrait img { display:block; width:100%; height:auto; aspect-ratio:1; object-fit:cover; border:4px solid #142635; border-radius:50%; box-shadow:none }
#rt-bio .rt-links { display:flex; flex-wrap:wrap; align-items:center; gap:10px 25px; margin-top:25px }
#rt-bio .rt-links a,#rt-bio .rt-button,#rt-bio .rt-all { display:inline-flex; gap:6px; align-items:center; min-height:44px; font-size:15px; font-weight:600 }
#rt-bio .rt-links a:not(.rt-button) .rt-i { color:var(--muted) }
#rt-bio a.rt-button { color:#0b2227; font-weight:700; text-align:center; padding:11px 19px; background:var(--accent); border-radius:9px; gap:9px; white-space:nowrap }
#rt-bio a.rt-button:hover { background:#a4fff2; color:#0a2028 }
#rt-bio .rt-section { margin-top:clamp(38px,4.2vw,54px) }
#rt-bio .rt-section-head { display:flex; align-items:center; gap:20px; margin-bottom:23px }
#rt-bio .rt-section-head:after { content:""; height:1px; flex:1; background:var(--line) }
#rt-bio .rt-section-head h2 { display:flex; gap:13px; align-items:center }
#rt-bio .rt-section-head h2 .rt-i { color:var(--accent) }
#rt-bio a.rt-all { order:1; min-height:32px; color:var(--accent); white-space:nowrap }
#rt-bio a.rt-all:hover { text-decoration:underline; text-underline-offset:4px }

/* Employment history */
#rt-bio .rt-timeline { position:relative; padding-left:1px }
#rt-bio .rt-position {
  position:relative; display:grid; grid-template-columns:clamp(168px,18vw,218px) minmax(0,1fr);
  padding:26px 0 27px 37px; gap:8px 15px;
}
#rt-bio .rt-position:first-child { padding-top:15px }
#rt-bio .rt-position:last-child { padding-bottom:0 }
#rt-bio .rt-position:before {
  content:""; position:absolute; width:2px; background:#36495c; top:0; bottom:0; left:9px;
}
#rt-bio .rt-active:before { top:29px; background:linear-gradient(var(--accent),#36495c) }
#rt-bio .rt-position:last-child:before { bottom:auto; height:40px }
#rt-bio .rt-position:after {
  content:""; position:absolute; left:4px; top:34px; width:12px; height:12px; box-sizing:border-box;
  border-radius:50%; background:#101927; border:2px solid #86a2bf; box-shadow:0 0 0 4px var(--bg);
}
#rt-bio .rt-active:after { top:23px; border-color:#82f6e0; background:#64dfc9; box-shadow:0 0 0 5px #1b3d43,0 0 16px #6ff1d940 }
#rt-bio .rt-date { font-size:15px; line-height:28px; font-weight:600; font-variant-numeric:tabular-nums; color:#a8bace; white-space:nowrap }
#rt-bio .rt-active .rt-date { color:var(--accent) }
#rt-bio .rt-role { min-width:0 }
#rt-bio .rt-role-head { display:flex; flex-wrap:wrap; align-items:center; gap:9px 13px }
#rt-bio .rt-team { display:inline-flex; align-items:center; padding:3px 10px; border-radius:6px; font-size:12px; line-height:1.45; font-weight:600 }
#rt-bio .rt-team-0 { background:#2c2447; color:#cfbaff; border:1px solid #514071 }
#rt-bio .rt-team-1 { background:#3a2332; color:#ffadb6; border:1px solid #663545 }
#rt-bio .rt-company { margin-top:6px; font-size:17px; line-height:1.43; color:#d6deea }
#rt-bio .rt-arrangement { display:flex; align-items:center; flex-wrap:wrap; gap:5px 22px; margin-top:9px; font-size:14px; color:var(--muted) }
#rt-bio .rt-arrangement span { display:inline-flex; align-items:center; gap:6px; white-space:nowrap }
#rt-bio .rt-arrangement .rt-i { color:#93adc5 }

/* Individually illustrated credentials */
#rt-bio .rt-credentials,#rt-bio .rt-cases { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:18px }
#rt-bio .rt-credential {
  isolation:isolate; position:relative; overflow:hidden; display:flex; flex-direction:column; align-items:start; gap:18px;
  background:linear-gradient(145deg,var(--tint),#162232 66%); padding:24px; border-radius:16px;
  border:1px solid #354555; border-color:color-mix(in srgb,var(--shine) 25%,#202b3c);
  transition:transform .22s ease,border-color .22s ease;
}
#rt-bio .rt-engrave { position:absolute; z-index:-1; width:55%; right:-2px; top:-2px; opacity:.21; stroke:var(--shine); stroke-width:1; pointer-events:none }
#rt-bio .rt-medal { width:82px; height:82px; flex-shrink:0; margin-left:-6px; filter:drop-shadow(0 5px 6px #03091350) }
#rt-bio .rt-credential-text { flex:1; display:flex; flex-direction:column; width:100%; min-width:0 }
#rt-bio .rt-credential h3 { font-size:26px; font-weight:700; letter-spacing:-.035em }
#rt-bio .rt-credential p { color:#c6d3e3; font-size:15px; line-height:1.45; padding:6px 0 20px }
#rt-bio .rt-issuer { display:flex; align-items:center; margin-top:auto; color:var(--shine); font-size:13px; font-weight:600; line-height:1.45; gap:9px }
#rt-bio .rt-issuer:before { content:""; width:18px; height:1px; background:currentColor }

/* Writing, research and contact */
#rt-bio .rt-cases { grid-template-columns:repeat(2,minmax(0,1fr)) }
#rt-bio .rt-case,#rt-bio .rt-article { display:block; border:1px solid var(--line); background:var(--surface); border-radius:15px; padding:25px }
#rt-bio .rt-lab { font-size:11px; letter-spacing:.09em; gap:9px; flex-wrap:wrap }
#rt-bio .rt-lab span { color:#7f94ad }
#rt-bio .rt-case h3 { margin:15px 0 9px; display:flex; justify-content:space-between; gap:15px; align-items:baseline; font-size:21px }
#rt-bio .rt-case p,#rt-bio .rt-article p,#rt-bio .rt-contact p { color:#b8c7d9; font-size:16px; line-height:1.55 }
#rt-bio .rt-case h3 .rt-i,#rt-bio .rt-article .rt-i { color:var(--accent) }
#rt-bio .rt-article { display:grid; grid-template-columns:auto 1fr auto; gap:24px; align-items:center }
#rt-bio .rt-article h3 { font-size:21px; margin-bottom:6px }
#rt-bio .rt-reference { font-size:16px; color:var(--accent); font-weight:700; letter-spacing:.06em; text-align:center; padding-right:22px; border-right:1px solid #415369 }
#rt-bio .rt-reference span { display:block; color:var(--muted); font-weight:400; font-size:14px }
#rt-bio .rt-contact { margin-top:46px; padding-top:38px; display:flex; align-items:center; flex-wrap:wrap; justify-content:space-between; gap:20px; border-top:1px solid var(--line) }
#rt-bio .rt-contact p { margin-top:7px }
@media (hover:hover) {
  #rt-bio .rt-credential:hover { transform:translateY(-4px); border-color:var(--shine) }
  #rt-bio :is(.rt-case,.rt-article):hover { border-color:#579c9d; background:#192a39 }
  #rt-bio :is(.rt-case,.rt-article):hover h3 { color:var(--accent) }
}
@media (max-width:980px) {
  #rt-bio { --gutter:32px }
  #rt-bio .rt-credentials,#rt-bio .rt-cases { gap:14px }
  #rt-bio .rt-credential { padding:20px 17px; gap:14px }
  #rt-bio .rt-credential h3 { font-size:23px }
  #rt-bio .rt-credential p { padding-bottom:14px }
  #rt-bio .rt-position { grid-template-columns:162px minmax(0,1fr); padding-left:32px }
}
@media (max-width:800px) {
  #rt-bio .rt-hero { grid-template-columns:minmax(0,1fr) 155px; column-gap:27px }
  #rt-bio .rt-portrait { grid-area:1/2; width:114px }
  #rt-bio .rt-intro { align-self:center }
  #rt-bio .rt-copy { grid-column:1/-1; max-width:none; margin-top:12px }
  #rt-bio .rt-waves { width:56%; height:58%; opacity:.39 }
  #rt-bio .rt-credentials { grid-template-columns:1fr }
  #rt-bio .rt-credential { flex-direction:row; gap:20px; padding:20px 23px; align-items:center }
  #rt-bio .rt-credential p { padding:3px 0 7px }
  #rt-bio .rt-engrave { width:155px; opacity:.11 }
  #rt-bio .rt-medal { width:74px; height:74px; margin-left:0 }
  #rt-bio .rt-issuer { font-size:12px }
  #rt-bio .rt-case { padding:20px }
  #rt-bio .rt-links { gap:8px 20px }
  #rt-bio .rt-role-head { gap:7px 11px }
  #rt-bio .rt-timeline .rt-position { grid-template-columns:minmax(0,1fr); gap:6px; padding-left:31px }
}
@media (max-width:640px) {
  #rt-bio { --gutter:22px; margin:10px auto; border-radius:17px }
  #rt-bio .rt-hero { grid-template-columns:minmax(0,1fr) 78px; column-gap:12px; padding-top:34px; padding-bottom:27px; border-radius:16px 16px 0 0 }
  #rt-bio .rt-eyebrow { font-size:10px; letter-spacing:.095em; gap:6px; margin-bottom:6px }
  #rt-bio .rt-eyebrow:before { display:none }
  #rt-bio .rt-portrait { width:72px; padding:2px }
  #rt-bio .rt-portrait img { border-width:2px }
  #rt-bio .rt-portrait:before { inset:-3px }
  #rt-bio .rt-portrait:after { inset:-7px; border-width:1px }
  #rt-bio h1 { font-size:clamp(29px,7.9vw,43px) }
  #rt-bio h2 { font-size:clamp(21px,5vw,26px) }
  #rt-bio .rt-copy p { font-size:16px; margin-top:8px }
  #rt-bio .rt-copy p+p { font-size:15px }
  #rt-bio .rt-links { gap:4px 16px; margin-top:16px }
  #rt-bio .rt-links a { font-size:14px; gap:4px }
  #rt-bio a.rt-button { padding:10px 14px; gap:6px }
  #rt-bio .rt-section-head { gap:12px; margin-bottom:16px; justify-content:space-between; flex-wrap:wrap }
  #rt-bio .rt-section-head:after { display:none }
  #rt-bio .rt-section-head h2 { gap:9px }
  #rt-bio .rt-section-head h2 .rt-i { width:21px; height:21px }
  #rt-bio .rt-position:not(:first-child) { padding-top:16px }
  #rt-bio .rt-position:not(:first-child):after { top:24px }
  #rt-bio .rt-position:last-child:before { height:30px }
  #rt-bio .rt-position { padding-bottom:18px }
  #rt-bio .rt-position:first-child { padding-top:4px }
  #rt-bio .rt-active:after { top:12px }
  #rt-bio .rt-active:before { top:19px }
  #rt-bio .rt-date { font-size:14px }
  #rt-bio .rt-company { font-size:16px; margin-top:7px }
  #rt-bio .rt-arrangement { column-gap:14px; font-size:13px }
  #rt-bio .rt-arrangement span { gap:4px }
  #rt-bio .rt-arrangement .rt-i { width:14px; height:14px }
  #rt-bio .rt-role h3 { font-size:19px }
  #rt-bio .rt-credential { gap:14px; padding:18px 15px }
  #rt-bio .rt-credential h3 { font-size:21px }
  #rt-bio .rt-credential p { font-size:14px; padding:3px 0 6px }
  #rt-bio .rt-medal { width:63px; height:63px }
  #rt-bio .rt-engrave { width:108px }
  #rt-bio .rt-cases { grid-template-columns:minmax(0,1fr) }
  #rt-bio .rt-case h3,#rt-bio .rt-article h3 { font-size:19px }
  #rt-bio .rt-case p,#rt-bio .rt-article p,#rt-bio .rt-contact p { font-size:15px }
  #rt-bio .rt-article { grid-template-columns:1fr auto; padding:20px; gap:12px }
  #rt-bio .rt-article div { grid-area:2/1/3/-1 }
  #rt-bio .rt-reference { display:flex; gap:10px; font-size:14px; border:none }
  #rt-bio .rt-contact { margin-top:32px; padding-top:27px }
}
@media (max-width:420px) {
  #rt-bio { --gutter:16px }
  #rt-bio .rt-links { gap:5px 14px }
  #rt-bio .rt-links a:not(.rt-button) .rt-i { display:none }
  #rt-bio .rt-hero { grid-template-columns:minmax(0,1fr) 60px; gap:8px 11px }
  #rt-bio .rt-portrait { width:56px }
  #rt-bio .rt-links a { font-size:13px }
  #rt-bio .rt-issuer:before { width:10px }
  #rt-bio .rt-credential { padding:16px 12px; gap:12px }
  #rt-bio .rt-medal { width:54px; height:54px }
  #rt-bio .rt-arrangement { gap:6px 12px }
}
@media (prefers-reduced-motion:reduce) {
  #rt-bio *,#rt-bio *:hover { transition:none!important; transform:none!important }
}
</style>

<div id="rt-bio">
  <div class="rt-hero">
    <svg aria-hidden="true" focusable="false" class="rt-waves" viewBox="0 0 800 420" preserveAspectRatio="none">
 <defs><linearGradient id="rt-tides"><stop stop-color="#47e8cf" stop-opacity="0"/><stop offset=".56" stop-color="#48edd7" stop-opacity=".48"/><stop offset="1" stop-color="#7fa8ff" stop-opacity=".3"/></linearGradient></defs>
 <g stroke="url(#rt-tides)" stroke-width=".95" fill="none"><path d="M0 284 C164 196 239 417 390 215 S606 48 805 95"/><path d="M0 287 C164 202 239 411 390 212 S606 54 805 102.8"/><path d="M0 290 C164 208 239 405 390 209 S606 60 805 110.6"/><path d="M0 293 C164 214 239 399 390 206 S606 66 805 118.4"/><path d="M0 296 C164 220 239 393 390 203 S606 72 805 126.2"/><path d="M0 299 C164 226 239 387 390 200 S606 78 805 134"/><path d="M0 302 C164 232 239 381 390 197 S606 84 805 141.8"/><path d="M0 305 C164 238 239 375 390 194 S606 90 805 149.6"/><path d="M0 308 C164 244 239 369 390 191 S606 96 805 157.4"/><path d="M0 311 C164 250 239 363 390 188 S606 102 805 165.2"/><path d="M0 314 C164 256 239 357 390 185 S606 108 805 173"/><path d="M0 317 C164 262 239 351 390 182 S606 114 805 180.8"/><path d="M0 320 C164 268 239 345 390 179 S606 120 805 188.6"/><path d="M0 323 C164 274 239 339 390 176 S606 126 805 196.4"/><path d="M0 326 C164 280 239 333 390 173 S606 132 805 204.2"/><path d="M0 329 C164 286 239 327 390 170 S606 138 805 212"/><path d="M0 332 C164 292 239 321 390 167 S606 144 805 219.8"/><path d="M0 335 C164 298 239 315 390 164 S606 150 805 227.6"/><path d="M0 338 C164 304 239 309 390 161 S606 156 805 235.4"/><path d="M0 341 C164 310 239 303 390 158 S606 162 805 243.2"/><path d="M0 344 C164 316 239 297 390 155 S606 168 805 251"/><path d="M0 347 C164 322 239 291 390 152 S606 174 805 258.8"/><path d="M0 350 C164 328 239 285 390 149 S606 180 805 266.6"/><path d="M0 353 C164 334 239 279 390 146 S606 186 805 274.4"/><path d="M0 356 C164 340 239 273 390 143 S606 192 805 282.2"/><path d="M0 359 C164 346 239 267 390 140 S606 198 805 290"/></g></svg>
    <div class="rt-intro">
      <p class="rt-eyebrow">Cybersecurity Engineer</p>
      <h1>Raju Talukder<span aria-hidden="true">.</span></h1>
    </div>
    <div class="rt-portrait">
      <img src="{{ '/assets/images/author/avatar.jpeg' | relative_url }}" width="460" height="460" alt="Raju Talukder">
    </div>
    <div class="rt-copy">
      <p>I’m a purple team engineer with over four years of experience in cybersecurity. I test web applications and APIs, review source code, and investigate security incidents.</p>
      <p>When a Windows logon names one workstation but the network traffic points to another, which do you trust? That’s the kind of question I work through on this blog.</p>
      <div class="rt-links">
        <a class="rt-button" href="{{ '/assets/images/author/Raju_Talukder_CV.pdf' | relative_url }}"><svg class="rt-i" aria-hidden="true" focusable="false" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2Zm0 0v5.5H20M8 12h8m-8 4h6"/></svg> View CV <span class="rt-sr">(PDF)</span></a>
        <a href="https://www.linkedin.com/in/rajutalukder/">LinkedIn <svg class="rt-i" aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 18.5 18 6M6.5 6H18v11.5"/></svg></a>
        <a href="https://github.com/Raju-Talukder">GitHub <svg class="rt-i" aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 18.5 18 6M6.5 6H18v11.5"/></svg></a>
      </div>
    </div>
  </div>

  <section class="rt-section" aria-labelledby="rt-experience">
    <div class="rt-section-head"><h2 id="rt-experience"><svg class="rt-i" aria-hidden="true" focusable="false" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2.5"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 12q10 5 20 0M12 13.5v3"/></svg>Professional Experience</h2></div>
    <ol class="rt-timeline">
      <li class="rt-position rt-active">
        <div class="rt-date"><time datetime="2023-07">Jul 2023</time> <span>–</span> <span>Present</span></div>
        <div class="rt-role">
          <div class="rt-role-head"><h3>Advanced Cyber Security Engineer</h3><span class="rt-team rt-team-0">Purple Team</span></div>
          <p class="rt-company">Dynamic Strategy Solutions Experts Corporation</p>
          <p class="rt-arrangement"><span><svg class="rt-i" aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 0 1 15 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>Philippines</span><span><svg class="rt-i" aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M12 6.5V12l4 2.2"/></svg>Full-time</span><span><svg class="rt-i" aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4" width="17" height="13" rx="1.5"/><path d="M1.5 20h21M10 17v2M14 17v2"/></svg>Remote</span></p>
        </div>
      </li>
      <li class="rt-position">
        <div class="rt-date"><time datetime="2022-10">Oct 2022</time> <span>–</span> <time datetime="2023-06">Jun 2023</time></div>
        <div class="rt-role">
          <div class="rt-role-head"><h3>Engineer, Security Operations</h3><span class="rt-team rt-team-1">Red Team</span></div>
          <p class="rt-company">Enterprise Infosec Consultants</p>
          <p class="rt-arrangement"><span><svg class="rt-i" aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 0 1 15 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>Dhaka, Bangladesh</span></p>
        </div>
      </li>
      <li class="rt-position">
        <div class="rt-date"><time datetime="2020-09">Sep 2020</time> <span>–</span> <time datetime="2022-09">Sep 2022</time></div>
        <div class="rt-role">
          <div class="rt-role-head"><h3>Junior Research Fellow</h3></div>
          <p class="rt-company">Daffodil International University</p>
          <p class="rt-arrangement"><span><svg class="rt-i" aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 0 1 15 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>Dhaka, Bangladesh</span></p>
        </div>
      </li>
    </ol>
  </section>

  <section class="rt-section" aria-labelledby="rt-certifications">
    <div class="rt-section-head"><h2 id="rt-certifications"><svg class="rt-i" aria-hidden="true" focusable="false" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="7"/><path d="m8 15-1.7 7 5.7-2.9 5.7 2.9-1.7-7M9.6 9.1l1.7 1.8 3.3-3.6"/></svg>Certifications</h2></div>
    <ul class="rt-credentials">
      <li class="rt-credential rt-oscp" style="--shine:#69f2d6; --tint:#10313a">
        <svg class="rt-engrave" viewBox="0 0 160 120" fill="none" aria-hidden="true" focusable="false"><path d="M4 -5 Q12 63.88 165 97.8"/><path d="M12 -5 Q20 61.64 165 93.4"/><path d="M20 -5 Q28 59.4 165 89"/><path d="M28 -5 Q36 57.16 165 84.6"/><path d="M36 -5 Q44 54.92 165 80.2"/><path d="M44 -5 Q52 52.68 165 75.8"/><path d="M52 -5 Q60 50.44 165 71.4"/><path d="M60 -5 Q68 48.2 165 67"/><path d="M68 -5 Q76 45.96 165 62.6"/><path d="M76 -5 Q84 43.72 165 58.2"/><path d="M84 -5 Q92 41.48 165 53.8"/><path d="M92 -5 Q100 39.24 165 49.4"/><path d="M100 -5 Q108 37 165 45"/><path d="M108 -5 Q116 34.76 165 40.6"/><path d="M116 -5 Q124 32.52 165 36.2"/><path d="M124 -5 Q132 30.28 165 31.8"/><path d="M132 -5 Q140 28.04 165 27.4"/><path d="M140 -5 Q148 25.8 165 23"/><path d="M148 -5 Q156 23.56 165 18.6"/></svg>
        <svg xmlns="http://www.w3.org/2000/svg" class="rt-medal" width="88" height="88" viewBox="0 0 96 96" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="rt-metal-oscp" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#fff"/><stop offset=".22" stop-color="#69f2d6"/><stop offset=".64" stop-color="#119a9d"/><stop offset="1" stop-color="#69f2d6"/></linearGradient>
            <linearGradient id="rt-enamel-oscp" x2=".3" y2="1"><stop stop-color="#119a9d"/><stop offset=".6" stop-color="#153c42"/><stop offset="1" stop-color="#131d2c"/></linearGradient>
          </defs>
          <path d="m48 2 39.8 23v46L48 94 8.2 71V25Z" fill="#153c42" stroke="#69f2d6" stroke-opacity=".3"/>
          <path d="M48 6 84.4 27v42L48 90 11.6 69V27Z" fill="url(#rt-metal-oscp)"/>
          <path d="M48 6v8L19 31 11.6 27Zm36.4 21L77 31v34l7.4 4ZM48 90v-8L19 65l-7.4 4Z" fill="#fff" opacity=".31"/>
          <path d="M48 14 77 31v34L48 82 19 65V31Z" fill="url(#rt-enamel-oscp)" stroke="#0e1927" stroke-width="2"/>
          <path d="M48 18 73.5 33v30L48 78 22.5 63V33Z" fill="none" stroke="#69f2d6" stroke-opacity=".47"/>
          <g stroke="#69f2d6" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.65" fill="none"><rect x="29.5" y="34.5" width="37" height="27" rx="4"/><path d="m37 43 6 5-6 5m11 0h9"/></g>
        </svg>
        <div class="rt-credential-text">
          <h3>OSCP+</h3>
          <p>OffSec Certified Professional Plus</p>
          <span class="rt-issuer">OffSec</span>
        </div>
      </li>
      <li class="rt-credential rt-ceh" style="--shine:#ff9ca2; --tint:#381e30">
        <svg class="rt-engrave" viewBox="0 0 160 120" fill="none" aria-hidden="true" focusable="false"><path d="M4 -5 Q12 63.88 165 97.8"/><path d="M12 -5 Q20 61.64 165 93.4"/><path d="M20 -5 Q28 59.4 165 89"/><path d="M28 -5 Q36 57.16 165 84.6"/><path d="M36 -5 Q44 54.92 165 80.2"/><path d="M44 -5 Q52 52.68 165 75.8"/><path d="M52 -5 Q60 50.44 165 71.4"/><path d="M60 -5 Q68 48.2 165 67"/><path d="M68 -5 Q76 45.96 165 62.6"/><path d="M76 -5 Q84 43.72 165 58.2"/><path d="M84 -5 Q92 41.48 165 53.8"/><path d="M92 -5 Q100 39.24 165 49.4"/><path d="M100 -5 Q108 37 165 45"/><path d="M108 -5 Q116 34.76 165 40.6"/><path d="M116 -5 Q124 32.52 165 36.2"/><path d="M124 -5 Q132 30.28 165 31.8"/><path d="M132 -5 Q140 28.04 165 27.4"/><path d="M140 -5 Q148 25.8 165 23"/><path d="M148 -5 Q156 23.56 165 18.6"/></svg>
        <svg xmlns="http://www.w3.org/2000/svg" class="rt-medal" width="88" height="88" viewBox="0 0 96 96" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="rt-metal-ceh" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#fff"/><stop offset=".22" stop-color="#ff9ca2"/><stop offset=".64" stop-color="#df5266"/><stop offset="1" stop-color="#ff9ca2"/></linearGradient>
            <linearGradient id="rt-enamel-ceh" x2=".3" y2="1"><stop stop-color="#df5266"/><stop offset=".6" stop-color="#462638"/><stop offset="1" stop-color="#131d2c"/></linearGradient>
          </defs>
          <path d="m48 2 39.8 23v46L48 94 8.2 71V25Z" fill="#462638" stroke="#ff9ca2" stroke-opacity=".3"/>
          <path d="M48 6 84.4 27v42L48 90 11.6 69V27Z" fill="url(#rt-metal-ceh)"/>
          <path d="M48 6v8L19 31 11.6 27Zm36.4 21L77 31v34l7.4 4ZM48 90v-8L19 65l-7.4 4Z" fill="#fff" opacity=".31"/>
          <path d="M48 14 77 31v34L48 82 19 65V31Z" fill="url(#rt-enamel-ceh)" stroke="#0e1927" stroke-width="2"/>
          <path d="M48 18 73.5 33v30L48 78 22.5 63V33Z" fill="none" stroke="#ff9ca2" stroke-opacity=".47"/>
          <g stroke="#ff9ca2" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.65" fill="none"><path d="M48 30 64 36v10q0 12-16 20-16-8-16-20V36Z"/><rect x="41" y="45" width="14" height="10" rx="2"/><path d="M44 45v-3a4 4 0 0 1 8 0v3"/></g>
        </svg>
        <div class="rt-credential-text">
          <h3>CEH</h3>
          <p>Certified Ethical Hacker</p>
          <span class="rt-issuer">EC-Council</span>
        </div>
      </li>
      <li class="rt-credential rt-iso" style="--shine:#ffcf82; --tint:#382b24">
        <svg class="rt-engrave" viewBox="0 0 160 120" fill="none" aria-hidden="true" focusable="false"><path d="M4 -5 Q12 63.88 165 97.8"/><path d="M12 -5 Q20 61.64 165 93.4"/><path d="M20 -5 Q28 59.4 165 89"/><path d="M28 -5 Q36 57.16 165 84.6"/><path d="M36 -5 Q44 54.92 165 80.2"/><path d="M44 -5 Q52 52.68 165 75.8"/><path d="M52 -5 Q60 50.44 165 71.4"/><path d="M60 -5 Q68 48.2 165 67"/><path d="M68 -5 Q76 45.96 165 62.6"/><path d="M76 -5 Q84 43.72 165 58.2"/><path d="M84 -5 Q92 41.48 165 53.8"/><path d="M92 -5 Q100 39.24 165 49.4"/><path d="M100 -5 Q108 37 165 45"/><path d="M108 -5 Q116 34.76 165 40.6"/><path d="M116 -5 Q124 32.52 165 36.2"/><path d="M124 -5 Q132 30.28 165 31.8"/><path d="M132 -5 Q140 28.04 165 27.4"/><path d="M140 -5 Q148 25.8 165 23"/><path d="M148 -5 Q156 23.56 165 18.6"/></svg>
        <svg xmlns="http://www.w3.org/2000/svg" class="rt-medal" width="88" height="88" viewBox="0 0 96 96" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="rt-metal-iso" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#fff"/><stop offset=".22" stop-color="#ffcf82"/><stop offset=".64" stop-color="#c7903d"/><stop offset="1" stop-color="#ffcf82"/></linearGradient>
            <linearGradient id="rt-enamel-iso" x2=".3" y2="1"><stop stop-color="#c7903d"/><stop offset=".6" stop-color="#423424"/><stop offset="1" stop-color="#131d2c"/></linearGradient>
          </defs>
          <path d="m48 2 39.8 23v46L48 94 8.2 71V25Z" fill="#423424" stroke="#ffcf82" stroke-opacity=".3"/>
          <path d="M48 6 84.4 27v42L48 90 11.6 69V27Z" fill="url(#rt-metal-iso)"/>
          <path d="M48 6v8L19 31 11.6 27Zm36.4 21L77 31v34l7.4 4ZM48 90v-8L19 65l-7.4 4Z" fill="#fff" opacity=".31"/>
          <path d="M48 14 77 31v34L48 82 19 65V31Z" fill="url(#rt-enamel-iso)" stroke="#0e1927" stroke-width="2"/>
          <path d="M48 18 73.5 33v30L48 78 22.5 63V33Z" fill="none" stroke="#ffcf82" stroke-opacity=".47"/>
          <g stroke="#ffcf82" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.65" fill="none"><rect x="34" y="33" width="28" height="32" rx="4"/><rect x="42" y="30" width="12" height="6" rx="2" fill="#423424"/><path d="m41 49 5 5 9-10"/></g>
        </svg>
        <div class="rt-credential-text">
          <h3>ISO 27001</h3>
          <p>Information Security Lead Auditor</p>
          <span class="rt-issuer">ISO/IEC 27001:2022</span>
        </div>
      </li>
    </ul>
  </section>

  <section class="rt-section" aria-labelledby="rt-investigations">
    <div class="rt-section-head"><h2 id="rt-investigations"><svg class="rt-i" aria-hidden="true" focusable="false" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.25" cy="10.25" r="7.5"/><path d="m16 16 5 5M6 11h2l1.5-3 1.7 5L13 10h1.5"/></svg>Selected Investigations</h2><a class="rt-all" href="{{ '/blogs/' | relative_url }}">All posts <svg class="rt-i" aria-hidden="true" focusable="false" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h17M13 5l7 7-7 7"/></svg></a></div>
    <div class="rt-cases">
      <a class="rt-case" href="{{ '/htb-sherlocks/HTB-Reaper-Walkthrough/' | relative_url }}">
        <div class="rt-lab"><svg class="rt-i" aria-hidden="true" focusable="false" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8.5" y="2" width="7" height="6" rx="1.5"/><rect x="2" y="16" width="7" height="6" rx="1.5"/><rect x="15" y="16" width="7" height="6" rx="1.5"/><path d="M12 8v4m-6.5 4v-4h13v4"/></svg>Hack The Box Lab <span>/</span> Reaper</div>
        <h3>Which host initiated the logon? <svg class="rt-i" aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 18.5 18 6M6.5 6H18v11.5"/></svg></h3>
        <p>The source IP and workstation name didn’t match. I compared Windows security events with a packet capture to reconstruct the sequence of an NTLM relay.</p>
      </a>
      <a class="rt-case" href="{{ '/htb-sherlocks/HTB-CampFire-1-Walkthrough/' | relative_url }}">
        <div class="rt-lab"><svg class="rt-i" aria-hidden="true" focusable="false" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="15" rx="2.5"/><path d="m6 8 3 2.5L6 13m6 0h4m-4 5v3m-4 0h8"/></svg>Hack The Box Lab <span>/</span> Campfire-1</div>
        <h3>What ran on the workstation? <svg class="rt-i" aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 18.5 18 6M6.5 6H18v11.5"/></svg></h3>
        <p>I traced unusual Kerberos activity back to a workstation, then checked PowerShell logs and Windows Prefetch to identify the program that ran.</p>
      </a>
    </div>
  </section>

  <section class="rt-section" aria-labelledby="rt-research">
    <div class="rt-section-head"><h2 id="rt-research"><svg class="rt-i" aria-hidden="true" focusable="false" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6c-3-2-6-2.5-10-1.5v14c3.5-1 7.5-.5 10 1.5 2.5-2 6.5-2.5 10-1.5v-14C18 3.5 15 4 12 6Zm0 0v14"/></svg>Research</h2></div>
    <a class="rt-article" href="https://ijeecs.iaescore.com/index.php/IJEECS/article/view/30029">
      <span class="rt-reference">IJEECS <span>2024</span></span>
      <div><h3>Car make and model recognition with AlexNet</h3>
      <p>I co-authored a study comparing the original AlexNet with a fine-tuned model on 5,000 vehicle images.</p></div>
      <svg class="rt-i" aria-hidden="true" focusable="false" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 18.5 18 6M6.5 6H18v11.5"/></svg>
    </a>
  </section>

  <section class="rt-contact" aria-labelledby="rt-contact-title">
    <div><h2 id="rt-contact-title">Get in touch</h2>
      <p>For security engineering roles, consulting, or questions about a write-up.</p>
    </div>
    <a class="rt-button" href="mailto:rajutalukder70@gmail.com"><svg class="rt-i" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></svg> Email me</a>
  </section>
</div>
