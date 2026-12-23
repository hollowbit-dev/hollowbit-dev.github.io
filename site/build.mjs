// Builds the static pages in 6 languages: node site/build.mjs
// Reads the latest release of each app from GitHub so download buttons always point at real files.
// English lives at /, other languages at /es/, /fr/, /de/, /ru/, /zh/.
import { HY, feature as hyFeature, body as hyBody, css as hyCss } from './holloby.mjs';
import { labs, css as lbCss, LABS_IG, LABS_YT, LABS_PAGE } from './labs.mjs';
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { WORK, WORK_INTRO as WI } from './work.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ORIGIN = 'https://hollowbit.dev';
const CODES = ['en', 'es', 'fr', 'de', 'ru', 'zh'];
const LANGS = await Promise.all(CODES.map(async (c) => (await import(`./locales/${c}.mjs`)).default));
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fill = (s, o) => String(s).replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '');

/* ---------- products (language-neutral facts) ---------- */
const P = {
  fileshaper: {
    slug: 'fileshaper', name: 'Fileshaper', v: 'fs', domain: 'hollowbit.dev/fileshaper', page: false,
    site: 'https://hollowbit.dev/fileshaper/', repo: 'hollowbit-dev/fileshaper',
    imgs: [['fileshaper-video.webp', 1200, 760], ['fileshaper-images.webp', 1200, 760], ['fileshaper-pdf-sign.webp', 1200, 760]],
    fallback: { tag: 'v1.2.0', assets: ['Fileshaper-1.2.0-mac-arm64.dmg', 'Fileshaper-1.2.0-mac-x64.dmg', 'Fileshaper-Setup-1.2.0-win-x64.exe'] },
  },
  captionshaper: {
    slug: 'captionshaper', name: 'Captionshaper', v: 'cs', domain: 'hollowbit.dev/captionshaper', page: false,
    site: 'https://hollowbit.dev/captionshaper/', repo: 'hollowbit-dev/captionshaper',
    imgs: [['captionshaper-app-working.webp', 1440, 792], ['captionshaper-app-style.webp', 1600, 1018], ['captionshaper-app.webp', 1600, 1018]],
    fallback: { tag: 'v1.1.0', assets: ['Captionshaper-1.1.0-mac-arm64.dmg', 'Captionshaper-Setup-1.1.0-win-x64.exe'] },
  },
  // Diskshaper's own website lives on this domain at /diskshaper/, so it has no separate studio page.
  diskshaper: {
    slug: 'diskshaper', name: 'Diskshaper', v: 'ds', domain: 'hollowbit.dev/diskshaper', page: false,
    site: 'https://hollowbit.dev/diskshaper/', repo: 'hollowbit-dev/diskshaper',
    fallback: { tag: 'v1.0.0', assets: ['Diskshaper-1.0.0-mac-arm64.dmg', 'Diskshaper-1.0.0-mac-x64.dmg', 'Diskshaper-Setup-1.0.0-win-x64.exe'] },
  },
  // Startshaper's only website is its page here, at /startshaper/ (`own`: no separate product site).
  startshaper: {
    slug: 'startshaper', name: 'Startshaper', v: 'ss', domain: 'hollowbit.dev/startshaper', page: true, own: true,
    site: 'https://hollowbit.dev/startshaper/', repo: 'hollowbit-dev/startshaper',
    imgs: [['startshaper-app.webp', 2560, 1628], ['startshaper-advice.webp', 2560, 1628], ['startshaper-now.webp', 2560, 1628]],
    rowImgs: [['startshaper-after.webp', 2560, 1628], ['startshaper-advice.webp', 2560, 1628], ['startshaper-now.webp', 2560, 1628]],
    fallback: { tag: 'v1.0.0', assets: ['Startshaper-1.0.0-mac-arm64.dmg', 'Startshaper-1.0.0-mac-x64.dmg', 'Startshaper-Setup-1.0.0-win-x64.exe'] },
  },
  // Lightshaper's only website is its page here, at /lightshaper/, like Startshaper.
  lightshaper: {
    slug: 'lightshaper', name: 'Lightshaper', v: 'ls', domain: 'hollowbit.dev/lightshaper', page: true, own: true,
    site: 'https://hollowbit.dev/lightshaper/', repo: 'hollowbit-dev/lightshaper',
    imgs: [['lightshaper-masks.webp', 2560, 1628], ['lightshaper-match.webp', 2560, 1628], ['lightshaper-library.webp', 2560, 1628]],
    fallback: { tag: 'v1.0.0', assets: ['Lightshaper-1.0.0-mac-arm64.dmg', 'Lightshaper-1.0.0-mac-x64.dmg', 'Lightshaper-Setup-1.0.0-win-x64.exe'] },
  },
  // Moveshaper's only website is its page here, at /moveshaper/, like Startshaper.
  moveshaper: {
    slug: 'moveshaper', name: 'Moveshaper', v: 'mv', domain: 'hollowbit.dev/moveshaper', page: true, own: true,
    site: 'https://hollowbit.dev/moveshaper/', repo: 'hollowbit-dev/moveshaper',
    imgs: [['moveshaper-moving.webp', 2560, 1628], ['moveshaper-apps.webp', 2560, 1628], ['moveshaper-done.webp', 2560, 1628]],
    rowImgs: [['moveshaper-pick.webp', 2560, 1628], ['moveshaper-apps.webp', 2560, 1628], ['moveshaper-done.webp', 2560, 1628]],
    fallback: { tag: 'v1.0.0', assets: ['Moveshaper-1.0.0-mac-arm64.dmg', 'Moveshaper-1.0.0-mac-x64.dmg', 'Moveshaper-Setup-1.0.0-win-x64.exe'] },
  },
  // DropExe's only website is its page here, at /dropexe/. Apple Silicon Macs only.
  dropexe: {
    slug: 'dropexe', name: 'DropExe', v: 'dx', domain: 'hollowbit.dev/dropexe', page: true, own: true,
    site: 'https://hollowbit.dev/dropexe/', repo: 'hollowbit-dev/dropexe',
    imgs: [['dropexe-library.webp', 2560, 1600], ['dropexe-windows-game.webp', 2560, 1600], ['dropexe-stores.webp', 2560, 1600]],
    fallback: { tag: 'v1.0.0', assets: ['DropExe-1.0.0-mac-arm64.dmg'] },
  },
  // Pause Anything's only website is its page here, at /pause-anything/. Mac only.
  'pause-anything': {
    slug: 'pause-anything', name: 'Pause Anything', v: 'pa', domain: 'hollowbit.dev/pause-anything', page: true, own: true,
    site: 'https://hollowbit.dev/pause-anything/', repo: 'hollowbit-dev/pause-anything',
    imgs: [['pause-anything-fnaf.webp', 1600, 1000], ['pause-anything-fnaf-shatter.webp', 1600, 1000], ['pause-anything-settings.webp', 1600, 1000]],
    fallback: { tag: 'v1.0.0', assets: ['PauseAnything-1.0.0-mac-arm64.dmg', 'PauseAnything-1.0.0-mac-x64.dmg'] },
  },
  // Melodyshaper's only website is its page here, at /melodyshaper/, like Startshaper.
  melodyshaper: {
    slug: 'melodyshaper', name: 'Melodyshaper', v: 'ms', domain: 'hollowbit.dev/melodyshaper', page: true, own: true,
    site: 'https://hollowbit.dev/melodyshaper/', repo: 'hollowbit-dev/melodyshaper',
    imgs: [['melodyshaper-app.webp', 2560, 1628], ['melodyshaper-chords.webp', 2560, 1628], ['melodyshaper-song.webp', 2560, 1628]],
    fallback: { tag: 'v1.0.0', assets: ['Melodyshaper-1.0.0-mac-arm64.dmg', 'Melodyshaper-1.0.0-mac-x64.dmg', 'Melodyshaper-Setup-1.0.0-win-x64.exe'] },
  },
  // Clipshaper's website lives on this domain at /clipshaper/ (English only for now), with a web version at /clipshaper/try/.
  clipshaper: {
    slug: 'clipshaper', name: 'Clipshaper', v: 'cl', domain: 'hollowbit.dev/clipshaper', page: false, enOnly: true,
    site: 'https://hollowbit.dev/clipshaper/', repo: 'hollowbit-dev/clipshaper', web: 'https://hollowbit.dev/clipshaper/try/',
    fallback: { tag: 'v1.0.0', assets: ['Clipshaper-1.0.0-mac-arm64.dmg', 'Clipshaper-Setup-1.0.0-win-x64.exe'] },
  },
  // Writeshaper's website also lives on this domain, at /writeshaper/.
  writeshaper: {
    slug: 'writeshaper', name: 'Writeshaper', v: 'ws', domain: 'hollowbit.dev/writeshaper', page: false,
    site: 'https://hollowbit.dev/writeshaper/', repo: 'hollowbit-dev/writeshaper',
    fallback: { tag: 'v1.0.0', assets: ['Writeshaper-1.0.0-mac-arm64.dmg', 'Writeshaper-1.0.0-mac-x64.dmg', 'Writeshaper-Setup-1.0.0-win-x64.exe'] },
  },
};
const ORDER = ['pause-anything', 'dropexe', 'melodyshaper', 'moveshaper', 'clipshaper', 'fileshaper', 'captionshaper', 'diskshaper', 'writeshaper', 'startshaper', 'lightshaper'];
// The collection on the home page and the Apps menu group the apps by what they're for.
const GROUPS = [['play', ['pause-anything', 'dropexe']], ['create', ['melodyshaper', 'clipshaper', 'captionshaper', 'lightshaper']], ['work', ['writeshaper', 'fileshaper']], ['care', ['moveshaper', 'diskshaper', 'startshaper']]];
const GROUP_OF = Object.fromEntries(GROUPS.flatMap(([g, ks]) => ks.map((k) => [k, g])));
const COLL = {
  en: { all: 'All', play: 'Games', create: 'Create', work: 'Work', care: 'Computer care', h: 'Apps', p: 'Nine free apps for Mac and Windows. Pick the one you need, or get them all.', open: 'Open', web: 'Also in your browser', demosH: 'See them work', demosP: 'Live demos of the real apps. Pick one.' },
  es: { all: 'Todas', play: 'Juegos', create: 'Crear', work: 'Trabajo', care: 'Cuidado del equipo', h: 'Apps', p: 'Nueve apps gratis para Mac y Windows. Elige la que necesites, o llévatelas todas.', open: 'Abrir', web: 'También en el navegador', demosH: 'Míralas en acción', demosP: 'Demos en vivo de las apps reales. Elige una.' },
  fr: { all: 'Toutes', play: 'Jeux', create: 'Créer', work: 'Travail', care: 'Entretien du PC', h: 'Applis', p: 'Neuf applis gratuites pour Mac et Windows. Prenez celle qu’il vous faut, ou toutes.', open: 'Ouvrir', web: 'Aussi dans le navigateur', demosH: 'Voyez-les à l’œuvre', demosP: 'Démos en direct des vraies applis. Choisissez-en une.' },
  de: { all: 'Alle', play: 'Spiele', create: 'Erstellen', work: 'Arbeit', care: 'PC-Pflege', h: 'Apps', p: 'Neun kostenlose Apps für Mac und Windows. Nimm die, die du brauchst, oder alle.', open: 'Öffnen', web: 'Auch im Browser', demosH: 'So arbeiten sie', demosP: 'Live-Demos der echten Apps. Wähl eine aus.' },
  ru: { all: 'Все', play: 'Игры', create: 'Создание', work: 'Работа', care: 'Уход за ПК', h: 'Приложения', p: 'Девять бесплатных приложений для Mac и Windows. Возьмите нужное — или все сразу.', open: 'Открыть', web: 'Есть и в браузере', demosH: 'Посмотрите в деле', demosP: 'Живые демо настоящих приложений. Выберите любое.' },
  zh: { all: '全部', play: '游戏', create: '创作', work: '工作', care: '电脑维护', h: '应用', p: '九款适用于 Mac 和 Windows 的免费应用。按需挑选，或者全部拿走。', open: '打开', web: '也能在浏览器中使用', demosH: '看看它们怎么工作', demosP: '真实应用的实时演示，任选一个。' },
};
const coll = (L) => COLL[L.lang] || COLL.en;
// Screenshot sizes for the home page cards.
const SHOT = { clipshaper: [1600, 1018], fileshaper: [1600, 1018], captionshaper: [1600, 1018], diskshaper: [1600, 1025], writeshaper: [1600, 1085], startshaper: [1600, 1018], lightshaper: [2560, 1628], moveshaper: [2560, 1628], melodyshaper: [2560, 1628], dropexe: [2560, 1600], 'pause-anything': [1600, 1000] };

for (const p of Object.values(P)) {
  let rel = p.fallback;
  try {
    const r = await fetch(`https://api.github.com/repos/${p.repo}/releases/latest`, { headers: { 'User-Agent': 'site-build', ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}) } });
    if (r.ok) { const j = await r.json(); rel = { tag: j.tag_name, assets: j.assets.map((a) => a.name), date: j.published_at }; }
  } catch { /* offline: use fallback */ }
  if (rel === p.fallback) console.warn(`WARNING: ${p.name}: GitHub API unavailable, using fallback ${p.fallback.tag}. Set GITHUB_TOKEN=$(gh auth token) and rebuild before publishing.`);
  const dl = (name) => `https://github.com/${p.repo}/releases/latest/download/${name}`;
  const find = (re) => rel.assets.find((a) => re.test(a));
  p.version = rel.tag.replace(/^v/, '');
  p.date = rel.date || '';
  p.mac = find(/mac-arm64\.dmg$/) && dl(find(/mac-arm64\.dmg$/));
  p.macIntel = find(/mac-x64\.dmg$/) && dl(find(/mac-x64\.dmg$/));
  p.win = find(/win-x64\.exe$/) && dl(find(/win-x64\.exe$/));
  p.releases = `https://github.com/${p.repo}/releases`;
  p.issues = `https://github.com/${p.repo}/issues/new`;
  p.source = `https://github.com/${p.repo}`;
  p.plat = p.mac && p.win ? 'both' : p.mac ? 'mac' : 'win';
}
// Each product site has the same languages, at /<lang>/ (English at the root).
const siteIn = (p, lang) => p.site + (lang === 'en' || p.enOnly ? '' : `${lang}/`);
const changelog = (p, lang) => (p.own ? p.releases : `${siteIn(p, lang)}changelog.html`);
const CL = P.clipshaper, FS = P.fileshaper, CS = P.captionshaper, DS = P.diskshaper, WS = P.writeshaper, SS = P.startshaper, LS = P.lightshaper, MV = P.moveshaper, MS = P.melodyshaper, DX = P.dropexe, PA = P['pause-anything'];

