// Hollowbit Labs, the robotics side of the studio: the big home page section and its styles.
export const LABS_IG = 'https://www.instagram.com/hollowbit.labs';
export const LABS_YT = 'https://www.youtube.com/@hollowbitlabs';
export const LABS = {
  en: { h: 'We make robots too.', p: 'This is Pebble, a small desk robot who talks back. Hollowbit Labs is where he gets built, one short video at a time.', ig: 'Follow on Instagram', yt: 'Watch on YouTube', v: 'The build so far', all: 'All videos', alt: 'Pebble, a round desk robot with two lilac eyes, on a desk next to his speaker' },
  es: { h: 'También hacemos robots.', p: 'Este es Pebble, un pequeño robot de escritorio que te contesta. En Hollowbit Labs lo construimos, un vídeo corto cada vez.', ig: 'Seguir en Instagram', yt: 'Ver en YouTube', v: 'La construcción hasta ahora', all: 'Todos los vídeos', alt: 'Pebble, un robot de escritorio redondo con dos ojos lila, junto a su altavoz' },
  fr: { h: 'On fait aussi des robots.', p: 'Voici Pebble, un petit robot de bureau qui vous répond. Hollowbit Labs, c’est là qu’il se construit, une courte vidéo à la fois.', ig: 'Suivre sur Instagram', yt: 'Voir sur YouTube', v: 'La construction jusqu’ici', all: 'Toutes les vidéos', alt: 'Pebble, un robot de bureau rond aux deux yeux lilas, à côté de son haut-parleur' },
  de: { h: 'Wir bauen auch Roboter.', p: 'Das ist Pebble, ein kleiner Schreibtischroboter, der Antworten gibt. Bei Hollowbit Labs entsteht er, ein kurzes Video nach dem anderen.', ig: 'Auf Instagram folgen', yt: 'Auf YouTube ansehen', v: 'Der Bau bisher', all: 'Alle Videos', alt: 'Pebble, ein runder Schreibtischroboter mit zwei lila Augen, neben seinem Lautsprecher' },
  ru: { h: 'Роботов мы тоже делаем.', p: 'Это Pebble, маленький настольный робот, который умеет отвечать. В Hollowbit Labs мы собираем его и показываем это в коротких видео.', ig: 'Подписаться в Instagram', yt: 'Смотреть на YouTube', v: 'Что уже сделано', all: 'Все видео', alt: 'Pebble, круглый настольный робот с двумя сиреневыми глазами, рядом со своим динамиком' },
  zh: { h: '我们也做机器人。', p: '这是 Pebble，一个会回话的小型桌面机器人。Hollowbit Labs 用一条条短视频记录他的诞生。', ig: '在 Instagram 关注', yt: '在 YouTube 观看', v: '目前的进展', all: '全部视频', alt: 'Pebble，一个有两只淡紫色眼睛的圆形桌面机器人，旁边是他的扬声器' },
};
// The page at /labs/ (the link in the Labs bios).
export const LABS_PAGE = {
  en: { h: 'This is Pebble.', p: 'He’s a small desk robot who talks back. Hollowbit Labs is building him, one short video at a time.' },
  es: { h: 'Este es Pebble.', p: 'Es un pequeño robot de escritorio que te contesta. En Hollowbit Labs lo construimos, un vídeo corto cada vez.' },
  fr: { h: 'Voici Pebble.', p: 'C’est un petit robot de bureau qui vous répond. Hollowbit Labs le construit, une courte vidéo à la fois.' },
  de: { h: 'Das ist Pebble.', p: 'Ein kleiner Schreibtischroboter, der Antworten gibt. Hollowbit Labs baut ihn, ein kurzes Video nach dem anderen.' },
  ru: { h: 'Это Pebble.', p: 'Маленький настольный робот, который умеет отвечать. Hollowbit Labs собирает его и показывает это в коротких видео.' },
  zh: { h: '这是 Pebble。', p: '一个会回话的小型桌面机器人。Hollowbit Labs 用一条条短视频记录他的诞生。' },
};
// Newest first. Titles are the real YouTube titles, so they stay in English.
const VIDEOS = [['yS1BoZFBS_w', 'cant-see', 'My robot can’t see you'], ['074aFx2qlMg', 'body', 'My robot hates the body I made him'], ['joTySqOguxk', 'two-brains', 'I gave my robot two brains'], ['CPvkV1hHtDo', 'brain', 'My robot doesn’t have a brain']];
export const labs = (lang, icon, own = false) => { const t = { ...LABS[lang], ...(own ? LABS_PAGE[lang] : {}) }, H = own ? 'h1' : 'h2', V = own ? 'h2' : 'h3', load = own ? 'fetchpriority="high"' : 'loading="lazy"'; return `
<section class="lb${own ? ' lb-own' : ''}" id="labs" aria-labelledby="labs-h">
  <div class="lb-stage">
    <div class="lb-scene" data-pebble><picture><source media="(max-width: 900px)" srcset="/assets/img/labs/pebble-phone.webp" width="1600" height="938"><img src="/assets/img/labs/pebble.webp" width="2560" height="1500" ${load} decoding="async" alt="${t.alt}"></picture><div class="lb-face" aria-hidden="true"><div class="lb-eyes"><i></i><i></i></div></div></div>
    <div class="wrap lb-copy">
      <p class="lb-name reveal">Hollowbit Labs</p>
      <${H} class="lb-h" id="labs-h" data-words="scroll">${t.h}</${H}>
      <p class="lb-p reveal">${t.p}</p>
      <div class="lb-cta reveal"><a class="btn btn-primary btn-lg" href="${LABS_IG}" rel="me noopener">${icon('Instagram')}<span class="lb-long">${t.ig}</span><span class="lb-short">Instagram</span></a><a class="btn btn-ghost btn-lg" href="${LABS_YT}" rel="me noopener">${icon('YouTube')}<span class="lb-long">${t.yt}</span><span class="lb-short">YouTube</span></a></div>
    </div>
  </div>
  <div class="wrap lb-vids">
    <div class="lb-vh"><${V}>${t.v}</${V}><a href="${LABS_YT}/shorts" rel="noopener">${t.all}</a></div>
    <div class="lb-row">${VIDEOS.map(([id, img, title]) => `<a class="lb-v" href="https://www.youtube.com/shorts/${id}" rel="noopener"><span><img src="/assets/img/labs/${img}.webp" width="640" height="640" loading="lazy" decoding="async" alt=""></span><b lang="en">${title}</b></a>`).join('')}</div>
  </div>
</section>
`; };
export const css = `
/* ---------- Hollowbit Labs ---------- */
.lb { position: relative; margin-top: clamp(96px, 14vh, 150px); scroll-margin-top: 0; overflow: clip; }
.lb-own { margin-top: -70px; }
.lb-own .lb-copy { padding-top: clamp(100px, 10vw, 150px); }
.lb-more { padding-top: clamp(48px, 7vw, 88px); }
.lb-short { display: none; }
.lb-stage { position: relative; max-width: 1800px; margin: 0 auto; aspect-ratio: 2560 / 1500; }
.lb-scene { position: absolute; left: 50%; bottom: 0; width: 100%; aspect-ratio: 2560 / 1500; transform: translateX(-50%); -webkit-mask-image: linear-gradient(transparent, #000 34%, #000 84%, transparent); mask-image: linear-gradient(transparent, #000 34%, #000 84%, transparent); }
.lb-scene img { width: 100%; height: 100%; }
/* The photo has his screen switched off; these are the eyes he really has, drawn live. */
.lb-face { position: absolute; left: 61.69%; top: 61.35%; width: 23.6%; aspect-ratio: 1; transform: translate(-50%, -50%); border-radius: 50%; overflow: hidden; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.lb-eyes { position: absolute; inset: 0; }
.lb-eyes i { position: absolute; top: 27%; width: 25%; height: 37%; border-radius: 50%; background: #dfb9f6; transition: transform .11s ease-in-out, clip-path .25s var(--ease); clip-path: inset(0 0 0 0); }
.lb-eyes i:first-child { left: 20%; } .lb-eyes i:last-child { right: 20%; }
.lb-eyes.blink i { transform: scaleY(.06); }
.lb-eyes.happy i { clip-path: inset(0 0 42% 0); transform: translateY(12%); }
.lb-copy { position: relative; z-index: 1; padding-top: clamp(24px, 5vw, 84px); pointer-events: none; }
.lb-copy a { pointer-events: auto; }
.lb-name { font-size: clamp(18px, 1.6vw, 22px); font-weight: 600; letter-spacing: -.02em; color: #dfb9f6; }
.lb-h { margin-top: 10px; max-width: 9.5em; font-size: clamp(46px, 8vw, 116px); line-height: .96; letter-spacing: -.045em; }
.lb-p { margin-top: clamp(16px, 2vw, 26px); max-width: 35ch; font-size: clamp(17px, 1.5vw, 20px); line-height: 1.5; color: #d9d5e0; }
.lb-cta { margin-top: clamp(22px, 2.4vw, 34px); display: flex; flex-wrap: wrap; gap: 12px; }
.lb-vids { position: relative; padding-top: 8px; }
.lb-vh { display: flex; align-items: baseline; justify-content: space-between; gap: 20px; margin-bottom: 20px; }
.lb-vh :is(h2, h3) { font-size: 22px; letter-spacing: -.025em; }
.lb-vh a { font-size: 15px; color: var(--text-2); padding: 10px 0; text-decoration: underline; text-decoration-color: var(--line-2); text-underline-offset: 4px; } .lb-vh a:hover { color: var(--text); }
.lb-row { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
.lb-v span { display: block; aspect-ratio: 1; border-radius: 22px; overflow: hidden; background: var(--bg-1); }
.lb-v img { width: 100%; height: 100%; object-fit: cover; transition: transform .7s var(--ease); } .lb-v:hover img { transform: scale(1.04); }
.lb-v b { display: block; margin-top: 14px; font-size: 16.5px; line-height: 1.35; font-weight: 500; text-wrap: balance; }
@media (min-width: 1801px) { .lb-stage { -webkit-mask-image: linear-gradient(90deg, transparent, #000 14%, #000 82%, transparent); mask-image: linear-gradient(90deg, transparent, #000 14%, #000 82%, transparent); } }
@media (max-width: 900px) {
  .lb-stage { aspect-ratio: auto; padding-bottom: 92vw; }
  .lb-scene { width: 215vw; transform: translateX(-61.69%); bottom: -14vw; -webkit-mask-image: linear-gradient(transparent, #000 45%, #000 78%, transparent 97%); mask-image: linear-gradient(transparent, #000 45%, #000 78%, transparent 97%); }
  .lb-row { grid-template-columns: 1fr 1fr; gap: 24px 12px; }
}
/* Phones, and Instagram's own browser, which takes a big slice of the height: he has to be on the first screen. */
@media (max-width: 640px) {
  .lb-long { display: none; } .lb-short { display: inline; }
  .lb-h { margin-top: 6px; } .lb-p { margin-top: 12px; }
  .lb-cta { margin-top: 18px; flex-wrap: nowrap; gap: 10px; } .lb-cta .btn { flex: 1 1 0; height: 50px; padding: 0 12px; }
  .lb-own .lb-copy { padding-top: 90px; }
  .lb-stage { padding-bottom: 80vw; }
  .lb-v span { border-radius: 18px; } .lb-v b { margin-top: 10px; font-size: 15px; }
}
@media (prefers-reduced-motion: reduce) { .lb-eyes i, .lb-v img { transition: none; } }
`;
