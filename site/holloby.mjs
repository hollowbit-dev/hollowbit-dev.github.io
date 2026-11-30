// Holloby, the studio's AI assistant: page body, home feature and styles.
export const HY = {
  en: { badge: 'Meet Holloby, our AI assistant', k: 'Hollowbit AI', h: 'Holloby', p: 'An assistant you can talk to. It plans the job, asks first, then does it in your browser.', go: 'Meet Holloby' },
  es: { badge: 'Conoce a Holloby, nuestro asistente de IA', k: 'IA de Hollowbit', h: 'Holloby', p: 'Un asistente con el que puedes hablar. Planifica la tarea, pregunta antes y la hace en tu navegador.', go: 'Conocer Holloby' },
  fr: { badge: 'Découvrez Holloby, notre assistant IA', k: 'L’IA de Hollowbit', h: 'Holloby', p: 'Un assistant à qui parler. Il prépare la tâche, demande d’abord, puis l’exécute dans votre navigateur.', go: 'Découvrir Holloby' },
  de: { badge: 'Das ist Holloby, unser KI-Assistent', k: 'KI von Hollowbit', h: 'Holloby', p: 'Ein Assistent, mit dem man reden kann. Er plant die Aufgabe, fragt erst und erledigt sie dann in deinem Browser.', go: 'Holloby kennenlernen' },
  ru: { badge: 'Знакомьтесь: Holloby, наш ИИ-помощник', k: 'ИИ от Hollowbit', h: 'Holloby', p: 'Помощник, с которым можно говорить. Он составляет план, сначала спрашивает, а потом выполняет задачу в вашем браузере.', go: 'Познакомиться' },
  zh: { badge: '认识 Holloby，我们的 AI 助手', k: 'Hollowbit AI', h: 'Holloby', p: '可以对话的助手。它先制定计划并征求同意，再在你的浏览器中完成任务。', go: '了解 Holloby' },
};
export const feature = (lang) => { const t = HY[lang] || HY.en; return `
<section class="wrap hy-sec"><a class="hy-feature reveal" href="/holloby/"><img src="/assets/img/holloby-mark.svg" width="72" height="72" alt=""><span class="hy-ft"><small>${t.k}</small><b>${t.h}</b><span>${t.p}</span></span><em>${t.go}</em></a></section>
`; };
export const body = `
<link rel="stylesheet" href="/assets/holloby/hero.css?v=4">
<div id="hy-hero" data-api="https://holloby.hollowbit.workers.dev"><section class="phero wrap hy-page">
  <img class="hy-mark in-0" src="/assets/img/holloby-mark.svg" width="92" height="92" alt="">
  <p class="phero-name in-0">Holloby, Hollowbit’s AI assistant</p>
  <h1 class="phero-title" data-words>Give it the job. It asks first.</h1>
  <p class="phero-sub in-1">Holloby is an AI assistant you can use right here. It chats, plans each job and asks before it does anything.</p>
  <p class="phero-meta in-2">Holloby needs JavaScript.</p>
</section></div>
<script type="module" src="/assets/holloby/hero.js?v=4"></script>
<nav class="hy-nav" aria-label="On this page"><div>
  <a href="#try">Try it</a><a href="#does">What it does</a><a href="#how">How it works</a><a href="#privacy">Privacy</a><a href="#limits">Limits</a><a href="#questions">Questions</a>
</div></nav>
<section class="wrap hy-s" id="does" tabindex="-1">
  <h2 class="h2">Chat and smaller videos</h2>
  <div class="hy-jobs">
    <div><img src="/assets/img/holloby-mark.svg" width="64" height="64" alt=""><span><b>Talk about anything</b><small>Ask a question, get an opinion or plan something. It remembers the chat until you start a new one or leave.</small></span></div>
    <div><img src="/assets/img/fileshaper-icon.png" width="64" height="64" alt=""><span><b>Shrink a video</b><small>Attach one and give a limit, such as 25 MB for email. You download a new copy.</small></span></div>
  </div>
  <p class="hy-after">Videos can be up to 1 GB. Large ones are slow, and keep the tab open while it works. Chrome and Safari on a computer are the best bet.</p>
</section>
<section class="wrap hy-s" id="how" tabindex="-1">
  <h2 class="h2">The model proposes and you decide</h2>
  <ol class="hy-flow">
    <li><b>You ask</b><span>Type a message and attach a video if the job needs one.</span></li>
    <li><b>An open model answers</b><span>It replies, or proposes one action from a fixed list. It can’t run anything.</span></li>
    <li><b>Holloby checks it</b><span>Unknown actions and impossible sizes are refused.</span></li>
    <li class="hy-gate"><b>You approve</b><span>You see every step first. A plan can run only once.</span></li>
    <li><b>Your browser does the work</b><span>It makes a new copy for you to download and leaves the original alone.</span></li>
  </ol>
</section>
<section class="wrap hy-s" id="privacy" tabindex="-1">
  <h2 class="h2">What stays on your device</h2>
  <div class="hy-split">
    <div><h3>Stays in your browser</h3><ul><li>Your video</li><li>The video’s name</li><li>The finished copy</li></ul></div>
    <div><h3>Goes to Holloby’s server, then OpenRouter and the model’s provider</h3><ul><li>What you type, and the chat so far</li><li>The video’s size, length and dimensions</li></ul><p>Free models may keep or train on what you type. Don’t send anything private.</p></div>
  </div>
  <p class="hy-after">Holloby’s server runs on Cloudflare and doesn’t save your messages. To enforce daily limits it keeps a message count under a scrambled code made from your internet address. The code changes every day. Hollowbit’s other apps don’t use this server.</p>
</section>
<section class="wrap hy-s" id="limits" tabindex="-1">
  <h2 class="h2">Daily limits</h2>
  <p>Each visitor gets 10 messages a day, and Holloby answers 45 in total. That keeps it free and stops one person using it all. When the model is busy, your message stays in the box so you can send it again.</p>
</section>
<section class="wrap hy-s" id="questions" tabindex="-1">
  <h2 class="h2">Questions about Holloby</h2>
  <div class="hy-faq">
    <details><summary>Did Hollowbit train the AI model?</summary><p>No. Holloby is the assistant: the page, the checks, the approval and the video job. The language model is an open one made by someone else, reached through OpenRouter.</p></details>
    <details><summary>What shrinks the video?</summary><p>Your browser’s own video encoder, through the open-source library Mediabunny, with the sizing method from Hollowbit’s Fileshaper. <a href="/assets/holloby/LICENSES.txt">See the licences</a>.</p></details>
    <details><summary>Does it cost anything?</summary><p>No. There is no account and no paid version.</p></details>
    <details><summary>Can it see or delete my files?</summary><p>No. It gets only the video you attach, can’t look inside it, and has no action for deleting anything.</p></details>
    <details><summary>How clever is it?</summary><p>It handles everyday chat well but makes mistakes and has no live news. Check anything important.</p></details>
  </div>
  <div class="hy-end"><p>For jobs that work offline, use Hollowbit’s apps.</p><a class="btn btn-primary btn-lg" href="/download/">Download the apps</a></div>
</section>
<script src="/assets/holloby/page.js?v=2"></script>`;
export const css = `
/* Black and mint, shared by the header film, the logo and the studio. */
.hy-body { --bg: #050807; --bg-1: #0d1412; --bg-2: #172420; --line: rgba(220,255,240,.1); --line-2: rgba(220,255,240,.19); --text: #f2fbf7; --text-2: #b3c9c0; --text-3: #8fa69c; --hy: #2ee6a0; --ink: #03150d; background: var(--bg); }
.hy-body .wash { display: none; }
.hy-body .nav-in, .hy-body .nav.scrolled .nav-in { background: rgba(12, 20, 17, .86); }
.hy-body .btn-primary { background: var(--hy); box-shadow: none; } .hy-body .btn-primary:hover { background: #6bf0bf; box-shadow: none; }
.hy-body #hy-hero > .relative { background: var(--bg); }
.hy-body #hy-hero > .relative::after { content: ""; position: absolute; inset: auto 0 0; height: min(300px, 30%); pointer-events: none; background: linear-gradient(to bottom, rgba(5,8,7,0), rgba(5,8,7,.55) 55%, #050807); }
.hy-body #hy-hero section { z-index: 1; }
#hy-hero > .relative > div:first-child { height: 1000px; max-height: 100%; -webkit-mask-image: linear-gradient(#000 60%, transparent); mask-image: linear-gradient(#000 60%, transparent); }
#hy-hero h1 ~ div button + button { background: rgba(255, 255, 255, .13) !important; }
:root { --hy: #2ee6a0; }
.hy-page { --c: var(--hy); }
.hy-mark { margin: 0 auto 20px; display: block; }
.hy-nav { position: sticky; top: 84px; z-index: 40; display: flex; justify-content: center; padding: 22px var(--gut) 0; pointer-events: none; }
.hy-nav > div { pointer-events: auto; display: flex; gap: 2px; padding: 4px; max-width: 100%; overflow-x: auto; scrollbar-width: none; border-radius: 16px; background: var(--bg-1); box-shadow: inset 0 0 0 1px var(--line-2), 0 14px 34px -14px #000; }
.hy-nav > div::-webkit-scrollbar { display: none; }
.hy-nav a { flex: none; min-height: 44px; display: flex; align-items: center; padding: 0 15px; border-radius: 12px; color: var(--text-2); font-size: 14.5px; white-space: nowrap; transition: background .25s, color .25s; }
.hy-nav a:hover { color: var(--text); } .hy-nav a[aria-current] { background: var(--hy); color: var(--ink); font-weight: 600; }
.hy-s { padding-top: clamp(110px, 17vh, 180px); scroll-margin-top: 60px; outline: none; }
.hy-s:last-of-type { padding-bottom: 120px; }
.hy-s p { color: var(--text-2); font-size: 17.5px; line-height: 1.6; max-width: 58ch; }
.hy-s .h2 + p { margin-top: 18px; }
.hy-s .hy-fine { font-size: 14.5px; color: var(--text-3); }
.hy-s .hy-after { margin-top: 28px; }
.hy-jobs { margin-top: 48px; border-top: 1px solid var(--line-2); }
.hy-jobs > * { display: flex; align-items: center; gap: 26px; padding: 24px 0; border-bottom: 1px solid var(--line-2); color: inherit; } .hy-jobs img { transition: transform .3s; } .hy-jobs a:hover img { transform: scale(1.07); }
.hy-jobs span { flex: 1; } .hy-jobs b { display: block; font-size: 24px; font-weight: 640; letter-spacing: -.02em; } .hy-jobs small { font-size: 16.5px; color: var(--text-2); }
.hy-jobs em { font-style: normal; font-size: 16px; color: var(--text-2); } .hy-jobs em.on { color: var(--hy); font-weight: 600; }
.hy-flow { margin-top: 56px; display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px; list-style: none; padding: 0; }
.hy-flow li { padding: 26px 22px; min-height: 240px; border-radius: 22px; background: var(--bg-1); box-shadow: inset 0 0 0 1px var(--line); display: flex; flex-direction: column; gap: 10px; }
.hy-flow b { font-size: 20px; line-height: 1.2; font-weight: 640; } .hy-flow span { color: var(--text-2); font-size: 16px; line-height: 1.5; }
.hy-flow .hy-gate { background: var(--hy); color: var(--ink); } .hy-flow .hy-gate span { color: #063322; }
.hy-split { margin-top: 48px; display: grid; grid-template-columns: 1fr 1fr; } .hy-split > div { padding: 0 48px 0 0; } .hy-split > div + div { padding: 0 0 0 48px; border-left: 1px solid var(--line-2); }
.hy-split h3 { font-size: 22px; font-weight: 640; min-height: 2.5em; } .hy-split ul { list-style: none; padding: 0; margin: 0 0 20px; } .hy-split li { padding: 15px 0; border-top: 1px solid var(--line); font-size: 17.5px; }
.hy-own { display: grid; grid-template-columns: 5fr 6fr; gap: 64px; align-items: center; } .hy-files { display: grid; gap: 14px; min-width: 0; }
.hy-files pre { margin: 0; padding: 24px; border-radius: 20px; background: var(--bg-1); box-shadow: inset 0 0 0 1px var(--line-2); font: 15.5px/1.7 ui-monospace, Menlo, monospace; color: var(--text-2); white-space: pre-wrap; overflow-wrap: anywhere; } .hy-files b { color: var(--hy); font-weight: 500; }
.hy-faq { margin-top: 40px; } .hy-faq details { border-top: 1px solid var(--line-2); } .hy-faq summary { cursor: pointer; padding: 22px 0; font-size: 20px; font-weight: 600; list-style: none; display: flex; justify-content: space-between; gap: 20px; } .hy-faq summary::-webkit-details-marker { display: none; } .hy-faq summary::after { content: "+"; color: var(--hy); transition: transform .25s; } .hy-faq details[open] summary::after { transform: rotate(45deg); } .hy-faq summary:hover { color: var(--hy); } .hy-faq details p { padding-bottom: 24px; }
.hy-end { margin-top: 64px; display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap; } .hy-end p { font-size: 22px; color: var(--text); }
@media (max-width: 1000px) { .hy-own { grid-template-columns: minmax(0, 1fr); gap: 36px; } .hy-flow { grid-template-columns: 1fr; } .hy-flow li { min-height: 0; } }
@media (max-width: 760px) { .hy-nav { justify-content: flex-start; top: 72px; } .hy-split { grid-template-columns: 1fr; gap: 36px; } .hy-split > div, .hy-split > div + div { padding: 0; border: 0; } .hy-split h3 { min-height: 0; margin-bottom: 14px; } .hy-jobs > * { gap: 16px; align-items: flex-start; flex-wrap: wrap; } .hy-jobs img { width: 48px; height: 48px; } .hy-jobs em { width: 100%; padding-left: 64px; } .hy-end .btn { width: 100%; justify-content: center; } }
.hy-sec { padding-top: 56px; }
.hy-feature { display: flex; align-items: center; gap: 30px; padding: 38px 40px; border-radius: 28px; background: var(--bg-1); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--hy) 45%, transparent); transition: box-shadow .3s; }
.hy-feature:hover { box-shadow: inset 0 0 0 1.5px var(--hy); }
.hy-ft { flex: 1; display: grid; gap: 4px; } .hy-ft small { color: var(--hy); font-size: 14.5px; font-weight: 600; } .hy-ft b { font-size: clamp(30px, 4vw, 46px); line-height: 1.05; letter-spacing: -.035em; font-weight: 700; } .hy-ft > span { color: var(--text-2); font-size: 17px; max-width: 56ch; }
.hy-feature em { font-style: normal; white-space: nowrap; padding: 13px 22px; border-radius: 999px; background: var(--hy); color: var(--ink); font-weight: 650; }
.nav-links a.nav-hy .nav-label { color: var(--hy); }
#hy-hero h1 { color: #fff; }
#hy-hero h1 + p { color: #fff !important; }
#try { scroll-margin-top: 200px; }
#hy-hero:has(> .relative) { margin-top: -72px; }
@media (max-width: 760px) { #hy-hero section { padding-left: 16px; padding-right: 16px; padding-top: 150px; } #hy-hero button { padding-left: 20px; padding-right: 20px; white-space: nowrap; } .hy-feature { flex-direction: column; align-items: flex-start; gap: 20px; padding: 28px; } }
`;