/* ---------- icons ---------- */
const GH = 'M8 .2a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.71 1.23 1.87.87 2.33.67.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.83-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 .2Z';
const S = (d) => `fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" d="${d}"`;
const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="logo" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M6 2h12a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4Zm9 13.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/></symbol>
  <symbol id="arrow" viewBox="0 0 16 16"><path ${S('M3.5 8h9m0 0L8.5 4m4 4-4 4')}/></symbol>
  <symbol id="out" viewBox="0 0 16 16"><path ${S('M5 11 11 5m0 0H6m5 0v5')}/></symbol>
  <symbol id="down" viewBox="0 0 16 16"><path ${S('M8 2.5v8m0 0 3.5-3.5M8 10.5 4.5 7M3 13.5h10')}/></symbol>
  <symbol id="check" viewBox="0 0 16 16"><path ${S('m3.5 8.5 3 3 6-7')}/></symbol>
  <symbol id="copy" viewBox="0 0 16 16"><path ${S('M5.5 5.5V3.75c0-.69.56-1.25 1.25-1.25h5.5c.69 0 1.25.56 1.25 1.25v5.5c0 .69-.56 1.25-1.25 1.25H10.5M3.75 5.5h5.5c.69 0 1.25.56 1.25 1.25v5.5c0 .69-.56 1.25-1.25 1.25h-5.5c-.69 0-1.25-.56-1.25-1.25v-5.5c0-.69.56-1.25 1.25-1.25Z')}/></symbol>
  <symbol id="mail" viewBox="0 0 16 16"><path ${S('M2.5 4.5h11v7.5h-11zM2.5 4.75 8 9l5.5-4.25')}/></symbol>
  <symbol id="bug" viewBox="0 0 16 16"><path ${S('M5.5 5.5a2.5 2.5 0 0 1 5 0M4.5 6.5h7v3.5a3.5 3.5 0 0 1-7 0V6.5ZM2.5 8.5h2m7 0h2M3 5l1.5 1.5M13 5l-1.5 1.5M3 13l1.6-1.4M13 13l-1.6-1.4M8 6.5v7')}/></symbol>
  <symbol id="spark" viewBox="0 0 16 16"><path ${S('M8 2v3m0 6v3m6-6h-3M5 8H2m10.2-4.2-2.1 2.1M5.9 10.1l-2.1 2.1m8.4 0-2.1-2.1M5.9 5.9 3.8 3.8')}/></symbol>
  <symbol id="heart" viewBox="0 0 16 16"><path fill="currentColor" d="M8 14s-5.5-3.3-5.5-7.3A3.2 3.2 0 0 1 8 4.5a3.2 3.2 0 0 1 5.5 2.2C13.5 10.7 8 14 8 14Z"/></symbol>
  <symbol id="star" viewBox="0 0 16 16"><path ${S('m8 2 1.8 3.8 4.2.5-3.1 2.9.8 4.1L8 11.3l-3.7 2 .8-4.1L2 6.3l4.2-.5L8 2Z')}/></symbol>
  <symbol id="share" viewBox="0 0 16 16"><path ${S('M8 10V2.5m0 0L5 5.5m3-3 3 3M3.5 8.5v4a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1v-4')}/></symbol>
  <symbol id="cup" viewBox="0 0 16 16"><path ${S('M2.5 5.5h8v4a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3v-4Zm8 1h1a1.75 1.75 0 0 1 0 3.5h-1M5 2.5v1.2m2.5-1.2v1.2')}/></symbol>
  <symbol id="globe" viewBox="0 0 16 16"><path ${S('M8 1.75a6.25 6.25 0 1 0 0 12.5A6.25 6.25 0 0 0 8 1.75ZM1.75 8h12.5M8 1.75c1.7 1.7 2.5 3.8 2.5 6.25S9.7 12.55 8 14.25C6.3 12.55 5.5 10.45 5.5 8S6.3 3.45 8 1.75Z')}/></symbol>
  <symbol id="gh" viewBox="0 0 16 16"><path fill="currentColor" d="${GH}"/></symbol>
  <symbol id="apple" viewBox="0 0 16 16"><path fill="currentColor" d="M11.24 8.5c-.02-1.63 1.33-2.41 1.39-2.45-.76-1.11-1.94-1.26-2.36-1.28-1-.1-1.96.59-2.47.59-.51 0-1.29-.58-2.12-.56-1.09.02-2.1.64-2.66 1.61-1.14 1.97-.29 4.89.82 6.49.54.78 1.19 1.66 2.03 1.63.82-.03 1.13-.53 2.12-.53.99 0 1.27.53 2.13.51.88-.01 1.44-.8 1.98-1.58.62-.9.88-1.78.89-1.83-.02-.01-1.71-.66-1.73-2.6Zm-1.62-4.8c.45-.55.76-1.31.67-2.07-.65.03-1.44.43-1.91.98-.42.48-.79 1.26-.69 2 .73.06 1.47-.37 1.93-.91Z"/></symbol>
  <symbol id="windows" viewBox="0 0 16 16"><path fill="currentColor" d="M1.5 3.2 6.8 2.5v5H1.5V3.2Zm6.1-.8 6.9-.9v6H7.6V2.4ZM1.5 8.3h5.3v5.2l-5.3-.7V8.3Zm6.1 0h6.9v6.2l-6.9-.9V8.3Z"/></symbol>
  <symbol id="i-upload" viewBox="0 0 32 32"><path ${S('M16 21V9m0 0-5 5m5-5 5 5M6 26h20M4 4l24 24')}/></symbol>
  <symbol id="i-ads" viewBox="0 0 32 32"><path ${S('M5 8h22v16H5zM11 19l2.5-7 2.5 7m-4.2-2h3.4M19 12h2.5a3.5 3.5 0 0 1 0 7H19v-7ZM4 4l24 24')}/></symbol>
  <symbol id="i-account" viewBox="0 0 32 32"><path ${S('M16 16a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm-9 11a9 9 0 0 1 18 0M4 4l24 24')}/></symbol>
  <symbol id="i-track" viewBox="0 0 32 32"><path ${S('M3 16s5-8 13-8 13 8 13 8-5 8-13 8S3 16 3 16Zm13 4a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 4l24 24')}/></symbol>
  <symbol id="i-wifi" viewBox="0 0 32 32"><path ${S('M5 13a16 16 0 0 1 22 0M9 17.5a10 10 0 0 1 14 0M13 22a4.5 4.5 0 0 1 6 0M16 26h.01M4 4l24 24')}/></symbol>
  <symbol id="i-code" viewBox="0 0 32 32"><path ${S('m11 10-6 6 6 6m10-12 6 6-6 6M18.5 7l-5 18')}/></symbol>
</svg>`;
const ic = (id, cls = '') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;


// Stylesheet version, so browsers fetch the new CSS after every change.
const CSSV = (await import('node:crypto')).createHash('md5').update(readFileSync(resolve(root, 'site/main.css'), 'utf8') + (readFileSync(resolve(root, 'site/demo.css'), 'utf8') + hyCss + lbCss)).digest('hex').slice(0, 8);
const JSV = (await import('node:crypto')).createHash('md5').update(readFileSync(resolve(root, 'assets/site.js'), 'utf8')).digest('hex').slice(0, 8);
/* ---------- socials ---------- */
const SOCIALS = [
  ['X', 'https://x.com/hollowbitstudio', '<path fill="currentColor" d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z"/>'],
  ['YouTube', 'https://www.youtube.com/@hollowbitstudio', '<path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15.1V8.9l5.8 3.1-5.8 3.1Z"/>'],
  ['TikTok', 'https://www.tiktok.com/@hollowbitstudio', '<path fill="currentColor" d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2-2.8V9.1a6.3 6.3 0 1 0 5.4 6.3V8.6a8 8 0 0 0 4.6 1.5V6.7a4.6 4.6 0 0 1-4.6-4.7Z"/>'],
  ['Instagram', 'https://www.instagram.com/hollowbitstudio', '<path fill="currentColor" d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2Zm0 4.7a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2Zm0 8.4a3.3 3.3 0 1 1 0-6.6 3.3 3.3 0 0 1 0 6.6Zm5.3-9.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z"/>'],
  ['Reddit', 'https://www.reddit.com/user/hollowbitstudio', '<path fill="currentColor" d="M22 12.1a2.2 2.2 0 0 0-3.7-1.6 10.8 10.8 0 0 0-5.8-1.8l1-4.6 3.2.7a1.6 1.6 0 1 0 .2-1l-3.6-.8a.5.5 0 0 0-.6.4l-1.1 5.3a10.8 10.8 0 0 0-5.9 1.8A2.2 2.2 0 1 0 3.3 14a4.3 4.3 0 0 0 0 .7c0 3.4 3.9 6.1 8.7 6.1s8.7-2.7 8.7-6.1a4.3 4.3 0 0 0 0-.7 2.2 2.2 0 0 0 1.3-1.9ZM7 13.7a1.6 1.6 0 1 1 1.6 1.6A1.6 1.6 0 0 1 7 13.7Zm9 4.2a5.8 5.8 0 0 1-4 1.2 5.8 5.8 0 0 1-4-1.2.4.4 0 0 1 .6-.6 5 5 0 0 0 3.4 1 5 5 0 0 0 3.4-1 .4.4 0 1 1 .6.6Zm-.4-2.6a1.6 1.6 0 1 1 1.6-1.6 1.6 1.6 0 0 1-1.6 1.6Z"/>'],
  ['Discord', 'https://discord.gg/ENSTjVpJj8', '<path fill="currentColor" d="M20.3 4.4a19.8 19.8 0 0 0-4.9-1.5l-.6 1.3a18.4 18.4 0 0 0-5.5 0L8.7 2.9a19.7 19.7 0 0 0-4.9 1.5C.7 9-.2 13.6.1 18.1a19.9 19.9 0 0 0 6 3l1.3-2a12.9 12.9 0 0 1-1.9-.9l.4-.3a14.2 14.2 0 0 0 12.1 0l.4.3c-.6.4-1.2.7-1.9.9l1.2 2a19.8 19.8 0 0 0 6-3c.5-5.2-.8-9.7-3.5-13.7ZM8 15.3c-1.2 0-2.2-1.1-2.2-2.4S6.8 10.5 8 10.5s2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Zm8 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Z"/>'],
  ['GitHub', 'https://github.com/hollowbit-dev', `<path fill="currentColor" transform="scale(1.5)" d="${GH}"/>`],
];
const socials = (cls = '') => `<div class="socials ${cls}">${SOCIALS.map(([n, u, d]) => `<a href="${u}" aria-label="${n}" title="${n}" rel="me noopener"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">${d}</svg></a>`).join('')}</div>`;
const socialIcon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${SOCIALS.find((x) => x[0] === n)[2]}</svg>`;
/* ---------- shell ---------- */
// Paths are written root-absolute for the page's language (/es/about/), then made relative at write time.
const pre = (L) => (L.lang === 'en' ? '' : `/${L.lang}`);
const navItems = (L) => [
  [siteIn(CL, L.lang), 'Clipshaper', 'clipshaper'], [siteIn(FS, L.lang), 'Fileshaper', 'fileshaper'], [siteIn(CS, L.lang), 'Captionshaper', 'captionshaper'], [siteIn(DS, L.lang), 'Diskshaper', 'diskshaper'], [siteIn(WS, L.lang), 'Writeshaper', 'writeshaper'], [`${pre(L)}/startshaper/`, 'Startshaper', 'startshaper'], [`${pre(L)}/lightshaper/`, 'Lightshaper', 'lightshaper'], [`${pre(L)}/moveshaper/`, 'Moveshaper', 'moveshaper'], [`${pre(L)}/melodyshaper/`, 'Melodyshaper', 'melodyshaper'], [`${pre(L)}/dropexe/`, 'DropExe', 'dropexe'], [`${pre(L)}/pause-anything/`, 'Pause Anything', 'pause-anything'],
  [`${pre(L)}/download/`, L.nav.download, 'download'], [`${pre(L)}/about/`, L.nav.about, 'about'], ['/services/', L.nav.services, 'services'], [`${pre(L)}/contact/`, L.nav.contact, 'contact'], [`${pre(L)}/donate/`, L.nav.donate, 'donate'],
];
const APPS_LABEL = { en: 'Apps', es: 'Apps', fr: 'Apps', de: 'Apps', ru: 'Приложения', zh: '应用' };
const FILM_LABEL = { en: 'Watch the film', es: 'Ver el vídeo', fr: 'Voir le film', de: 'Film ansehen', ru: 'Смотреть видео', zh: '观看短片' };
// Tillbar is paid and separate: linked from the menu and home page, never mixed into the free list.
const TILLBAR_URL = 'https://hollowbit.dev/tillbar/';
const TILLBAR = {
  en: { group: 'Paid, separate', kind: 'Revenue in your menu bar, $9', h: 'Also from Hollowbit, paid', blurb: 'See your Stripe sales next to the clock on your Mac. $9 once. It’s separate from the free apps, and none of them need it.' },
  es: { group: 'De pago, aparte', kind: 'Ingresos en la barra de menús, 9 $', h: 'También de Hollowbit, de pago', blurb: 'Tus ventas de Stripe junto al reloj de tu Mac. 9 $, un solo pago. Es independiente de las apps gratis y ninguna la necesita.' },
  fr: { group: 'Payant, à part', kind: 'Revenus dans la barre des menus, 9 $', h: 'Aussi par Hollowbit, payant', blurb: 'Vos ventes Stripe à côté de l’horloge de votre Mac. 9 $, une seule fois. Indépendant des apps gratuites, qui n’en ont pas besoin.' },
  de: { group: 'Kostenpflichtig, separat', kind: 'Umsatz in der Menüleiste, 9 $', h: 'Auch von Hollowbit, kostenpflichtig', blurb: 'Deine Stripe-Verkäufe neben der Uhr auf deinem Mac. Einmalig 9 $. Getrennt von den kostenlosen Apps, und keine davon braucht es.' },
  ru: { group: 'Платно, отдельно', kind: 'Доход в строке меню, 9 $', h: 'Тоже от Hollowbit, платно', blurb: 'Продажи Stripe рядом с часами на Mac. 9 $ один раз. Отдельно от бесплатных приложений, и ни одному из них оно не нужно.' },
  zh: { group: '付费，独立', kind: '菜单栏中的收入，9 美元', h: '同样来自 Hollowbit（付费）', blurb: '在 Mac 时钟旁查看 Stripe 销售额。一次付费 9 美元。与免费应用相互独立，免费应用都不需要它。' },
};
const APP_KEYS = ['clipshaper', 'fileshaper', 'captionshaper', 'diskshaper', 'writeshaper', 'startshaper', 'lightshaper', 'moveshaper', 'melodyshaper', 'dropexe', 'pause-anything'];
const cap1 = (x) => x.charAt(0).toUpperCase() + x.slice(1);
const topNav = (L, key) => {
  const apps = navItems(L).slice(0, APP_KEYS.length), rest = [['/holloby/', 'Holloby', 'holloby'], [`${pre(L)}/labs/`, 'Labs', 'labs'],[`${pre(L)}/about/`, L.nav.about, 'about'], ['/services/', L.nav.services, 'services'], [`${pre(L)}/donate/`, L.nav.donate, 'donate']];
  const onApp = APP_KEYS.includes(key);
  const link = ([h, l, k]) => `<a${k === 'holloby' ? ' class="nav-hy"' : ''} href="${h}"${k === key ? ' aria-current="page"' : ''}>${k === key ? '<span class="nav-pill"></span>' : ''}<span class="nav-label">${esc(l)}</span></a>`;
  const item = ([h, l, k]) => `<a class="apps-item" href="${h}"${k === key ? ' aria-current="page"' : ''}><img src="/assets/img/${k}-icon.png" width="36" height="36" alt=""><span><b>${l}</b><small>${esc(cap1(L.products[k].kind))}</small></span></a>`;
  const byKey = Object.fromEntries(apps.map((a) => [a[2], a]));
  const menu = GROUPS.map(([g, ks]) => `<div class="apps-group"><span class="apps-gh">${esc(coll(L)[g])}</span>${ks.map((k) => item(byKey[k])).join('')}</div>`).join('') + `<div class="apps-group apps-paid"><span class="apps-gh">${TILLBAR[L.lang].group}</span><a class="apps-item" href="${TILLBAR_URL}"><img src="/assets/img/tillbar-icon.png" width="36" height="36" alt=""><span><b>Tillbar</b><small>${TILLBAR[L.lang].kind}</small></span></a></div>`;
  return `<div class="apps" data-apps><button class="apps-btn" type="button" aria-expanded="false" aria-haspopup="true"${onApp ? ' aria-current="page"' : ''}>${onApp ? '<span class="nav-pill"></span>' : ''}<span class="nav-label">${esc(APPS_LABEL[L.lang] || 'Apps')}</span><svg class="apps-caret" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="apps-menu">${menu}</div></div>` + rest.map(link).join('');
};

// Share cards: every page gets its own 1200x630 image per language, rendered by scripts/og.mjs from site/og.json.
const OG = [];
const OG_COLOR = { fs: '#f26a1b', cs: '#c6ff3d', ds: '#5b9dff', ws: '#f9457f', ss: '#ff8f4d', ls: '#a98bff', mv: '#2dd4bf', studio: '#a07cff' };
function page(L, { path, key = '', title, desc, body, cls = '', og, enOnly = false, ld = null }) {
  const t = L;
  const ogFile = og ? `assets/img/og/${L.lang}/${og.id}.png` : 'assets/img/og/en/home.png';
  if (og) OG.push({ file: ogFile, lang: L.lang, ...og });
  // Discord and X cache images by URL, so the address changes whenever the picture does.
  let ogV = '';
  try { ogV = '?v=' + createHash('md5').update(readFileSync(resolve(root, ogFile))).digest('hex').slice(0, 8); } catch {}
  const ogUrl = `${ORIGIN}/${ogFile}${ogV}`;
  const ogAlt = og ? [og.h, og.sub].filter(Boolean).join(' ') : title;
  const NAV = navItems(L);
  const nav = topNav(L, key);
  const sheet = [[`${pre(L)}/`, t.nav.home, 'home'], ['/holloby/', 'Holloby', 'holloby'], [`${pre(L)}/labs/`, 'Hollowbit Labs', 'labs'], ...NAV.slice(0, APP_KEYS.length), [TILLBAR_URL, 'Tillbar ($9)', 'tillbar'], ...NAV.slice(APP_KEYS.length)].map(([h, l, k], i) => `<a href="${h}" style="--i:${i}"${k === key ? ' aria-current="page"' : ''}>${esc(l)}</a>`).join('');
  const url = (code) => `${ORIGIN}${code === 'en' ? '' : `/${code}`}${path}`;
  const alt = enOnly ? '' : path ? `${LANGS.map((l) => `<link rel="alternate" hreflang="${l.html}" href="${url(l.lang)}">`).join('\n')}\n<link rel="alternate" hreflang="x-default" href="${url('en')}">` : '';
  const langMenu = `<details class="lang"><summary aria-label="${esc(t.nav.language)}">${ic('globe')}<span>${L.lang.toUpperCase()}</span></summary><div class="lang-menu">${LANGS.map((l) => `<a href="${l.lang === 'en' ? '' : `/${l.lang}`}${enOnly && l.lang !== 'en' ? '/' : path ?? '/'}" hreflang="${l.html}" lang="${l.html}" data-set-lang="${l.lang}"${l.lang === L.lang ? ' aria-current="true"' : ''}>${l.name}</a>`).join('')}</div></details>`;
  return `<!doctype html>
<html lang="${L.html}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${path ? `<link rel="canonical" href="${url(L.lang)}">\n${alt}` : '<meta name="robots" content="noindex">'}
<meta name="theme-color" content="${OG_COLOR[og?.v || 'studio']}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Hollowbit Studio">
${path ? `<meta property="og:url" content="${url(L.lang)}">` : ''}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:locale" content="${L.html.replace('-', '_')}">
<meta property="og:image" content="${ogUrl}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@hollowbitstudio">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${ogUrl}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="stylesheet" href="/assets/style.css?v=${CSSV}">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Hollowbit Studio","alternateName":"Hollowbit","url":"https://hollowbit.dev/","logo":"https://hollowbit.dev/favicon.png","founder":{"@type":"Person","name":"Elvis Zygmanta"},"email":"hollowbitstudio@gmail.com","description":"Independent software studio making simple apps for Mac and Windows: free, open-source apps that run on your own computer, the paid Mac app Tillbar, and websites and custom software for businesses.","makesOffer":[{"@type":"Offer","itemOffered":{"@type":"SoftwareApplication","name":"Tillbar","url":"https://hollowbit.dev/tillbar/","applicationCategory":"BusinessApplication","operatingSystem":"macOS"}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Websites and custom software for businesses","url":"https://hollowbit.dev/services/"}}],"sameAs":["https://github.com/hollowbit-dev","https://discord.gg/ENSTjVpJj8","https://ko-fi.com/hollowbit","https://x.com/hollowbitstudio","https://www.youtube.com/@hollowbitstudio","https://www.tiktok.com/@hollowbitstudio","https://www.instagram.com/hollowbitstudio","https://www.reddit.com/user/hollowbitstudio","${LABS_IG}","${LABS_YT}","https://hollowbit.dev/fileshaper/","https://hollowbit.dev/captionshaper/","https://hollowbit.dev/diskshaper/","https://hollowbit.dev/writeshaper/","https://hollowbit.dev/startshaper/","https://hollowbit.dev/lightshaper/","https://hollowbit.dev/clipshaper/","https://hollowbit.dev/moveshaper/","https://hollowbit.dev/melodyshaper/","https://hollowbit.dev/dropexe/","https://fuseduo.com/"]}</script>
${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>\n` : ''}<script>(function(d,u){d.classList.add('js');d.dataset.os=/Windows/.test(u)?'win':/Macintosh/.test(u)?'mac':'other'})(document.documentElement,navigator.userAgent);window.HB=${JSON.stringify({ lang: L.lang, langs: CODES, copied: t.contact.copied, osNote: t.download.note, enOnly })}</script>
</head>
<body class="${cls}">
<div class="wash" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<a class="skip" href="#main">${esc(t.nav.skip)}</a>
${sprite}
<header class="nav" data-nav>
  <div class="nav-in">
    <a class="brand" href="${pre(L)}/" aria-label="Hollowbit">${ic('logo', 'logo')}<span>Hollowbit</span></a>
    <nav class="nav-links" aria-label="${esc(t.nav.main)}">${nav}</nav>
    <div class="nav-end">
      ${langMenu}
      <a class="btn btn-ghost btn-sm nav-give" href="${pre(L)}/donate/"${key === 'donate' ? ' aria-current="page"' : ''}>${esc(t.nav.donate)}</a>
      <a class="btn btn-primary btn-sm nav-dl" href="${pre(L)}/download/">${ic('down')}${esc(t.nav.download)}</a>
      <button class="nav-menu" type="button" aria-expanded="false" aria-controls="sheet" aria-label="${esc(t.nav.menu)}"><span></span><span></span></button>
    </div>
  </div>
  <div class="sheet" id="sheet"><nav aria-label="${esc(t.nav.mobile)}">${sheet}</nav></div>
</header>
<main id="main">
${body}
</main>
<footer class="foot">
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">
        <a class="brand" href="${pre(L)}/" aria-label="Hollowbit">${ic('logo', 'logo')}<span>Hollowbit</span></a>
        <p>${esc(t.footer.about)}</p>
        <a class="foot-mail" data-email-link href="${pre(L)}/contact/">${ic('mail')}<span data-email>${esc(t.footer.contact)}</span></a>
        ${socials()}
      </div>
      <nav aria-label="${esc(t.footer.products)}"><h2>${esc(t.footer.products)}</h2><a href="${siteIn(CL, L.lang)}">Clipshaper</a><a href="${siteIn(FS, L.lang)}">Fileshaper</a><a href="${siteIn(CS, L.lang)}">Captionshaper</a><a href="${siteIn(DS, L.lang)}">Diskshaper</a><a href="${siteIn(WS, L.lang)}">Writeshaper</a><a href="${pre(L)}/startshaper/">Startshaper</a><a href="${pre(L)}/lightshaper/">Lightshaper</a><a href="${pre(L)}/moveshaper/">Moveshaper</a><a href="${pre(L)}/melodyshaper/">Melodyshaper</a><a href="${pre(L)}/dropexe/">DropExe</a><a href="${pre(L)}/pause-anything/">Pause Anything</a><a href="${pre(L)}/download/">${esc(t.nav.download)}</a></nav>
      <nav aria-label="${esc(t.footer.studio)}"><h2>${esc(t.footer.studio)}</h2><a href="${pre(L)}/about/">${esc(t.nav.about)}</a><a href="/holloby/">Holloby</a><a href="${pre(L)}/labs/">Hollowbit Labs</a><a href="/work/">${esc(t.footer.work || 'Case studies')}</a><a href="/services/">Services</a><a href="/press/">Press kit</a><a href="https://fuseduo.com/">Fuseduo</a><a href="https://hollowbit.dev/tillbar/">Tillbar ($9)</a><a href="${pre(L)}/contact/">${esc(t.nav.contact)}</a><a href="${pre(L)}/donate/">${esc(t.nav.donate)}</a><a href="${pre(L)}/privacy/">${esc(t.footer.privacy)}</a><a href="/sitemap/">Sitemap</a></nav>
      <nav aria-label="${esc(t.footer.elsewhere)}"><h2>${esc(t.footer.elsewhere)}</h2><a href="https://github.com/hollowbit-dev">GitHub</a><a href="https://discord.gg/ENSTjVpJj8">Discord</a><a href="https://mendrail.com/check">Mendrail</a><a href="https://ko-fi.com/hollowbit">Ko-fi</a><a href="${LABS_IG}">Labs on Instagram</a><a href="${LABS_YT}">Labs on YouTube</a></nav>
    </div>
    <div class="foot-bottom"><span>© 2026 Hollowbit Studio · Elvis Zygmanta</span><span>${esc(t.footer.note)}</span></div>
  </div>
  <div class="foot-word" aria-hidden="true"><span>Hollowbit</span></div>
</footer>
<script src="/assets/site.js?v=${JSV}" defer></script>
</body>
</html>
`;
}

/* ---------- pieces ---------- */
const plats = (L, p) => L.product.plats[p.plat];
const dlButtons = (L, p, { dark = false, site = false } = {}) => {
  const cls = dark ? 'btn-dark' : 'btn-primary';
  const b = [];
  if (p.mac) b.push(`<a class="btn ${cls} btn-lg dl-btn" data-os-btn="mac" href="${p.mac}">${ic('apple')}<span>${esc(L.common.dlMac)}</span></a>`);
  if (p.win) b.push(`<a class="btn ${cls} btn-lg dl-btn" data-os-btn="win" href="${p.win}">${ic('windows')}<span>${esc(L.common.dlWin)}</span></a>`);
  if (site) b.push(`<a class="btn btn-ghost btn-lg site-btn" href="${siteIn(p, L.lang)}">${esc(fill(L.common.visit, { domain: p.domain }))} ${ic('out')}</a>`);
  return `<div class="dl-row">${b.join('')}</div>`;
};

const fsDemo = (L) => `<div class="demo demo-fs" id="demo-fs" role="tabpanel" aria-labelledby="tab-fs">
  <p class="sr-only">${esc(L.home.srFs)}</p>
  <div class="win" aria-hidden="true">
    <aside class="fs-side">
      <div class="tl"><i></i><i></i><i></i></div>
      <div class="fs-brand"><img src="/assets/img/fileshaper-icon.png" alt=""><div><b>Fileshaper</b><small>by Hollowbit Studio</small></div></div>
      <div class="fs-search">Search actions <kbd>⌘K</kbd></div>
      <div class="fs-nav"><span class="on">Home</span><em>Tools</em><span>Video <small>2</small></span><span>Images <small>4</small></span><span>PDF</span><span>Audio <small>1</small></span></div>
      <div class="fs-offline"><i></i>Offline. Nothing is uploaded.</div>
    </aside>
    <div class="fs-main">
      <div class="fs-q">What do you want to do?</div>
      <div class="fs-field"><svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="m10.5 10.5 3 3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg><span class="fs-typed"></span><span class="caret"></span><span class="fs-ph">Compress a video, convert a photo, sign a PDF…</span></div>
      <ul class="fs-list">
        <li data-k="compress video for discord"><b>Compress a video for Discord</b><span>under 10 MB</span><em>Video</em></li>
        <li data-k="convert iphone photos to jpg"><b>Convert iPhone photos to JPG</b><span>HEIC to JPG</span><em>Images</em></li>
        <li data-k="sign a pdf"><b>Sign a PDF</b><span>draw or type a signature</span><em>PDF</em></li>
        <li data-k="merge pdfs"><b>Merge PDFs</b><span>combine files</span><em>PDF</em></li>
        <li data-k="make a gif from a video"><b>Make a GIF from a video</b><span>2–6 seconds</span><em>Video</em></li>
      </ul>
      <div class="fs-job">
        <div class="fs-file"><span class="ext">MP4</span><div><b>beach-day.mp4</b><small class="fs-status">Encoding, pass 1 of 2</small></div><span class="fs-size">214 MB</span></div>
        <div class="fs-bar"><i></i></div>
        <div class="fs-done">${ic('check')}<span><b>214 MB → 9.6 MB</b> · fits Discord's 10 MB limit</span></div>
      </div>
      <div class="fs-recent">
        <em>Recent</em>
        <div class="fs-r"><span class="ext">MP3</span><div><b>Voice memo 12-normalized.mp3</b><small>1.1 MB → 704 KB · −40%</small></div><span>just now</span></div>
        <div class="fs-r"><span class="ext">JPG</span><div><b>IMG_4822.jpg</b><small>HEIC → JPG · 103 KB</small></div><span>2 min ago</span></div>
        <div class="fs-r"><span class="ext">PDF</span><div><b>Lease-signed.pdf</b><small>Signed · 3 pages</small></div><span>today</span></div>
      </div>
    </div>
  </div>
</div>`;

const csDemo = (L) => `<div class="demo demo-cs" id="demo-cs" role="tabpanel" aria-labelledby="tab-cs">
  <p class="sr-only">${esc(L.home.srCs)}</p>
  <div class="win" aria-hidden="true">
    <div class="cs-top"><div class="tl"><i></i><i></i><i></i></div><b>beach-day.mp4</b><span>0:38 · English</span><span class="cs-grow"></span><span class="cs-saved">Saved</span><span class="cs-export">Export</span></div>
    <div class="cs-body">
      <div class="cs-player"><div class="cs-phone"><div class="cs-video"></div><div class="cs-cap"></div><div class="cs-ui"><i></i><i></i><i></i></div></div></div>
      <div class="cs-side"><div class="cs-tabs"><span class="on">Captions</span><span>Style</span></div><div class="cs-list"></div></div>
    </div>
    <div class="cs-timeline"><span class="cs-play"></span><span class="cs-time">0:12 / 0:38</span><div class="cs-wave"><i class="cs-head"></i></div></div>
  </div>
</div>`;

// Clipshaper demo: a long podcast's timeline is scanned, moments light up with scores and land in the
// clip list, then the 9:16 window follows the speaker and becomes a phone with word-by-word captions.
// The footage is a free Mixkit stock clip (Mixkit Stock Video Free License). The vertical clip and the
// crop path are real Clipshaper output: its face finder and reframing ran on that clip.
const CL_SR = {"en": "Animated demo: Clipshaper scans a 48-minute podcast, picks its best moments with scores, then turns one into a vertical clip that follows the speaker, with captions.", "es": "Demo animada: Clipshaper analiza un pódcast de 48 minutos, elige sus mejores momentos con puntuación y convierte uno en un clip vertical que sigue a quien habla, con subtítulos.", "fr": "Démo animée : Clipshaper parcourt un podcast de 48 minutes, choisit ses meilleurs moments avec une note, puis en fait un clip vertical qui suit la personne qui parle, sous-titré.", "de": "Animierte Demo: Clipshaper durchsucht einen 48-minütigen Podcast, wählt die besten Momente mit Bewertung und macht daraus einen Hochformat-Clip, der der sprechenden Person folgt, mit Untertiteln.", "ru": "Анимированное демо: Clipshaper просматривает 48-минутный подкаст, выбирает лучшие моменты с оценкой и делает из одного вертикальный клип, который следит за говорящим, с субтитрами.", "zh": "动画演示：Clipshaper 浏览一期 48 分钟的播客，挑出带评分的精彩片段，再把其中一段变成镜头跟随说话人、带字幕的竖屏短片。"};
const CL_CLIPS = [['Nobody tells you this part', 10, 17], ['I quit on a Tuesday', 9, 44], ['The one rule I wish I knew', 9, 70], ['Why the first year is hardest', 8, 30]];
const clDemo = (L) => `<div class="demo demo-cl" id="demo-cl" role="tabpanel" aria-labelledby="tab-cl">
  <p class="sr-only">${esc(CL_SR[L.lang] || CL_SR.en)}</p>
  <div class="win" aria-hidden="true">
    <div class="cl-top"><div class="tl"><i></i><i></i><i></i></div><b>podcast-episode-42.mp4</b><span>48:12</span><span class="cl-grow"></span><span class="cl-status"><i></i><em>Finding moments…</em></span><span class="cl-export">Export all</span></div>
    <div class="cl-body">
      <div class="cl-list">${CL_CLIPS.map(([t, s], i) => `<div class="cl-card" data-i="${i}"><div class="cl-th"><img src="/assets/img/cl-t${i + 1}.jpg" width="100" height="178" alt="" loading="lazy"></div><div><small>#${i + 1}</small><b>${t}</b><span class="cl-sc${s >= 10 ? ' hot' : ''}">${s}/10</span></div></div>`).join('')}</div>
      <div class="cl-main">
        <div class="cl-wide" data-keys='[{"t": 0, "cx": 0.2433}, {"t": 0.33, "cx": 0.2431}, {"t": 0.67, "cx": 0.2428}, {"t": 1, "cx": 0.2424}, {"t": 1.33, "cx": 0.2419}, {"t": 1.67, "cx": 0.2411}, {"t": 2, "cx": 0.2401}, {"t": 2.33, "cx": 0.2387}, {"t": 2.67, "cx": 0.2368}, {"t": 3, "cx": 0.2342}, {"t": 3.33, "cx": 0.231}, {"t": 3.67, "cx": 0.227}, {"t": 4, "cx": 0.2223}, {"t": 4.33, "cx": 0.2176}, {"t": 4.67, "cx": 0.2128}, {"t": 5, "cx": 0.2081}, {"t": 5.33, "cx": 0.2037}, {"t": 5.67, "cx": 0.1999}, {"t": 6, "cx": 0.1968}, {"t": 6.33, "cx": 0.1944}, {"t": 6.67, "cx": 0.1925}, {"t": 7, "cx": 0.1912}, {"t": 7.33, "cx": 0.1902}, {"t": 7.67, "cx": 0.1895}, {"t": 8, "cx": 0.189}, {"t": 8.33, "cx": 0.1886}, {"t": 8.67, "cx": 0.1884}, {"t": 9, "cx": 0.1882}, {"t": 9.33, "cx": 0.1881}, {"t": 9.67, "cx": 0.188}, {"t": 10, "cx": 0.188}, {"t": 10.18, "cx": 0.188}]'><video src="/assets/video/cl-wide.mp4" poster="/assets/video/cl-wide.jpg" muted playsinline preload="none"></video><div class="cl-crop"></div></div>
        <div class="cl-phone"><video src="/assets/video/cl-phone.mp4" poster="/assets/video/cl-phone.jpg" muted playsinline preload="none"></video><div class="cl-cap"></div><div class="cl-ui"><i></i><i></i><i></i></div></div>
        <div class="cl-tl"><div class="cl-wave"></div>${CL_CLIPS.map(([, s, at], i) => `<span class="cl-seg" data-i="${i}" style="left:${at}%"><b>${s}</b></span>`).join('')}<i class="cl-head"></i></div>
      </div>
    </div>
  </div>
</div>`;

// Diskshaper demo: categories land, the bar fills, safe ones are moved to the Trash.
const DS_CATS = [['g', 'Shader caches', 7.6, 1], ['c', 'Video editing caches', 37.1, 1], ['g', 'Steam leftovers', 6.1, 1], ['e', 'App caches', 5.2, 1], ['e', 'Old installers', 4.0, 1], ['e', 'Duplicate photos', 2.4, 0], ['g', 'Games you stopped playing', 41.2, 0]];
const dsDemo = (L) => `<div class="demo demo-ds" id="demo-ds" role="tabpanel" aria-labelledby="tab-ds">
  <p class="sr-only">${esc(L.home.srDs)}</p>
  <div class="win" aria-hidden="true">
    <div class="ds-top"><div class="tl"><i></i><i></i><i></i></div><span class="ds-brand"><img src="/assets/img/diskshaper-icon.png" alt="">Diskshaper</span><span class="ds-tabs"><b>Overview</b><span>Everyone</span><span>Gaming</span><span>Video editing</span></span></div>
    <div class="ds-body">
      <div class="ds-head"><div><small>Found</small><div class="ds-big"><span class="ds-found">0</span><em>GB</em></div></div><div class="ds-side"><small>Safe to clean</small><b class="ds-safe">0 GB</b></div></div>
      <div class="ds-bar">${DS_CATS.map(([g, , gb, s], i) => `<i class="ds-${g}${s ? ' s' : ''}" style="--w:${gb}" data-i="${i}"></i>`).join('')}</div>
      <div class="ds-rows">${DS_CATS.map(([g, n, gb, s], i) => `<div class="ds-row" data-i="${i}" data-gb="${gb}"><b class="ds-${g}"></b><span>${n}</span><em class="${s ? 'ok' : 'ck'}">${s ? 'Safe' : 'Check first'}</em><strong>0 GB</strong></div>`).join('')}</div>
      <div class="ds-dock"><span><b class="ds-sel">0 GB</b> selected</span><span class="ds-btn">Move to Trash</span></div>
      <div class="ds-done"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-15"/></svg><b>60 GB</b><span>moved to the Trash</span></div>
    </div>
  </div>
</div>`;

// Writeshaper demo: a sentence in a mail window is selected, the panel opens and fixes it, Replace pastes it back.
const wsDemo = (L) => `<div class="demo demo-ws" id="demo-ws" role="tabpanel" aria-labelledby="tab-ws">
  <p class="sr-only">${esc(L.home.srWs)}</p>
  <div class="win" aria-hidden="true">
    <div class="ws-top"><div class="tl"><i></i><i></i><i></i></div><span>New message</span></div>
    <div class="ws-meta"><div><b>To</b>sarah.lee@company.com</div><div><b>Subject</b>Report</div></div>
    <div class="ws-text"><span class="ws-line"></span></div>
    <div class="ws-keys"><span>⌥</span><span>Space</span></div>
    <div class="ws-panel">
      <div class="ws-glow"></div>
      <div class="ws-card">
        <div class="ws-ph"><img src="/assets/img/writeshaper-icon.png" alt=""><b>Writeshaper</b><span class="ws-st">Fixing…</span><span class="ws-esc">esc</span></div>
        <div class="ws-out"></div>
        <div class="ws-modes"><span class="on">Fix</span><span>Clearer</span><span>Shorter</span><span>Friendlier</span><span>Professional</span><span>Translate</span></div>
        <div class="ws-foot"><span class="ws-count"></span><span class="ws-copy">Copy</span><span class="ws-rep">Replace ↵</span></div>
      </div>
    </div>
  </div>
</div>`;

// Startshaper demo: startup apps land with their seconds, the bar fills to 94 s, the safe ones are switched off.
const SS_ROWS = [['Steam', 'Opens Steam when you log in.', 11.2, 1, 190], ['Epic Games Launcher', 'Opens the Epic launcher when you log in.', 9.1, 1, 170], ['Discord', 'Opens your chat app so messages arrive.', 8.4, 0, 265], ['Battle.net', 'Opens a game launcher when you log in.', 7.6, 1, 205], ['Spotify', 'Opens Spotify when you log in.', 6.4, 1, 105], ['Google updater', 'Checks for Chrome updates.', 2.3, 1, 330]];
const ssDemo = (L) => `<div class="demo demo-ss" id="demo-ss" role="tabpanel" aria-labelledby="tab-ss">
  <p class="sr-only">${esc(L.home.srSs)}</p>
  <div class="win" aria-hidden="true">
    <div class="ss-top"><div class="tl"><i></i><i></i><i></i></div><span class="ss-brand"><img src="/assets/img/startshaper-icon.png" alt="">Startshaper</span><span class="ss-tabs"><b>Startup</b><span>Right now</span><span>Changes</span></span></div>
    <div class="ss-body">
      <div class="ss-h"><span class="ss-was">Your PC takes </span><span class="ss-now">Next time it starts in </span><em><span class="ss-secs">94</span> s</em><span class="ss-was"> to start.</span><span class="ss-now">.</span></div>
      <div class="ss-sub"><span class="ss-was">These <b>5 apps</b> add about <b>37 s</b>, and they’re safe to switch off.</span><span class="ss-now">5 apps switched off: <b>about 37 s faster</b> from the next start.</span></div>
      <div class="ss-bar">${SS_ROWS.map(([n, , sec, safe], i) => `<i class="${safe ? 's' : 'c'}" style="--w:${sec}" data-i="${i}"></i>`).join('')}<span>Windows itself</span></div>
      <div class="ss-scale"><span>Power on</span><span class="ss-after">About 57 s next time</span><span>94 s</span></div>
      <div class="ss-cta"><span class="ss-btn">Turn off the 5 safe ones</span><span class="ss-hint">Each app still opens when you click it.</span></div>
      <div class="ss-list">${SS_ROWS.map(([n, what, sec, safe, h], i) => `<div class="ss-row" data-i="${i}" data-safe="${safe}"><span class="ss-ic" style="--h:${h}">${n[0]}</span><span class="ss-name"><b>${n}</b><small>${what}</small></span><em>+${sec} s at startup</em><span class="ss-sw on"></span></div>`).join('')}</div>
    </div>
  </div>
</div>`;

// Lightshaper demo: a flat RAW of a field comes alive as the sliders move, then a before / after wipe.
const LS_SLIDERS = [['Exposure', '+0.45', 62], ['Contrast', '+20', 60], ['Shadows', '+35', 67], ['Vibrance', '+30', 65], ['Sky (gradient mask)', '−0.60', 35]];
const lsDemo = (L) => `<div class="demo demo-ls" id="demo-ls" role="tabpanel" aria-labelledby="tab-ls">
  <p class="sr-only">${esc(L.home.srLs)}</p>
  <div class="win" aria-hidden="true">
    <div class="ls-top"><div class="tl"><i></i><i></i><i></i></div><span class="ls-brand"><img src="/assets/img/lightshaper-icon.png" alt="">Lightshaper</span><span class="ls-tabs"><span>Library</span><b>Edit</b></span><span class="ls-exp">Export</span></div>
    <div class="ls-body">
      <div class="ls-photo">
        <img class="ls-before" src="/assets/img/lightshaper-before.webp" width="1400" height="932" alt="">
        <div class="ls-after"><img src="/assets/img/lightshaper-after.webp" width="1400" height="932" alt=""></div>
        <span class="ls-wipe"></span>
        <span class="ls-tag ls-tag-b">Before</span><span class="ls-tag ls-tag-a">After</span>
      </div>
      <aside class="ls-panel">
        <div class="ls-hist"><i style="--h:.25"></i><i style="--h:.45"></i><i style="--h:.7"></i><i style="--h:.55"></i><i style="--h:.85"></i><i style="--h:.6"></i><i style="--h:.4"></i><i style="--h:.5"></i><i style="--h:.3"></i><i style="--h:.2"></i></div>
        <div class="ls-h">Light</div>
        ${LS_SLIDERS.map(([n, v, to], i) => `<div class="ls-sl${i === 4 ? ' ls-mask' : ''}" data-to="${to}"><span>${n}</span><em data-v="${v}">0</em><b><i></i></b></div>`).join('')}
      </aside>
    </div>
  </div>
</div>`;

// Moveshaper demo: the code connects two computers, everything ticked streams across, apps install one by one.
const MV_ROWS = [['Desktop', '3.4 GB'], ['Documents', '18.7 GB'], ['Pictures', '52.9 GB'], ['Music', '6.1 GB'], ['Videos', '31.5 GB']];
const MV_APPS = ['Chrome', 'Spotify', 'Discord', 'Steam', 'VS Code', 'Zoom', 'VLC', 'OBS'];
const mvDemo = (L) => `<div class="demo demo-mv" id="demo-mv" role="tabpanel" aria-labelledby="tab-mv">
  <p class="sr-only">${esc(L.home.srMv)}</p>
  <div class="win" aria-hidden="true">
    <div class="mv-top"><div class="tl"><i></i><i></i><i></i></div><span class="mv-brand"><img src="/assets/img/moveshaper-icon.png" alt="">Moveshaper</span><span class="mv-steps"><span class="mv-s1">Connect</span><i></i><span class="mv-s2">Choose</span><i></i><span class="mv-s3">Move</span></span></div>
    <div class="mv-body">
      <div class="mv-pc mv-old">
        <div class="mv-pch"><span class="mv-pci"></span><b>Old PC</b><small>Windows</small></div>
        <div class="mv-code"><span>Code from the new Mac</span><div>${'482913'.split('').map((d) => `<i data-d="${d}"></i>`).join('')}</div></div>
        <div class="mv-list">${MV_ROWS.map(([n, sz]) => `<div class="mv-row"><span class="mv-tick"></span><span class="mv-n">${n}</span><em>${sz}</em></div>`).join('')}<div class="mv-row"><span class="mv-tick"></span><span class="mv-n">8 apps · bookmarks · Wi-Fi</span><em></em></div></div>
        <span class="mv-btn">Move to MacBook Pro</span>
      </div>
      <div class="mv-mid"><div class="mv-link"><i></i><i></i><i></i><i></i><i></i><i></i></div><span class="mv-lock">Encrypted · your Wi-Fi</span></div>
      <div class="mv-pc mv-new">
        <div class="mv-pch"><span class="mv-pci"></span><b>MacBook Pro</b><small>New</small></div>
        <div class="mv-ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" class="mv-rt"/><circle cx="60" cy="60" r="50" class="mv-rf" pathLength="100"/></svg><div><b class="mv-pct">0%</b><small class="mv-sp">41.6 MB/s</small></div></div>
        <div class="mv-apps">${MV_APPS.map((a) => `<span>${a}</span>`).join('')}</div>
        <div class="mv-done"><span>✓</span>Your new computer is ready</div>
      </div>
    </div>
  </div>
</div>`;

// Melodyshaper demo: a hummed tune becomes notes, then chords that fit it are picked.
const MS_TUNE = [[7, 0, 4], [9, 4, 2], [8, 6, 2], [7, 8, 8], [8, 16, 4], [6, 20, 4], [4, 24, 8], [5, 32, 4], [7, 36, 2], [9, 38, 2], [9, 40, 8], [7, 48, 4], [6, 52, 4], [7, 56, 8]];
const MS_CHORDS = [0, 4, 5, 0];
const msNote = (cls, deg, step, len, extra = '') => `<i class="${cls}" data-step="${step}" style="left:${(step / 64) * 100}%;top:${((9 - deg) / 17) * 100}%;width:${(len / 64) * 100}%;height:${100 / 17}%"${extra}></i>`;
const msDemo = (L) => `<div class="demo demo-ms" id="demo-ms" role="tabpanel" aria-labelledby="tab-ms">
  <p class="sr-only">${esc(L.home.srMs)}</p>
  <div class="win" aria-hidden="true">
    <div class="ms-top"><div class="tl"><i></i><i></i><i></i></div><span class="ms-brand"><img src="/assets/img/melodyshaper-icon.png" alt="">Melodyshaper</span><span class="ms-status"></span></div>
    <div class="ms-body">
      <div class="ms-roll">${Array.from({ length: 16 }, (_, b) => `<span class="ms-bar" style="left:${(b / 16) * 100}%"></span>`).join('')}${MS_CHORDS.flatMap((root, bar) => [0, 2, 4].map((o) => msNote('ms-c', root + o - 7, bar * 16, 16))).join('')}${MS_TUNE.map(([d, s, l]) => msNote('ms-n', d, s, l)).join('')}<div class="ms-head"><b></b></div></div>
      <div class="ms-side">
        <div class="ms-hum"><span class="ms-dot"></span>Hum a melody</div>
        <div class="ms-wave">${Array.from({ length: 22 }, (_, i) => `<i style="--d:${(i * 83) % 620}ms"></i>`).join('')}</div>
        <small>Fits your tune</small>
        <div class="ms-opts">${[['C  G  Am  C', 91], ['Am  G  Am  F', 91], ['C  G  C  F', 84]].map(([n, m]) => `<span class="ms-opt"><b>${n}</b><em>${m}%</em></span>`).join('')}</div>
      </div>
    </div>
  </div>
</div>`;

// DropExe demo: browse the shelf (sharp Steam art and logos crossfade, nothing swaps in place), drop
// Celeste.exe in (the old title is fully gone before "Drop to add" shows), press Play, and the new cover
// opens into the running game. Art is Steam's, hosted here (assets/img/dx). --bx/--cx place each wide
// hero so its character sits right of the title on wide and compact stages.
const DX_ART = [['hk', '13%', '33%'], ['hades', '31%', '41%'], ['stardew', '70%', '75%'], ['celeste', '31%', '41%']];
const DX_SHELF = ['hk', 'hades', 'stardew', 'portal', 'cuphead', 'terraria'];
const dxDemo = (L) => `<div class="demo demo-dx" id="demo-dx" role="tabpanel" aria-labelledby="tab-dx">
  <p class="sr-only">${esc(L.home.srDx || 'Animated demo: in DropExe, the selection moves across a shelf of Windows games, Celeste.exe is dropped in and appears on the shelf, then Play opens the game running on a Mac.')}</p>
  <div class="win dx-win" aria-hidden="true">
    ${DX_ART.map(([k, bx, cx]) => `<div class="dx-bg" data-k="${k}" style="background-image:url(/assets/img/dx/${k}-hero.webp);--bx:${bx};--cx:${cx}"></div>`).join('')}<div class="dx-shade"></div>
    <div class="dx-top"><div class="tl"><i></i><i></i><i></i></div><span class="dx-tabs"><b>Library</b><span>Stores</span></span><span class="dx-r"><span>Find my games</span><span>Add a Windows program</span></span></div>
    <div class="dx-hero">
      <span class="dx-kind"><i></i><span>Steam, Windows version</span></span>
      <div class="dx-logos">${DX_ART.map(([k]) => `<img class="dx-logo" data-k="${k}" src="/assets/img/dx/${k}-logo.webp" alt="">`).join('')}</div>
      <div class="dx-acts"><span class="dx-play"><i></i><span>Play</span></span><span class="dx-btn">Make it run</span><span class="dx-btn">Add to Launchpad</span></div>
    </div>
    <div class="dx-shelf">
      <span class="dx-c dx-new"><img src="/assets/img/dx/celeste-cover.webp" alt=""></span>
      ${DX_SHELF.map((k) => `<span class="dx-c"><img src="/assets/img/dx/${k}-cover.webp" alt=""></span>`).join('')}
    </div>
    <div class="dx-over"><b>Drop to add</b><span>Games, apps and installers</span></div>
    <div class="dx-file"><span class="dx-ico">EXE</span><span><b>Celeste.exe</b><small>Windows game</small></span></div>
    <div class="dx-toast"><i></i>Celeste is ready. No setup.</div>
    <div class="dx-game"><img src="/assets/img/dx/celeste-play.webp" alt=""><div class="dx-hud"><span class="dx-live"><i></i>Celeste.exe, running on your Mac</span><span class="dx-fps"><b>60</b> FPS<em>Metal</em></span></div></div>
  </div>
</div>`;

// Pause Anything demo: a small runner visitors can freeze. Same ice shader as the app (assets/pause-demo.js).
const paDemo = (L, home) => { const c = L.products['pause-anything']; return `${home ? '<div class="demo demo-pa" id="demo-pa" role="tabpanel" aria-labelledby="tab-pa"><div class="win">' : ''}<div class="pd" data-pause-demo role="button" tabindex="0" aria-pressed="false" aria-label="${esc(c.pause)}" data-pause="${esc(c.pause)}" data-resume="${esc(c.resume)}"><canvas class="pd-game"></canvas><canvas class="pd-ice"></canvas><span class="pd-hint">${esc(c.pause)}</span></div>${home ? '</div></div>' : ''}<script src="/assets/pause-demo.js" defer></script>`; };

function stage(L, only) {
  if (only === 'pa') return paDemo(L);
  // DropExe has no animated demo: its hero is the real app with a real library.
  if (only === 'dx') return `<figure class="dx-shot"><img src="/assets/img/dropexe-library.webp" width="2560" height="1600" alt="DropExe's library: Windows, Steam and Mac games on one shelf."></figure>`;
  const tab = (id, p) => `<button class="tab" role="tab" aria-selected="${id === 'pa'}" title="${p.name}" aria-controls="demo-${id}" id="tab-${id}" style="--c: var(--${id})"><img src="/assets/img/${p.slug}-icon.png" alt="" width="20" height="20"><span class="tab-name">${p.name}</span><span class="tab-bar"><i></i></span></button>`;
  const tabs = only ? '' : `<div class="stage-tabs" role="tablist" aria-label="${esc(L.home.demos)}">${tab('pa', PA)}${tab('dx', DX)}${tab('cl', CL)}${tab('fs', FS)}${tab('cs', CS)}${tab('ds', DS)}${tab('ws', WS)}${tab('ss', SS)}${tab('ls', LS)}${tab('mv', MV)}${tab('ms', MS)}</div>`;
  const demos = only === 'fs' ? fsDemo(L) : only === 'cs' ? csDemo(L) : only === 'ss' ? ssDemo(L) : only === 'ls' ? lsDemo(L) : only === 'mv' ? mvDemo(L) : only === 'ms' ? msDemo(L) : paDemo(L, true) + dxDemo(L) + clDemo(L) + fsDemo(L) + csDemo(L) + dsDemo(L) + wsDemo(L) + ssDemo(L) + lsDemo(L) + mvDemo(L) + msDemo(L);
  return `<div class="stage${only ? ' stage-single' : ''}" data-stage>${tabs}<div class="stage-frame"><div class="stage-scale">${demos}</div></div></div>`;
}

const ticker = (L) => {
  const items = (p) => L.products[p.slug].tasks.map((t) => `<span style="--c: var(--${p.v})"><i></i>${esc(t)}</span>`).join('');
  const a = items(PA) + items(DX) + items(MS) + items(CL) + items(FS) + items(MV) + items(WS) + items(LS) + items(SS) + items(DS) + items(CS);
  const b = items(CS) + items(MS) + items(SS) + items(CL) + items(MV) + items(LS) + items(DS) + items(FS) + items(WS);
  return `<div class="ticker" aria-hidden="true"><div class="ticker-track">${a}${a}</div><div class="ticker-track rev">${b}${b}</div></div>`;
};
const PR_ICONS = ['i-upload', 'i-wifi', 'i-ads', 'i-account', 'i-track', 'i-code'];


// ---------- The collection: every app as a compact tile, filterable by what it's for ----------
function collection(L) {
  const C = coll(L);
  const row = (k, i) => {
    const p = P[k], c = L.products[k];
    const href = p.page ? `${pre(L)}/${p.slug}/` : siteIn(p, L.lang);
    const isNew = k === 'pause-anything';
    return `<a class="app-row" href="${href}" data-cat="${GROUP_OF[k]}" style="--c: var(--${p.v}); --d:${i * 40}ms">
      <img src="/assets/img/${p.slug}-icon.png" width="56" height="56" alt="">
      <span class="ar-txt"><span class="ar-name">${p.name}${isNew && c.newTag ? `<em>${esc(c.newTag)}</em>` : ''}</span><span class="ar-kind">${esc(cap1(c.kind))}</span><span class="ar-blurb">${esc(c.blurb)}</span></span>
      ${ic('arrow', 'ar-go')}
    </a>`;
  };
  return `<section class="wrap sec coll-sec" id="tools">
  <div class="coll-head reveal">
    <h2>${esc(C.h)}</h2>
    <div class="coll-filter" role="group" aria-label="${esc(C.h)}">
      <button type="button" data-filter="all" aria-pressed="true">${esc(C.all)}</button>${GROUPS.map(([g]) => `<button type="button" data-filter="${g}" aria-pressed="false">${esc(C[g])}</button>`).join('')}
    </div>
  </div>
  <div class="coll-grid reveal" data-coll>${GROUPS.flatMap(([, ks]) => ks).map(row).join('')}</div>
  <div class="paid-row reveal">
    <h3>${TILLBAR[L.lang].h}</h3>
    <a class="app-row" href="${TILLBAR_URL}" style="--c: #6fd58f">
      <img src="/assets/img/tillbar-icon.png" width="56" height="56" alt="">
      <span class="ar-txt"><span class="ar-name">Tillbar<em>$9</em></span><span class="ar-kind">${TILLBAR[L.lang].kind}</span><span class="ar-blurb">${TILLBAR[L.lang].blurb}</span></span>
      ${ic('arrow', 'ar-go')}
    </a>
  </div>
</section>`;
}

/* ---------- pages ---------- */
const nApps = (t) => String(t).replace('{n}', ORDER.length);
const home = (L) => page(L, {
  path: '/', key: 'home', title: L.home.title, desc: L.home.desc,
  og: { id: 'home', kind: 'home', h: nApps(L.home.h1), hl: nApps(L.home.hl), sub: L.home.sub },
  body: `
<section class="hero wrap">
  <h1 class="hero-title" data-words data-icons="${['clipshaper', 'captionshaper', 'lightshaper', 'writeshaper'].join(' ')}">${esc(nApps(L.home.h1))}</h1>
  <p class="hero-sub in-1">${esc(L.home.sub)}</p>
  <div class="hero-cta in-2">
    <a class="btn btn-primary btn-lg" href="${pre(L)}/download/">${ic('down')}${esc(L.home.cta)}</a>
    <a class="btn btn-ghost btn-lg" href="#tools">${esc(L.home.see)}</a>
  </div>
  <button class="film-open in-2" type="button" data-film-open><span class="film-play"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2.5v7l5.5-3.5Z" fill="currentColor"/></svg></span>${esc(FILM_LABEL[L.lang] || FILM_LABEL.en)}<span class="film-len">0:20</span></button>
  <dialog class="film-dlg" data-film><button class="film-x" type="button" data-film-close aria-label="Close">×</button><video src="/assets/video/promo.mp4?v=1" poster="/assets/video/promo-poster.jpg" width="1920" height="1080" controls playsinline preload="none"></video></dialog>
</section>

${collection(L)}
${hyFeature(L.lang)}
${labs(L.lang, socialIcon)}

<section class="wrap sec demos-sec">
  <div class="sec-head">
    <h2 class="h2" data-words="scroll">${esc(coll(L).demosH)}</h2>
    <p class="reveal">${esc(coll(L).demosP)}</p>
  </div>
  <div class="reveal">${stage(L)}</div>
</section>

${ticker(L)}

<section class="wrap sec">
  <div>
    <div class="sec-head">
      <h2 class="h2" data-words="scroll">${esc(L.home.freeH)}</h2>
      <p class="reveal">${esc(L.home.freeP)}</p>
    </div>
    <div class="princ">
      ${L.principles.map(([h, t], n) => `<div class="pr reveal" style="--d:${n * 70}ms; --c: var(--k${n})"><span class="pr-tile">${ic(PR_ICONS[n], 'pr-icon')}</span><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="wrap sec">
  <div class="cta-box reveal">
    <div class="cta-icons">${ORDER.map((k) => `<img src="/assets/img/${k}-icon.png" alt="" width="72" height="72">`).join('')}</div>
    <h2 class="h2" data-words="scroll">${esc(L.home.ctaH)}</h2>
    <p>${esc(L.home.ctaP)}</p>
    <div class="hero-cta"><a class="btn btn-primary btn-lg" href="${pre(L)}/download/">${ic('down')}${esc(L.home.ctaGo)}</a><a class="btn btn-ghost btn-lg" href="${pre(L)}/about/">${esc(L.home.ctaWho)}</a></div>
  </div>
</section>

<section class="wrap-narrow sec links-sec hire-sec">
  <a class="link-card reveal" href="/services/">${ic('spark', 'lc-icon')}<span><b>${esc(L.home.hireH)}</b><small>${esc(L.home.hireP)}</small></span>${ic('arrow', 'go')}</a>
  <a class="link-card fd-card reveal" style="--d:90ms" href="https://fuseduo.com/"><img src="/fuseduo/assets/img/icon-64.png" width="40" height="40" alt=""><span><b>Fuseduo <em>Also from Hollowbit</em></b><small>Our separate Mac app: drop one app onto another and Claude builds the automation. It has its own home at fuseduo.com.</small></span>${ic('out', 'go')}</a>
</section>`,
});

// The robotics page: the link in the Labs bios, so it's made for phones first.
const labsPage = (L) => { const t = LABS_PAGE[L.lang]; return page(L, {
  path: '/labs/', key: 'labs', title: `Hollowbit Labs · ${t.h.replace(/[.。]$/, '')}`, desc: t.p,
  og: { id: 'labs', kind: 'labs', h: t.h, sub: t.p, domain: 'hollowbit.dev/labs' },
  body: `${labs(L.lang, socialIcon, true)}
<section class="wrap-narrow lb-more"><a class="link-card" href="${pre(L)}/">${ic('logo', 'lc-icon')}<span><b>${esc(nApps(L.home.h1))}</b><small>${esc(L.home.sub)}</small></span>${ic('arrow', 'go')}</a></section>`,
}); };

// Apps with their own domain have no page here. Old addresses forward to the real site.
const forward = (L, p) => { const to = siteIn(p, L.lang); return `<!doctype html><html lang="${L.html}"><head><meta charset="utf-8"><title>${p.name}</title><link rel="canonical" href="${to}"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${to}"></head><body><a href="${to}">${p.name}</a></body></html>`; };
function productPage(L, p, next) {
  const c = L.products[p.slug], n = L.products[next.slug];
  return page(L, {
    path: `/${p.slug}/`, key: p.slug, cls: `p-${p.v}`,
    ld: p.own ? {
      '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: p.name, description: c.blurb,
      url: `${ORIGIN}${L.lang === 'en' ? '' : `/${L.lang}`}/${p.slug}/`, inLanguage: L.html,
      applicationCategory: ['dropexe', 'pause-anything'].includes(p.slug) ? 'GameApplication' : ['lightshaper', 'melodyshaper'].includes(p.slug) ? 'MultimediaApplication' : 'UtilitiesApplication',
      operatingSystem: p.plat === 'both' ? 'macOS, Windows' : p.plat === 'mac' ? 'macOS' : 'Windows',
      softwareVersion: p.version, downloadUrl: p.releases, codeRepository: p.source, isAccessibleForFree: true,
      image: `${ORIGIN}/assets/img/${p.slug}-icon.png`,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      author: { '@type': 'Organization', name: 'Hollowbit Studio', url: `${ORIGIN}/` },
    } : null,
    og: { id: p.slug, kind: 'product', v: p.v, slug: p.slug, name: p.name, h: p.name, sub: c.blurb, kicker: c.kind, plats: plats(L, p), domain: p.domain },
    title: `${p.name}: ${c.kind} ${L.product.titleSuffix}`,
    desc: fill(L.product.desc, { blurb: c.blurb, plats: plats(L, p) }),
    body: `
<section class="phero wrap" style="--c: var(--${p.v})">
  <img class="phero-icon vt-icon-${p.v}" src="/assets/img/${p.slug}-icon.png" width="96" height="96" alt="">
  <p class="phero-name in-0">${p.name}</p>
  <h1 class="phero-title" data-words>${esc(c.line)}</h1>
  <p class="phero-sub in-1">${esc(c.lede)}</p>
  <div class="in-2">${dlButtons(L, p, { site: !p.own })}</div>
  <p class="phero-meta in-2">${esc(L.common.version)} ${p.version} · ${esc(L.common.free)} · <a href="${p.source}">${esc(L.common.source)}</a> · <a href="${changelog(p, L.lang)}">${esc(L.common.whatsNew)}</a></p>
  <div class="in-3 phero-stage">${stage(L, p.v)}</div>
</section>

<section class="wrap sec rows" style="--c: var(--${p.v})">
  ${c.rows.map(([h, t, alt], i) => { const [img, w, ht] = (p.rowImgs || p.imgs)[i]; return `<div class="row${i % 2 ? ' row-flip' : ''}">
    <div class="row-copy"><h2 class="h3" data-words="scroll">${esc(h)}</h2><p class="reveal">${esc(t)}</p></div>
    <figure class="row-shot" data-wipe><img src="/assets/img/${img}" width="${w}" height="${ht}" loading="lazy" alt="${esc(alt)}"></figure>
  </div>`; }).join('\n  ')}
</section>

<section class="band-color" style="--c: var(--${p.v})">
  <div class="wrap band-in">
    <div class="band-copy">
      <img src="/assets/img/${p.slug}-icon.png" width="64" height="64" alt="">
      <h2 class="h2" data-words="scroll">${esc(c.close)}</h2>
      <p class="reveal">${esc(fill(L.product.bandP, { plats: plats(L, p) }))}</p>
    </div>
    <div class="band-dl reveal">
      ${dlButtons(L, p, { dark: true })}
      <div class="band-links"><a href="${pre(L)}/download/#${p.slug}">${esc(L.product.allDl)}</a><a href="${changelog(p, L.lang)}">${esc(L.common.whatsNew)}</a>${p.own ? `<a href="${p.source}">GitHub</a>` : `<a href="${siteIn(p, L.lang)}">${p.domain}</a>`}</div>
    </div>
  </div>
</section>

<section class="wrap next-sec">
  <a class="next reveal" href="${next.page ? `${pre(L)}/${next.slug}/` : siteIn(next, L.lang)}" style="--c: var(--${next.v})">
    <img src="/assets/img/${next.slug}-icon.png" alt="" width="56" height="56">
    <span><small>${esc(L.product.also)}</small><b>${next.name}</b><em>${esc(n.blurb)}</em></span>
    <span class="next-go">${ic('arrow')}</span>
  </a>
</section>`,
  });
}

const steps = (arr) => `<ol>${arr.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>`;
const download = (L) => {
  const d = L.download;
  const date = (p) => (p.date ? new Date(p.date).toLocaleDateString(L.locale, { day: 'numeric', month: 'long', year: 'numeric' }) : '');
  return page(L, {
    path: '/download/', key: 'download', title: d.title, desc: d.desc,
    og: { id: 'download', kind: 'apps', h: d.h1, sub: d.sub },
    body: `
<section class="dhero wrap">
  <h1 class="h1" data-words>${esc(d.h1)}</h1>
  <p class="phero-sub in-1">${esc(d.sub)}<span class="os-note" data-os-note></span></p>
</section>
<section class="wrap dl-list">
  ${ORDER.map((k, i) => { const p = P[k], c = L.products[k]; return `<article class="dl-card in-${Math.min(i + 2, 3)}" id="${p.slug}" style="--c: var(--${p.v})">
    <header class="dl-head">
      <img src="/assets/img/${p.slug}-icon.png" width="64" height="64" alt="">
      <div><h2>${p.name}</h2><p>${esc(c.blurb)}</p></div>
      <span class="dl-ver">v${p.version}${date(p) ? `<small>${date(p)}</small>` : ''}</span>
    </header>
    <div class="dl-plats">
      ${p.mac ? `<div class="plat" data-plat="mac">
        <div class="plat-h">${ic('apple')}<b>Mac</b><span class="rec">${esc(d.yours)}</span></div>
        <p>${esc(c.req.mac)}</p>
        <a class="btn btn-primary dl-btn" href="${p.mac}">${ic('down')}${esc(d.appleSilicon)}</a>
        ${p.macIntel ? `<a class="plat-alt" href="${p.macIntel}">${esc(d.intel)}</a>` : `<span class="plat-alt muted">${esc(d.siliconOnly)}</span>`}
      </div>` : ''}
      ${p.win ? `<div class="plat" data-plat="win">
        <div class="plat-h">${ic('windows')}<b>Windows</b><span class="rec">${esc(d.yours)}</span></div>
        <p>${esc(c.req.win)}</p>
        <a class="btn btn-primary dl-btn" href="${p.win}">${ic('down')}${esc(d.winBtn)}</a>
        <span class="plat-alt muted">${esc(d.winNote)}</span>
      </div>` : ''}
    </div>
    <details class="help">
      <summary>${esc(d.first)}<span class="chev" aria-hidden="true"></span></summary>
      <div class="help-in">
        <p>${esc(fill(d.unsigned, { app: p.name }))}</p>
        <div class="help-cols"><div><h3>${ic('apple')}Mac</h3>${steps(c.firstMac)}</div><div><h3>${ic('windows')}Windows</h3>${steps(c.firstWin)}</div></div>
        <ul class="help-req">${c.req.extra.map((r) => `<li>${ic('check')}${esc(r)}</li>`).join('')}</ul>
      </div>
    </details>
    <footer class="dl-foot"><a href="${changelog(p, L.lang)}">${esc(d.notes)} ${ic('out')}</a><a href="${p.releases}">${esc(d.older)} ${ic('out')}</a><a href="${p.source}">${esc(L.common.source)} ${ic('out')}</a><a href="${siteIn(p, L.lang)}">${p.domain} ${ic('out')}</a></footer>
  </article>`; }).join('\n  ')}
</section>`,
  });
};

const about = (L) => {
  const a = L.about;
  return page(L, {
    path: '/about/', key: 'about', title: a.title, desc: a.desc,
    og: { id: 'about', kind: 'plain', h: a.h1, sub: a.desc },
    body: `
<section class="ahero wrap-narrow">
  <span class="ahero-logo">${ic('logo')}</span>
  <h1 class="h1" data-words>${esc(a.h1)}</h1>
  <div class="ahero-body in-1">
    <p class="lead">${esc(a.lead)}</p>
    <p>${esc(a.p1)}</p>
    <p>${esc(a.p2)}</p>
  </div>
</section>

<section class="wrap-narrow sec">
  <h2 class="h2" data-words="scroll">${esc(a.rulesH)}</h2>
  <ol class="rules">
    ${a.rules.map(([b, n]) => `<li><span class="rule-big">${esc(b)}</span><span class="rule-note">${esc(n)}</span></li>`).join('\n    ')}
  </ol>
</section>

<section class="wrap sec">
  <div>
    <div class="sec-head"><h2 class="h2" data-words="scroll">${esc(a.appsH)}</h2><p class="reveal">${esc(a.appsP)}</p></div>
    <div class="mini-list">
      ${ORDER.map((k, i) => { const p = P[k]; return `<a class="mini reveal" style="--d:${i * 90}ms" href="${p.page ? `${pre(L)}/${p.slug}/` : siteIn(p, L.lang)}"><img src="/assets/img/${p.slug}-icon.png" width="52" height="52" alt=""><span><b>${p.name}</b><small>${esc(L.products[k].blurb)}</small></span><em>v${p.version}</em>${ic('arrow', 'go')}</a>`; }).join('')}
    </div>
  </div>
</section>

<section class="wrap-narrow sec links-sec">
  <a class="link-card reveal" href="/work/">${ic('spark', 'lc-icon')}<span><b>${esc(a.work || 'Case studies')}</b><small>${esc(a.workP || 'How each app was planned, built and tested.')}</small></span>${ic('arrow', 'go')}</a>
  <a class="link-card reveal" href="${pre(L)}/contact/">${ic('mail', 'lc-icon')}<span><b>${esc(a.touch)}</b><small>${esc(a.touchP)}</small></span>${ic('arrow', 'go')}</a>
  <a class="link-card reveal" style="--d:90ms" href="${pre(L)}/donate/">${ic('heart', 'lc-icon')}<span><b>${esc(a.donate)}</b><small>${esc(a.donateP)}</small></span>${ic('arrow', 'go')}</a>
</section>`,
  });
};

const contact = (L) => {
  const c = L.contact;
  return page(L, {
    path: '/contact/', key: 'contact', title: c.title, desc: c.desc,
    og: { id: 'contact', kind: 'plain', h: c.h1, sub: c.sub },
    body: `
<section class="dhero wrap">
  <h1 class="h1" data-words>${esc(c.h1)}</h1>
  <p class="phero-sub in-1">${esc(c.sub)}</p>
</section>
<section class="wrap contact">
  <div class="mail-card in-2">
    <span class="mc-icon">${ic('mail')}</span>
    <div class="mc-text"><small>${esc(c.email)}</small><a class="mc-addr" data-email-link href="${pre(L)}/contact/"><span data-email>hollowbitstudio [at] gmail.com</span></a></div>
    <div class="mc-actions">
      <button class="btn btn-ghost" type="button" data-copy-email>${ic('copy')}<span>${esc(c.copy)}</span></button>
      <a class="btn btn-primary" data-email-link href="${pre(L)}/contact/">${esc(c.write)} ${ic('arrow')}</a>
    </div>
  </div>
  <div class="social-card reveal"><h2>${esc(L.footer.elsewhere)}</h2><span>@hollowbitstudio</span>${socials('big')}</div>
  <div class="ways">
    <div class="way reveal">
      <span class="way-tile" style="--c: var(--k3)">${ic('bug', 'way-icon')}</span>
      <h2>${esc(c.bugH)}</h2>
      <p>${esc(c.bugP)}</p>
      <div class="way-links">${ORDER.map((k) => `<a href="${P[k].issues}">${esc(fill(c.bugLink, { app: P[k].name }))} ${ic('out')}</a>`).join('')}</div>
    </div>
    <div class="way reveal" style="--d:90ms">
      <span class="way-tile" style="--c: var(--k4)">${ic('spark', 'way-icon')}</span>
      <h2>${esc(c.ideaH)}</h2>
      <p>${esc(c.ideaP)}</p>
      <div class="way-links"><a href="https://github.com/hollowbit-dev">github.com/hollowbit-dev ${ic('out')}</a></div>
    </div>
    <div class="way reveal" style="--d:180ms">
      <span class="way-tile" style="--c: var(--k5)">${ic('cup', 'way-icon')}</span>
      <h2>${esc(c.supH)}</h2>
      <p>${esc(c.supP)}</p>
      <div class="way-links"><a href="${pre(L)}/donate/">${esc(c.supLink)} ${ic('arrow')}</a></div>
    </div>
  </div>
</section>`,
  });
};

const donate = (L) => {
  const d = L.donate;
  const goIcons = [['apple', 'blue'], ['logo', 'violet'], ['spark', 'yellow']];
  return page(L, {
    path: '/donate/', key: 'donate', title: d.title, desc: d.desc,
    og: { id: 'donate', kind: 'plain', h: d.h1, sub: d.sub },
    body: `
<section class="dhero wrap">
  <span class="heart-badge in-0">${ic('heart')}</span>
  <h1 class="h1" data-words>${esc(d.h1)}</h1>
  <p class="phero-sub in-1">${esc(d.sub)}</p>
</section>

<section class="wrap donate">
  <div class="kofi-card in-2">
    <div class="kofi-copy">
      <span class="kofi-icon">${ic('cup')}</span>
      <h2>${esc(d.coffee)}</h2>
      <p>${esc(d.coffeeP)}</p>
    </div>
    <div class="kofi-amounts">${['$3', '$5', '$10', d.any].map((a) => `<a href="https://ko-fi.com/hollowbit">${esc(a)}</a>`).join('')}</div>
    <a class="btn btn-primary btn-lg" href="https://ko-fi.com/hollowbit">${ic('heart')}${esc(d.kofi)}</a>
    <small class="kofi-note">${esc(d.nothing)}</small>
  </div>

  <div class="sec-head donate-head">
    <h2 class="h2" data-words="scroll">${esc(d.whereH)}</h2>
    <p class="reveal">${esc(d.whereP)}</p>
  </div>
  <div class="goes">
    ${d.goes.map(([h, p], i) => `<div class="go-card reveal" style="--d:${i * 90}ms; --c: var(--${goIcons[i][1]})"><span class="go-tile">${ic(goIcons[i][0])}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('\n    ')}
  </div>

  <div class="sec-head donate-head">
    <h2 class="h2" data-words="scroll">${esc(d.freeH)}</h2>
    <p class="reveal">${esc(d.freeP)}</p>
  </div>
  <div class="free-help">
    <a class="link-card reveal" href="https://github.com/hollowbit-dev">${ic('star', 'lc-icon')}<span><b>${esc(d.star)}</b><small>${esc(d.starP)}</small></span>${ic('out', 'go')}</a>
    <a class="link-card reveal" style="--d:70ms" href="${pre(L)}/contact/">${ic('bug', 'lc-icon')}<span><b>${esc(d.report)}</b><small>${esc(d.reportP)}</small></span>${ic('arrow', 'go')}</a>
    <a class="link-card reveal" style="--d:140ms" href="${pre(L)}/">${ic('share', 'lc-icon')}<span><b>${esc(d.tell)}</b><small>${esc(d.tellP)}</small></span>${ic('arrow', 'go')}</a>
  </div>
</section>`,
  });
};

const privacy = (L) => {
  const p = L.privacy;
  return page(L, {
    path: '/privacy/', key: '', title: p.title, desc: p.desc,
    og: { id: 'privacy', kind: 'plain', h: p.h1, sub: p.lead },
    body: `
<section class="wrap-narrow doc">
  <h1 class="h1" data-words>${esc(p.h1)}</h1>
  <p class="lead in-1">${esc(p.lead)}</p>
  <div class="in-2">
    <h2>${esc(p.siteH)}</h2>
    <p>${esc(p.siteP).replace('{link}', `<a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">${esc(p.siteLink)}</a>`)}</p>
    <h2>${esc(p.appsH)}</h2>
    <p>${esc(p.appsP)}</p>
    <p>${esc(p.appsP2)}</p>
    <p>${esc(p.appsP3).replace('{tillbar}', `<a href="${TILLBAR_URL}privacy.html">${esc(p.tillbarLink)}</a>`)}</p>
    <h2>${esc(p.dlH)}</h2>
    <p>${esc(p.dlP)}</p>
    <h2>${esc(p.mailH)}</h2>
    <p>${esc(p.mailP)}</p>
    <h2>${esc(p.qH)}</h2>
    <p>${esc(p.qP).replace('{link}', `<a href="${pre(L)}/contact/">${esc(p.qLink)}</a>`)}</p>
    <p class="muted">${esc(p.updated)}</p>
  </div>
</section>`,
  });
};

const notFound = (L) => page(L, {
  path: null, title: L.nf.title, desc: L.nf.desc,
  body: `
<section class="dhero wrap nf">
  <p class="nf-code in-0">404</p>
  <h1 class="h1" data-words>${esc(L.nf.h1)}</h1>
  <div class="hero-cta in-2"><a class="btn btn-primary btn-lg" href="/">${esc(L.nf.home)} ${ic('arrow')}</a><a class="btn btn-ghost btn-lg" href="/download/">${esc(L.nf.downloads)}</a></div>
</section>`,
});

/* ---------- case studies (English only) ---------- */
const workIndex = () => page(LANGS[0], {
  path: '/work/', key: 'work', title: WI.title, desc: WI.desc, enOnly: true,
  og: { id: 'work', kind: 'apps', h: WI.h1, sub: WI.lead },
  body: `
<section class="wrap-narrow doc work-hero">
  <h1 class="h1" data-words>${esc(WI.h1)}</h1>
  <p class="lead in-1">${esc(WI.lead)}</p>
</section>
<section class="wrap work-list">
  ${WORK.map((w, i) => `<a class="work-card reveal" style="--d:${i * 80}ms; --c: var(--${w.v})" href="/work/${w.slug}/">
    <img src="/assets/img/${w.slug}-icon.png" width="64" height="64" alt="">
    <span class="work-card-txt"><b>${esc(w.name)}</b><span>${esc(w.tagline)}</span></span>
    <span class="work-card-stat"><strong>${esc(w.stats[0][0])}</strong><small>${esc(w.stats[0][1])}</small></span>
    <span class="work-go">${esc(WI.read)} ${ic('arrow')}</span>
  </a>`).join('\n  ')}
</section>`,
});

const workPage = (w) => {
  const S = WI.sections;
  const p = P[w.slug];
  return page(LANGS[0], {
    path: `/work/${w.slug}/`, key: 'work', cls: `p-${w.v}`, enOnly: true,
    title: `${w.name} case study · Hollowbit Studio`, desc: `${w.tagline} The problem, the key decisions and how it was tested.`,
    og: { id: `work-${w.slug}`, kind: 'product', v: w.v, slug: w.slug, name: w.name, h: w.name, sub: w.tagline, kicker: 'Case study', plats: w.platform, domain: 'hollowbit.dev/work' },
    body: `
<article class="wrap-narrow doc wk" style="--c: var(--${w.v})">
  <nav class="wk-crumbs in-0"><a href="/work/">${esc(WI.back)}</a></nav>
  <div class="wk-head">
    <img class="wk-icon in-0" src="/assets/img/${w.slug}-icon.png" width="76" height="76" alt="">
    <h1 class="h1" data-words>${esc(w.name)}</h1>
    <p class="lead in-1">${esc(w.tagline)}</p>
    <dl class="wk-meta in-2">
      <div><dt>${esc(WI.meta.platform)}</dt><dd>${esc(w.platform)}</dd></div>
      <div><dt>${esc(WI.meta.stack)}</dt><dd>${esc(w.stack)}</dd></div>
      <div><dt>${esc(WI.meta.released)}</dt><dd>${esc(w.released)}${p?.version ? ` · now v${esc(p.version)}` : ''}</dd></div>
      <div><dt>${esc(WI.meta.license)}</dt><dd>${esc(w.license)}</dd></div>
    </dl>
  </div>
  <div class="wk-stats">
    ${w.stats.map(([n, l], i) => `<div class="wk-stat reveal" style="--d:${i * 80}ms"><strong>${esc(n)}</strong><span>${esc(l)}</span></div>`).join('')}
  </div>
  <h2>${esc(S.problem)}</h2>
  ${w.problem.map((t) => `<p>${esc(t)}</p>`).join('')}
  <h2>${esc(S.what)}</h2>
  <p>${esc(w.what)}</p>
  <figure class="wk-shot reveal"><img src="/assets/img/${w.slug}-app.webp" alt="${esc(w.name)} app window" loading="lazy"></figure>
  <h2>${esc(S.decisions)}</h2>
  <ol class="wk-decisions">${w.decisions.map(([h, t]) => `<li><b>${esc(h)}</b> ${esc(t)}</li>`).join('')}</ol>
  <h2>${esc(S.tested)}</h2>
  <ul class="wk-list">${w.tested.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
  <h2>${esc(S.next)}</h2>
  <ul class="wk-list">${w.next.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
  <div class="wk-links">
    <a class="btn btn-primary" href="${w.site}">${esc(WI.links.site)} ${ic('out')}</a>
    <a class="btn btn-ghost" href="https://github.com/${w.repo}">${esc(WI.links.source)} ${ic('out')}</a>
    <a class="btn btn-line" href="/work/">${esc(WI.back)}</a>
  </div>
</article>`,
  });
};

/* ---------- Melodyshaper coming soon (English only, not in the app lists until it ships) ---------- */
/* ---------- services (English only; footer link only) ---------- */
const SAMPLES = [
  ['kettlewick', 'Kettlewick Coffee', 'Neighbourhood café · Portland, US', 'Menu with prices, opening hours, order-ahead button, photo gallery.', 'fs'],
  ['harbourline', 'Harbourline Dental', 'Family dental practice · Bristol, UK', 'Clear treatment prices, online booking, emergency line, NHS and private info.', 'ds'],
  ['cinder-canyon', 'Cinder Canyon Tours', 'Guided hiking tours · Sedona, US', 'Tour cards with prices, live booking link, FAQ, strong hero photography.', 'ws'],
];
const services = () => page(LANGS[0], {
  path: '/services/', key: 'services', title: 'Websites and custom software for businesses · Hollowbit Studio', enOnly: true,
  desc: 'Hollowbit Studio builds fast, accessible websites for small businesses, and private custom versions of its apps for firms and teams. Fixed prices.',
  og: { id: 'services', kind: 'plain', h: 'Websites for small businesses.', sub: 'Fast, accessible sites for cafés, clinics, tour companies and more. Fixed prices.' },
  body: `
<section class="wrap-narrow doc svc-hero">
  <p class="svc-note in-0">Hollowbit’s free apps will always be free. Separately, the studio takes on a small number of client projects: websites, and custom versions of the apps for teams.</p>
  <nav class="svc-jump in-0"><a href="#samples">Websites</a><a href="#teams">Custom versions for teams</a></nav>
  <h1 class="h1" data-words>Websites for small businesses.</h1>
  <p class="lead in-1">Fast, good-looking websites for cafés, clinics, tour companies and other local businesses. Built to accessibility standards, live in about two weeks, at a fixed price.</p>
  <div class="hero-cta in-2"><a class="btn btn-primary btn-lg" href="/contact/">Ask for a free homepage mockup ${ic('arrow')}</a><a class="btn btn-ghost btn-lg" href="#samples">See sample sites</a></div>
</section>

<section class="wrap sec" id="samples">
  <div class="sec-head"><h2 class="h2" data-words="scroll">Sample sites</h2><p class="reveal">Three designs for made-up businesses, so you can see the quality before you talk to us.</p></div>
  <div class="svc-samples">
    ${SAMPLES.map(([slug, name, kind, what, v], i) => `<a class="svc-sample reveal" style="--d:${i * 90}ms; --c: var(--${v})" href="/services/samples/${slug}/">
      <span class="svc-shot"><img src="/services/samples/${slug}/img/${slug === 'harbourline' ? 'room' : 'hero'}.jpg" alt="" loading="lazy"></span>
      <span class="svc-txt"><b>${esc(name)}</b><small>${esc(kind)}</small><span>${esc(what)}</span><em>View sample ${ic('out')}</em></span>
    </a>`).join('')}
  </div>
</section>

<section class="wrap sec">
  <div class="sec-head"><h2 class="h2" data-words="scroll">Simple, fixed prices</h2><p class="reveal">One-off prices, half up front and half on launch. No monthly fees.</p></div>
  <div class="svc-prices">
    <div class="svc-price reveal"><h3>Starter</h3><p class="svc-amt">$350</p><p>A one-page site: who you are, what you offer, hours, location and contact.</p><ul><li>Mobile-first design</li><li>Contact links and map</li><li>Launch on your domain</li></ul></div>
    <div class="svc-price svc-main reveal" style="--d:90ms"><h3>Business</h3><p class="svc-amt">$750</p><p>Up to five pages, with a menu, price list or services, photos and reviews.</p><ul><li>Everything in Starter</li><li>Smooth scroll and hover animations</li><li>Booking or ordering button linked to your existing provider</li><li>Basic Google setup</li></ul></div>
    <div class="svc-price reveal" style="--d:180ms"><h3>Signature</h3><p class="svc-amt">$1,400</p><p>Up to ten pages and a homepage designed to stand out from every competitor nearby.</p><ul><li>Everything in Business</li><li>Custom animated hero and page transitions</li><li>Animated menus, galleries or tour cards</li><li>Three rounds of changes</li></ul></div>
  </div>
  <p class="svc-fine reveal">Prices in US dollars; UK clients are quoted in pounds. Payments and bookings use services you already trust, like Square, Stripe, Calendly or your booking system, linked from the site. We don’t handle your customers’ payments.</p>
</section>

<section class="wrap sec" id="teams">
  <div class="sec-head"><h2 class="h2" data-words="scroll">Custom versions for teams</h2><p class="reveal">The apps stay free for everyone. For firms that need more, we build a private version around how your team works.</p></div>
  <div class="svc-teams">
    <div class="svc-team svc-team-main reveal" style="--c: var(--ws)">
      <img src="/assets/img/writeshaper-icon.png" width="56" height="56" alt="">
      <h3>Your firm’s private writing assistant</h3>
      <p>Built on Writeshaper. It runs fully offline, so client letters, contracts and patient notes never leave the computer. Made for law firms, accountants, clinics and HR teams that can’t send client text to cloud AI tools.</p>
      <ul><li>Writes in your house style and tone</li><li>Knows your terms, names and spellings, and never “corrects” them</li><li>Your own buttons, like “Formal letter” or “Client-friendly”</li><li>Your name and logo, with an installer your IT team can roll out</li></ul>
      <p class="svc-amt-sm">From $500 · optional support from $50/month</p>
    </div>
    <div class="svc-team reveal" style="--d:90ms; --c: var(--cs)">
      <img src="/assets/img/captionshaper-icon.png" width="48" height="48" alt="">
      <h3>Captionshaper for agencies</h3>
      <p>Your brand fonts, colours and caption styles as one-click presets, so every editor’s videos match.</p>
      <p class="svc-amt-sm">From $300</p>
    </div>
    <div class="svc-team reveal" style="--d:180ms; --c: var(--fs)">
      <img src="/assets/img/fileshaper-icon.png" width="48" height="48" alt="">
      <h3>Fileshaper for offices</h3>
      <p>One-click buttons for your exact jobs, like “Compress for our email limit” or “Merge and sign contract”.</p>
      <p class="svc-amt-sm">From $300</p>
    </div>
  </div>
  <div class="hero-cta reveal" style="margin-top:28px"><a class="btn btn-primary btn-lg" href="/contact/">Ask for a free proposal ${ic('arrow')}</a><a class="btn btn-ghost btn-lg" href="${siteIn(WS, 'en')}">Try Writeshaper free</a></div>
</section>

<section class="wrap-narrow sec doc" style="--c:#f4f3f8">
  <h2>How it works</h2>
  <ol class="wk-decisions">
    <li><b>Free mockup.</b> We design your new homepage first, before you pay anything.</li>
    <li><b>Agree and start.</b> A short written agreement, then 50% to begin.</li>
    <li><b>Build and review.</b> About two weeks (three for Signature), with two rounds of changes included.</li>
    <li><b>Launch.</b> Your site goes live on your domain and you pay the second half.</li>
  </ol>
  <h2>What every site includes</h2>
  <ul class="wk-list">
    <li>Built to the WCAG 2.2 AA accessibility standard: readable contrast, keyboard navigation, image descriptions.</li>
    <li>Fast on phones, with no heavy page builder. Animations respect visitors who turn motion off.</li>
    <li>No tracking or cookie banner unless you ask for analytics.</li>
    <li>You own the site and the domain.</li>
  </ul>
  <p class="svc-fine">You stay responsible for your content and your legal pages, such as a privacy policy. We build to accessibility standards but don’t give legal advice.</p>
  <div class="hero-cta" style="margin-top:36px"><a class="btn btn-primary btn-lg" href="/contact/">Get in touch ${ic('arrow')}</a></div>
</section>`,
});

/* ---------- press kit (English only; footer link) ---------- */
const PRESS_APPS = [
  ['fileshaper', 'Fileshaper', 'https://hollowbit.dev/fileshaper/', '/assets/img/fileshaper-app.webp'],
  ['captionshaper', 'Captionshaper', 'https://hollowbit.dev/captionshaper/', '/assets/img/captionshaper-app.webp'],
  ['diskshaper', 'Diskshaper', 'https://hollowbit.dev/diskshaper/', '/assets/img/diskshaper-app.webp'],
  ['writeshaper', 'Writeshaper', 'https://hollowbit.dev/writeshaper/', '/assets/img/writeshaper-app.webp'],
  ['startshaper', 'Startshaper', 'https://hollowbit.dev/startshaper/', '/assets/img/startshaper-app.webp'],
  ['lightshaper', 'Lightshaper', 'https://hollowbit.dev/lightshaper/', '/assets/img/lightshaper-app.webp'],
  ['clipshaper', 'Clipshaper', 'https://hollowbit.dev/clipshaper/', '/press/screenshots/clipshaper-app.png'],
  ['moveshaper', 'Moveshaper', 'https://hollowbit.dev/moveshaper/', '/assets/img/moveshaper-app.webp'],
  ['melodyshaper', 'Melodyshaper', 'https://hollowbit.dev/melodyshaper/', '/assets/img/melodyshaper-app.webp'],
  ['pause-anything', 'Pause Anything', 'https://hollowbit.dev/pause-anything/', '/assets/img/pause-anything-app.webp'],
  ['dropexe', 'DropExe', 'https://hollowbit.dev/dropexe/', '/assets/img/dropexe-library.webp'],
  ['fuseduo', 'Fuseduo', 'https://fuseduo.com/', '/fuseduo/assets/img/app-board.webp'],
];
const PRESS_BLURB = { fuseduo: 'Drop one Mac app onto another and get a working automation between them, explained in plain English before anything runs.' };
const PRESS_FACTS = [
  ['Studio', 'Hollowbit Studio'], ['Founder', 'Elvis Zygmanta'], ['Started', 'November 2026'], ['Languages', 'Sites in 6 languages'],
  ['Apps', '12 free, plus Tillbar (paid)'], ['Platforms', 'Mac and Windows'], ['Price', 'Free apps have no ads, accounts or tiers. Tillbar is $9 once'], ['Source', 'Free apps are open source on GitHub'],
];
// Press assets are gathered from each app's repo on every build, so new icons and screenshots show up by themselves.
// A new app only needs a line in PRESS_APPS above (and its folder next to this one on the Desktop).
{
  const { execFileSync } = await import('node:child_process');
  const { existsSync, statSync, copyFileSync, rmSync } = await import('node:fs');
  const desk = resolve(root, '..'), pk = resolve(root, 'press');
  for (const d of ['logos', 'icons', 'screenshots']) mkdirSync(resolve(pk, d), { recursive: true });
  const fresh = (src, dst) => existsSync(src) && (!existsSync(dst) || statSync(src).mtimeMs > statSync(dst).mtimeMs);
  let changed = false;
  for (const f of ['hollowbit-logo-color.png', 'hollowbit-logo-dark.png', 'hollowbit-logo-light.png', 'hollowbit-mark-white.png', 'hollowbit-mark-black.png', 'hollowbit-mark.svg'])
    if (fresh(resolve(root, 'brand', f), resolve(pk, 'logos', f))) { copyFileSync(resolve(root, 'brand', f), resolve(pk, 'logos', f)); changed = true; }
  for (const [slug, name, , shot] of PRESS_APPS) {
    const icon = resolve(desk, name.replace(/ /g, ''), 'assets/icon.png'), iconOut = resolve(pk, 'icons', `${slug}-icon.png`);
    if (fresh(icon, iconOut)) { try { execFileSync('sips', ['-Z', '1024', icon, '--out', iconOut], { stdio: 'ignore' }); changed = true; } catch {} }
    const src = shot.startsWith('/press/') ? null : resolve(root, shot.slice(1)), shotOut = resolve(pk, 'screenshots', `${slug}-app.png`);
    if (src && fresh(src, shotOut)) { try { execFileSync('sips', ['-s', 'format', 'png', src, '--out', shotOut], { stdio: 'ignore' }); changed = true; } catch {} }
  }
  const zip = resolve(pk, 'hollowbit-press-kit.zip');
  if (changed || !existsSync(zip)) {
    try { rmSync(zip, { force: true }); execFileSync('zip', ['-qr', 'hollowbit-press-kit.zip', 'README.txt', 'logos', 'icons', 'screenshots'], { cwd: pk }); } catch (e) { console.warn('press zip failed:', e.message); }
  }
}
const press = () => page(LANGS[0], {
  path: '/press/', key: 'press', title: 'Press kit · Hollowbit Studio', enOnly: true,
  desc: 'Logos, app icons, screenshots, facts and descriptions for writing about Hollowbit Studio and its apps.',
  og: { id: 'press', kind: 'plain', h: 'Press kit.', sub: 'Logos, icons, screenshots and facts about Hollowbit Studio.' },
  body: `
<section class="wrap-narrow doc svc-hero">
  <h1 class="h1" data-words>Press kit.</h1>
  <p class="lead in-1">Everything you need to write about Hollowbit Studio and its apps. Use anything on this page freely, no need to ask.</p>
  <div class="hero-cta in-2"><a class="btn btn-primary btn-lg" href="/press/hollowbit-press-kit.zip" download>Download everything (.zip) ${ic('arrow')}</a><a class="btn btn-ghost btn-lg" data-email-link href="/contact/">Contact</a></div>
</section>

<section class="wrap sec">
  <div class="sec-head"><h2 class="h2" data-words="scroll">Fact sheet</h2></div>
  <dl class="pk-facts reveal">${PRESS_FACTS.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
</section>

<section class="wrap-narrow sec doc">
  <h2>Short description</h2>
  <p class="pk-copy">Hollowbit Studio is an independent software studio making simple apps for Mac and Windows. Its free apps never upload your files, and it also makes Tillbar, a paid Mac app, and takes on custom work for businesses. Each free app replaces a website or subscription with an app that does the job on your own computer, with no ads, no accounts and no watermarks.</p>
  <h2>Long description</h2>
  <p class="pk-copy">Hollowbit Studio is an independent studio run by Elvis Zygmanta. It started with a simple annoyance: everyday jobs like shrinking a video, converting a photo or adding subtitles meant uploading files to a website, waiting in a queue and paying to remove a watermark.</p>
  <p class="pk-copy">Each free Hollowbit app takes one of those jobs and does it offline, for free. The line-up covers file conversion (Fileshaper), subtitles (Captionshaper), storage cleaning (Diskshaper), writing help (Writeshaper), PC speed-ups (Startshaper), photo editing (Lightshaper), short clips from long videos (Clipshaper), moving to a new computer (Moveshaper), making music (Melodyshaper) and app automations (Fuseduo).</p>
  <p class="pk-copy">Every free app is open source, works with the Wi-Fi off and has no paid tier. Tillbar, a $9 Mac app that shows Stripe sales in the menu bar, is separate. There is no tracking in the apps or on the websites.</p>
  <h2>About the founder</h2>
  <p class="pk-copy">Elvis Zygmanta is the founder of Hollowbit Studio. Elvis designs and releases the studio’s apps, websites and videos, and runs its community on Discord.</p>
</section>

<section class="wrap sec">
  <div class="sec-head"><h2 class="h2" data-words="scroll">Logos</h2><p class="reveal">PNG at 2048 px, plus the mark as SVG. Please don’t stretch, recolour or add effects.</p></div>
  <div class="pk-logos">
    ${[['hollowbit-logo-color.png', 'Colour', 'pk-dark'], ['hollowbit-logo-dark.png', 'Dark', 'pk-dark'], ['hollowbit-logo-light.png', 'Light', 'pk-light'], ['hollowbit-mark-white.png', 'Mark, white', 'pk-dark'], ['hollowbit-mark-black.png', 'Mark, black', 'pk-light'], ['hollowbit-mark.svg', 'Mark, SVG', 'pk-light']].map(([f, n, bg], i) => `<a class="pk-logo reveal ${bg}" style="--d:${i * 60}ms" href="/press/logos/${f}" download><span class="pk-swatch"><img src="/press/logos/${f}" alt="Hollowbit ${esc(n)} logo" loading="lazy"></span><span>${esc(n)}</span></a>`).join('')}
  </div>
</section>

<section class="wrap sec">
  <div class="sec-head"><h2 class="h2" data-words="scroll">The apps</h2><p class="reveal">Icons at 1024 px and a screenshot for each app.</p></div>
  <div class="pk-apps">
    ${PRESS_APPS.map(([slug, name, url, shot], i) => {
      const blurb = PRESS_BLURB[slug] || LANGS[0].products?.[slug]?.blurb || '';
      return `<article class="pk-app reveal" style="--d:${(i % 3) * 70}ms">
      <a class="pk-shot" href="/press/screenshots/${slug}-app.png" download><img src="${shot}" alt="${esc(name)} screenshot" loading="lazy"></a>
      <div class="pk-app-txt"><img class="pk-icon" src="/press/icons/${slug}-icon.png" alt="" width="44" height="44" loading="lazy"><div><h3>${esc(name)}</h3><p>${esc(blurb)}</p>
      <p class="pk-links"><a href="${url}">Website</a><a href="https://github.com/hollowbit-dev/${slug}">GitHub</a><a href="/press/icons/${slug}-icon.png" download>Icon</a><a href="/press/screenshots/${slug}-app.png" download>Screenshot</a></p></div></div>
    </article>`; }).join('')}
  </div>
</section>

<section class="wrap-narrow sec doc">
  <h2>Links</h2>
  <ul class="wk-list">
    <li>Website: <a href="https://hollowbit.dev/">hollowbit.dev</a></li>
    <li>GitHub: <a href="https://github.com/hollowbit-dev">github.com/hollowbit-dev</a></li>
    <li>Discord: <a href="https://discord.gg/ENSTjVpJj8">discord.gg/ENSTjVpJj8</a></li>
    <li>Social: @hollowbitstudio on X, YouTube, TikTok, Instagram and Reddit</li>
  </ul>
  <div class="hero-cta" style="margin-top:32px"><a class="btn btn-primary btn-lg" data-email-link href="/contact/"><span data-email>Get in touch</span> ${ic('arrow')}</a></div>
</section>`,
});

/* ---------- write ---------- */
const out = {};
// Apps whose website is built in their own repo and published under this domain.
const SITE_APPS = ['fileshaper', 'captionshaper', 'diskshaper', 'writeshaper', 'clipshaper'];
const pageLabel = (html, fallback) => {
  const m = /<title[^>]*>([^<]+)<\/title>/i.exec(html || '');
  return (m ? m[1] : fallback).replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/\s*[·|]\s*(Hollowbit Studio|Fileshaper|Captionshaper|Diskshaper|Writeshaper|Clipshaper)\s*$/, '').trim();
};
// Every English page of an app's own site, read from that app's built sitemap.
const appLinks = (p) => {
  const dir = resolve(root, '..', p.name, 'docs');
  let xml = '';
  try { xml = readFileSync(resolve(dir, 'sitemap.xml'), 'utf8'); } catch { console.warn(`WARNING: ${p.name}: no local sitemap, its pages are missing from /sitemap/.`); return [[p.site, p.name]]; }
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => u.startsWith(p.site) && !/^(es|fr|de|ru|zh)\//.test(u.slice(p.site.length))).map((u) => {
    const rel = u.slice(p.site.length);
    let html = '';
    try { html = readFileSync(resolve(dir, !rel || rel.endsWith('/') ? `${rel}index.html` : rel), 'utf8'); } catch {}
    return [u, rel ? pageLabel(html, rel) : p.name];
  });
};
const sitemapPage = () => {
  const studio = [['/', 'Home'], ['/holloby/', 'Holloby'], ['/labs/', 'Hollowbit Labs'], ['/download/', 'Download all apps'], ['/about/', 'About'], ['/work/', 'Case studies'], ['/services/', 'Services'], ['/press/', 'Press kit'], ['/contact/', 'Contact'], ['/donate/', 'Donate'], ['/privacy/', 'Privacy']];
  const groups = [['Hollowbit Studio', studio], ...ORDER.map((k) => {
    const p = P[k];
    const links = SITE_APPS.includes(k) ? appLinks(p) : [[`/${k}/`, p.name]];
    return [p.name, [...links, [`/work/${k}/`, `How ${p.name} was made`]]];
  }), ['Fuseduo', [['https://fuseduo.com/', 'Fuseduo'], ['https://fuseduo.com/how-it-works/', 'How it works'], ['https://fuseduo.com/safety/', 'Safety'], ['https://fuseduo.com/support/', 'Support']]]];
  return page(LANGS[0], {
    path: '/sitemap/', key: 'sitemap', enOnly: true, title: 'All pages · Hollowbit Studio',
    desc: 'Every app, guide, free tool and page from Hollowbit Studio in one list.',
    body: `
<section class="wrap sm-page"><h1 class="h1">All pages.</h1><p class="lead">Every app, guide and free tool from Hollowbit Studio.</p><div class="sm-grid">${groups.map(([h, links]) => `<nav class="sm-group" aria-label="${esc(h)}"><h2>${esc(h)}</h2>${links.map(([u, l]) => `<a href="${u}">${esc(l)}</a>`).join('')}</nav>`).join('')}</div></section>`,
  });
};
for (const L of LANGS) {
  const d = L.lang === 'en' ? '' : `${L.lang}/`;
  Object.assign(out, {
    [`${d}index.html`]: home(L),
    ...(d ? { [`${d}fileshaper/index.html`]: forward(L, FS), [`${d}captionshaper/index.html`]: forward(L, CS) } : {}),
    [`${d}startshaper/index.html`]: productPage(L, SS, LS),
    [`${d}lightshaper/index.html`]: productPage(L, LS, MV),
    [`${d}moveshaper/index.html`]: productPage(L, MV, MS),
    [`${d}melodyshaper/index.html`]: productPage(L, MS, LS),
    [`${d}dropexe/index.html`]: productPage(L, DX, PA),
    [`${d}pause-anything/index.html`]: productPage(L, PA, DX),
    [`${d}download/index.html`]: download(L),
    [`${d}labs/index.html`]: labsPage(L),
    [`${d}about/index.html`]: about(L),
    [`${d}contact/index.html`]: contact(L),
    [`${d}donate/index.html`]: donate(L),
    [`${d}privacy/index.html`]: privacy(L),
  });
}
out['404.html'] = notFound(LANGS[0]);
// People type the name without the dash.
out['pauseanything/index.html'] = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Pause Anything</title><meta name="robots" content="noindex"><link rel="canonical" href="${ORIGIN}/pause-anything/"><meta http-equiv="refresh" content="0; url=${ORIGIN}/pause-anything/"><script>location.replace('${ORIGIN}/pause-anything/' + location.hash)</script></head><body><a href="${ORIGIN}/pause-anything/">Pause Anything</a></body></html>`;
out['work/index.html'] = workIndex();
out['holloby/index.html'] = page(LANGS[0], { path: '/holloby/', key: 'holloby', enOnly: true, cls: 'hy-body', title: 'Holloby, the AI assistant by Hollowbit Studio', desc: 'Holloby is an AI assistant that you can use in your browser. It chats, plans a job and asks before it does it.', og: { id: 'holloby', kind: 'plain', h: 'Give it the job. It asks first.', sub: 'Holloby, the AI assistant by Hollowbit Studio.' }, body: hyBody });
out['services/index.html'] = services();
out['press/index.html'] = press();
for (const w of WORK) out[`work/${w.slug}/index.html`] = workPage(w);
out['sitemap/index.html'] = sitemapPage();
// Root-relative links become relative, so pages also work opened straight from the folder.
// 404.html keeps absolute paths: GitHub Pages serves it at any depth.
const relink = (html, f) => {
  if (f === '404.html') return html;
  const up = '../'.repeat(f.split('/').length - 1);
  return html.replace(/(href|src)="\/(?!\/)([^"]*)"/g, (_, a, p) => `${a}="${up}${p === '' ? (up ? '' : './') : p}"`);
};
for (const [f, raw] of Object.entries(out)) {
  const p = resolve(root, f);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, relink(raw, f));
}
writeFileSync(resolve(root, 'site/og.json'), JSON.stringify(OG, null, 1));
writeFileSync(resolve(root, 'assets/style.css'), readFileSync(resolve(root, 'site/main.css'), 'utf8') + '\n' + (readFileSync(resolve(root, 'site/demo.css'), 'utf8') + hyCss + lbCss));
// Fileshaper and Captionshaper are left out: their own domains have their own sitemaps.
const paths = ['/', '/startshaper/', '/lightshaper/', '/moveshaper/', '/melodyshaper/', '/dropexe/', '/pause-anything/', '/labs/', '/download/', '/about/','/contact/', '/donate/', '/privacy/'];
const workPaths = ['/holloby/', '/work/', '/services/', '/press/', '/sitemap/', ...WORK.map((w) => `/work/${w.slug}/`)];
const u = (code, p) => `${ORIGIN}${code === 'en' ? '' : `/${code}`}${p}`;
writeFileSync(resolve(root, 'sitemap-pages.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${paths.flatMap((p) => LANGS.map((L) => `  <url><loc>${u(L.lang, p)}</loc>${LANGS.map((a) => `<xhtml:link rel="alternate" hreflang="${a.html}" href="${u(a.lang, p)}"/>`).join('')}</url>`)).join('\n')}
${workPaths.map((p) => `  <url><loc>${u('en', p)}</loc></url>`).join('\n')}
</urlset>
`);
// The master sitemap: submit this one address and search engines find every page of every app.
writeFileSync(resolve(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['sitemap-pages.xml', ...SITE_APPS.map((k) => `${k}/sitemap.xml`)].map((f) => `  <sitemap><loc>${ORIGIN}/${f}</loc></sitemap>`).join('\n')}
</sitemapindex>
`);
// A plain summary of the studio for AI search tools.
writeFileSync(resolve(root, 'llms.txt'), `# Hollowbit Studio

> Independent software studio making simple apps for Mac and Windows: free, open-source apps that run on your own computer, the paid Mac app Tillbar, and websites and custom software for businesses.

## Free apps
Fuseduo, Pause Anything and DropExe are Mac only.
${ORDER.map((k) => `- [${P[k].name}](${P[k].site}): ${LANGS[0].products[k].blurb} Source: ${P[k].source}`).join('\n')}
- [Fuseduo](https://fuseduo.com/): Turns two Mac apps into a working automation. Drag one onto the other. Source: https://github.com/hollowbit-dev/fuseduo

## Paid
- [Tillbar](${TILLBAR_URL}): ${TILLBAR.en.blurb}
- [Services](${ORIGIN}/services/): Websites for small businesses, and private custom versions of the apps for teams.

## AI assistant
- [Holloby](${ORIGIN}/holloby/): A web assistant that chats and shrinks videos in the browser after asking first. Uses an open model through OpenRouter, so it is not offline.

## Robotics
- [Hollowbit Labs](${ORIGIN}/labs/): Building Pebble, a small desk robot that talks back, in short videos. [Instagram](${LABS_IG}), [YouTube](${LABS_YT}).

## Studio
- [All downloads](${ORIGIN}/download/)
- [About](${ORIGIN}/about/)
- [Privacy](${ORIGIN}/privacy/)
- [Press kit](${ORIGIN}/press/)
- [GitHub](https://github.com/hollowbit-dev)
`);
console.log('built', Object.keys(out).length, 'pages in', LANGS.length, 'languages | fileshaper', FS.version, '| captionshaper', CS.version, '| diskshaper', DS.version, '| startshaper', SS.version, '| lightshaper', LS.version, '| moveshaper', MV.version, '| melodyshaper', MS.version);
// Fuseduo's own pages (/fuseduo/) are built by their own script.
await import('./fuseduo.mjs');
