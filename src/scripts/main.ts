import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(SplitText, ScrollTrigger);

type Reel = { id: string; title: string; sector: string; seconds: number };

const root = document.documentElement;
const motionOK = matchMedia('(prefers-reduced-motion: no-preference)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = <T extends Element>(sel: string, el: ParentNode = document) => el.querySelector<T>(sel);
const $$ = <T extends Element>(sel: string, el: ParentNode = document) => [...el.querySelectorAll<T>(sel)];
const pad = (n: number, l = 2) => String(n).padStart(l, '0');

/* =====================================================================
   Hero
   ===================================================================== */
const h1 = $<HTMLElement>('[data-h1]');
const curtain = $<HTMLElement>('[data-curtain]');
const curtainCount = $<HTMLElement>('[data-curtain-count]');
const heroVideo = $<HTMLVideoElement>('[data-hero-video]');
const cards = $$<HTMLElement>('.fan .card');
const heroIn = $$<HTMLElement>('.hero [data-in]');
let heroSplit: SplitText | undefined;
let heroTl: gsap.core.Timeline | undefined;

// Resting pose of the three reels: side cards fan out behind the centre one.
// The cards form a ring: one in the centre, one on each side, the rest waiting behind.
let active = 0;
const slotOf = (el: HTMLElement) => {
  const n = cards.length;
  return (((Number(el.dataset.card) - active) % n) + n) % n;
};
const pose = (el: HTMLElement) => {
  const n = cards.length;
  const s = slotOf(el);
  if (s === 0) return { xPercent: 0, yPercent: 0, rotation: 0, scale: 1, opacity: 1, zIndex: 4, '--dim': 0 };
  if (s === 1) return { xPercent: 46, yPercent: 3, rotation: 7, scale: 0.82, opacity: 1, zIndex: 3, '--dim': 0.5 };
  if (s === n - 1) return { xPercent: -46, yPercent: 3, rotation: -7, scale: 0.82, opacity: 1, zIndex: 2, '--dim': 0.5 };
  // Waiting cards: next one sits beyond the right card, the one that just left beyond the left card.
  const side = s === 2 ? 1 : s === n - 2 ? -1 : 0;
  return { xPercent: side * 74, yPercent: 6, rotation: side * 12, scale: 0.64, opacity: 0, zIndex: 1, '--dim': 0.7 };
};

// The ring turns on its own: every card takes the centre in turn.
let turnCall: gsap.core.Tween | undefined;
const TURN_EVERY = 2.6;
function turn() {
  if (!document.hidden && scrollY < innerHeight * 0.9) {
    active = (active + 1) % cards.length;
    for (const c of cards) {
      const p = pose(c);
      gsap.set(c, { zIndex: p.zIndex });
      gsap.to(c, { ...p, duration: 1.1, ease: 'power3.inOut', overwrite: 'auto' });
    }
  }
  turnCall = gsap.delayedCall(TURN_EVERY, turn);
}
function startTurning(delay: number) {
  turnCall?.kill();
  if (cards.length > 3) turnCall = gsap.delayedCall(delay, turn);
}

function unveil() {
  clearTimeout((window as any).__introTimer);
  root.classList.remove('intro', 'intro-skip');
}

function runIntro(full: boolean) {
  if (!h1) return;
  heroTl?.kill();
  heroSplit?.revert();
  turnCall?.kill();
  active = 0;

  if (!motionOK) {
    unveil();
    for (const c of cards) gsap.set(c, pose(c));
    return;
  }

  heroSplit = SplitText.create(h1, { type: 'lines', mask: 'lines', linesClass: 'ln' });
  gsap.set([h1, ...heroIn, ...cards], { visibility: 'visible' });
  gsap.set(heroSplit.lines, { yPercent: 112 });
  gsap.set(heroIn, { opacity: 0, y: 18 });
  gsap.set(cards, { xPercent: 0, yPercent: 130, rotation: 0, scale: 0.7, opacity: 0 });

  heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  let at = 0;

  if (full && curtain && curtainCount) {
    const t = { v: 0 };
    root.classList.add('intro');
    gsap.set(curtain, { yPercent: 0 });
    heroTl
      .to(t, { v: 1, duration: 1, ease: 'none', onUpdate: () => (curtainCount.textContent = t.v.toFixed(2)) }, 0)
      .to(curtain, { yPercent: -100, duration: 0.85, ease: 'power4.inOut' }, 1.05)
      .add(() => {
        try {
          sessionStorage.setItem('intro', '1');
        } catch {}
      }, 1.1);
    at = 1.35;
  }

  heroTl
    .add(() => {
      if (heroVideo) {
        heroVideo.currentTime = 0;
        heroVideo.play().catch(() => {});
      }
    }, at)
    .to(heroSplit.lines, { yPercent: 0, duration: 1.1, stagger: 0.09 }, at)
    .add(() => {
      for (const c of cards) gsap.set(c, { zIndex: pose(c).zIndex });
    }, at)
    .to(cards, { ...({} as gsap.TweenVars), duration: 1.25, stagger: 0.07, xPercent: (_i, el) => pose(el).xPercent, yPercent: (_i, el) => pose(el).yPercent, rotation: (_i, el) => pose(el).rotation, scale: (_i, el) => pose(el).scale, opacity: (_i, el) => pose(el).opacity, '--dim': (_i, el) => pose(el)['--dim'] }, at + 0.1)
    .add(() => startTurning(TURN_EVERY), at + 1.5)
    .to(heroIn, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' }, at + 0.45)
    .add(() => root.classList.remove('intro', 'intro-skip'), full ? 1.9 : 0.01);

  // The pending classes are no longer needed once the script owns the initial state.
  if (!full) unveil();
  else clearTimeout((window as any).__introTimer);
}

document.fonts.ready.then(() => {
  runIntro(root.classList.contains('intro'));
  setupScroll();
});
$('[data-replay]')?.addEventListener('click', () => {
  window.scrollTo({ top: 0 });
  runIntro(true);
});

/* Hero video: visible pause control, and a timecode that follows the playback. */
const heroToggle = $<HTMLButtonElement>('[data-hero-toggle]');
const timecode = $<HTMLElement>('[data-timecode]');
if (heroVideo && heroToggle) {
  if (!motionOK) {
    // Keep the poster: do not autoplay and do not show the first frame.
    heroVideo.removeAttribute('autoplay');
    heroVideo.preload = 'none';
    heroVideo.load();
  }
  const sync = () => {
    heroToggle.textContent = heroVideo.paused ? 'Ver' : 'Pausa';
    heroToggle.setAttribute('aria-label', heroVideo.paused ? 'Reproducir el video' : 'Pausar el video');
  };
  heroToggle.addEventListener('click', () => (heroVideo.paused ? heroVideo.play() : heroVideo.pause()));
  heroVideo.addEventListener('play', sync);
  heroVideo.addEventListener('pause', sync);
  sync();
  if (timecode) {
    const tick = () => {
      const t = heroVideo.currentTime;
      timecode.textContent = `00:00:${pad(Math.floor(t))}:${pad(Math.floor((t % 1) * 24))}`;
    };
    heroVideo.addEventListener('timeupdate', tick);
  }
}

/* Pointer parallax on the reels and magnetic buttons (mouse only). */
if (motionOK && finePointer) {
  const hero = $<HTMLElement>('[data-hero]');
  if (hero && cards.length) {
    const movers = cards.map((c) => ({
      depth: 20,
      x: gsap.quickTo(c, 'x', { duration: 0.9, ease: 'power3.out' }),
      y: gsap.quickTo(c, 'y', { duration: 0.9, ease: 'power3.out' }),
    }));
    hero.addEventListener('pointermove', (e) => {
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      for (const m of movers) {
        m.x(-nx * m.depth);
        m.y(-ny * m.depth);
      }
    });
  }

  for (const el of $$<HTMLElement>('[data-magnetic]')) {
    const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * 0.28);
      y((e.clientY - (r.top + r.height / 2)) * 0.28);
    });
    el.addEventListener('pointerleave', () => {
      x(0);
      y(0);
    });
  }
}

/* =====================================================================
   Header and fullscreen menu
   ===================================================================== */
const top = $<HTMLElement>('[data-top]');
if (top) {
  let last = 0;
  addEventListener(
    'scroll',
    () => {
      const y = scrollY;
      top.classList.toggle('is-solid', y > 40);
      top.classList.toggle('is-hidden', y > 500 && y > last);
      last = y;
    },
    { passive: true },
  );
}

const menu = $<HTMLDialogElement>('[data-menu]');
const menuPanel = $<HTMLElement>('[data-menu-panel]');
const menuWords = $$<HTMLElement>('[data-menu-word]');
const menuSide = $$<HTMLElement>('[data-menu-side]');
const menuImg = $<HTMLImageElement>('[data-menu-img]');
let menuTl: gsap.core.Timeline | undefined;

function openMenu() {
  if (!menu || !menuPanel || menu.open) return;
  menu.showModal();
  if (!motionOK) return;
  menuTl?.kill();
  menuTl = gsap
    .timeline({ defaults: { ease: 'power4.out' } })
    .fromTo(menuPanel, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.75, ease: 'power4.inOut' }, 0)
    .fromTo(menuWords, { yPercent: 115 }, { yPercent: 0, duration: 0.9, stagger: 0.06 }, 0.3)
    .fromTo(menuSide, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 }, 0.45);
}

function closeMenu(): Promise<void> {
  return new Promise((resolve) => {
    if (!menu || !menuPanel || !menu.open) return resolve();
    const done = () => {
      menu.close();
      resolve();
    };
    if (!motionOK) return done();
    menuTl?.kill();
    menuTl = gsap
      .timeline({ onComplete: done })
      .to(menuWords, { yPercent: -115, duration: 0.4, stagger: 0.03, ease: 'power3.in' }, 0)
      .to(menuPanel, { clipPath: 'inset(0 0 100% 0)', duration: 0.6, ease: 'power4.inOut' }, 0.12);
  });
}

$('[data-menu-open]')?.addEventListener('click', openMenu);
$('[data-menu-close]')?.addEventListener('click', () => closeMenu());
menu?.addEventListener('cancel', (e) => {
  e.preventDefault();
  closeMenu();
});
for (const a of $$<HTMLAnchorElement>('[data-menu-link]')) {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    const target = $(a.getAttribute('href')!);
    closeMenu().then(() => target?.scrollIntoView({ behavior: motionOK ? 'smooth' : 'auto' }));
  });
  const preview = () => {
    if (!menuImg || !a.dataset.img || menuImg.getAttribute('src') === a.dataset.img) return;
    menuImg.src = a.dataset.img;
    if (motionOK) gsap.fromTo(menuImg, { scale: 1.12, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'power3.out' });
  };
  a.addEventListener('pointerenter', preview);
  a.addEventListener('focus', preview);
}

/* =====================================================================
   Portfolio wall and player
   ===================================================================== */
const reels: Reel[] = JSON.parse($('#reels-data')?.textContent ?? '[]');
const tiles = $$<HTMLButtonElement>('.tile');
const cursor = $<HTMLElement>('[data-cursor]');
const cursorX = cursor && gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3.out' });
const cursorY = cursor && gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3.out' });

for (const tile of tiles) {
  const v = $<HTMLVideoElement>('video', tile);
  if (!v) continue;
  const start = () => {
    if (!v.src) v.src = v.dataset.src!;
    v.play().then(() => tile.classList.add('is-playing')).catch(() => {});
  };
  const stop = () => {
    tile.classList.remove('is-playing');
    v.pause();
  };
  if (finePointer && motionOK) {
    tile.addEventListener('pointerenter', () => {
      start();
      cursor?.classList.add('is-on');
    });
    tile.addEventListener('pointerleave', () => {
      stop();
      cursor?.classList.remove('is-on');
    });
    tile.addEventListener('pointermove', (e) => {
      cursorX?.(e.clientX);
      cursorY?.(e.clientY);
    });
    tile.addEventListener('focus', start);
    tile.addEventListener('blur', stop);
  }
  tile.addEventListener('click', () => {
    stop();
    cursor?.classList.remove('is-on');
    openPlayer(Number(tile.dataset.reel));
  });
}

const player = $<HTMLDialogElement>('[data-player]');
const playerVideo = $<HTMLVideoElement>('[data-player-video]');
const playerTitle = $<HTMLElement>('[data-player-title]');
let current = 0;

function show(i: number) {
  if (!playerVideo || !playerTitle || !reels.length) return;
  current = (i + reels.length) % reels.length;
  const r = reels[current];
  playerTitle.textContent = `${pad(current + 1)} / ${pad(reels.length)} · ${r.title}`;
  playerVideo.poster = `/reels/${r.id}.jpg`;
  playerVideo.src = `/reels/${r.id}.mp4`;
  playerVideo.play().catch(() => {});
  if (motionOK) gsap.fromTo(playerVideo, { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: 'power3.out' });
}
function openPlayer(i: number) {
  if (!player) return;
  player.showModal();
  show(i);
}
$('[data-player-prev]')?.addEventListener('click', () => show(current - 1));
$('[data-player-next]')?.addEventListener('click', () => show(current + 1));
$('[data-player-close]')?.addEventListener('click', () => player?.close());
player?.addEventListener('close', () => {
  playerVideo?.pause();
  playerVideo?.removeAttribute('src');
  tiles[current]?.focus();
});
player?.addEventListener('click', (e) => {
  if (e.target === player) player.close();
});
player?.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') show(current - 1);
  if (e.key === 'ArrowRight') show(current + 1);
});
let touchX = 0;
player?.addEventListener('touchstart', (e) => (touchX = e.changedTouches[0].clientX), { passive: true });
player?.addEventListener(
  'touchend',
  (e) => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 60) show(current + (dx < 0 ? 1 : -1));
  },
  { passive: true },
);

/* Sector rows: a reel preview follows the pointer (mouse only). */
const follow = $<HTMLElement>('[data-follow]');
const followImg = $<HTMLImageElement>('[data-follow-img]');
const rows = $<HTMLElement>('[data-rows]');
if (follow && followImg && rows && finePointer && motionOK) {
  const fx = gsap.quickTo(follow, 'x', { duration: 0.5, ease: 'power3.out' });
  const fy = gsap.quickTo(follow, 'y', { duration: 0.5, ease: 'power3.out' });
  // Sits over the empty right side of the row so it never covers the copy.
  rows.addEventListener('pointermove', (e) => {
    const r = rows.getBoundingClientRect();
    fx(r.right - follow.offsetWidth - r.width * 0.07 + (e.clientX - (r.left + r.width / 2)) * 0.06);
    fy(e.clientY - follow.offsetHeight / 2);
  });
  rows.addEventListener('pointerleave', () => follow.classList.remove('is-on'));
  for (const a of $$<HTMLAnchorElement>('a', rows)) {
    a.addEventListener('pointerenter', () => {
      if (a.dataset.img) followImg.src = a.dataset.img;
      follow.classList.add('is-on');
    });
  }
}

/* Floating WhatsApp: appears once the hero is out of view. */
const fab = $<HTMLElement>('[data-fab]');
const heroSection = $('.hero');
if (fab && heroSection) {
  new IntersectionObserver(([entry]) => fab.classList.toggle('is-on', !entry.isIntersecting), { threshold: 0.15 }).observe(heroSection);
}

/* =====================================================================
   Scroll-driven motion
   ===================================================================== */
function setupScroll() {
  if (!motionOK) return;

  // Hero drifts away as the page starts to scroll.
  gsap.to('.fan', { yPercent: -14, scale: 0.94, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // Marquee and footer wordmark travel with the scroll (no autonomous motion).
  for (const row of $$<HTMLElement>('[data-marquee]')) {
    gsap.fromTo(row, { xPercent: 0 }, { xPercent: -22, ease: 'none', scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
  }
  gsap.fromTo('[data-foot-mark]', { xPercent: -5 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'bottom bottom', scrub: 0.6 } });

  // Big statements light up word by word.
  for (const el of $$<HTMLElement>('[data-words]')) {
    SplitText.create(el, {
      type: 'words',
      wordsClass: 'w',
      autoSplit: true,
      onSplit: (self) =>
        gsap.fromTo(
          self.words,
          { opacity: 0.14 },
          { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 55%', scrub: true } },
        ),
    });
  }

  // Section titles rise line by line.
  for (const el of $$<HTMLElement>('[data-title]')) {
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, { yPercent: 112, duration: 1.1, stagger: 0.1, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } }),
    });
  }

  // Wall: tiles unmask from below; the middle column travels at its own speed.
  ScrollTrigger.batch('.tile-media', {
    start: 'top 88%',
    once: true,
    onEnter: (els) => gsap.fromTo(els, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.2, stagger: 0.12, ease: 'power4.out' }),
  });
  gsap.set('.tile-media', { clipPath: 'inset(100% 0 0 0)' });
  const mm = gsap.matchMedia();
  mm.add('(min-width: 641px)', () => {
    gsap.to('.wall li:nth-child(3n + 2)', { y: -90, ease: 'none', scrollTrigger: { trigger: '.wall', start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // Sector rows and included items come in as a group.
  for (const sel of ['.rows li', '.defs > div', '.faq details']) {
    ScrollTrigger.batch(sel, {
      start: 'top 90%',
      once: true,
      onEnter: (els) => gsap.from(els, { opacity: 0, y: 34, duration: 0.9, stagger: 0.07, ease: 'power3.out' }),
    });
  }

  // Method: the section pins and the scroll scrubs through a 20-second reel.
  const scene = $<HTMLElement>('[data-scene]');
  const scrub = $<HTMLVideoElement>('[data-scrub]');
  const sceneTc = $<HTMLElement>('[data-scene-tc]');
  const segs = $$<HTMLElement>('[data-seg]');
  const beats = $$<HTMLElement>('[data-beat]');
  const bounds = [0, 1, 6, 15, 20];
  if (scene) {
    scene.classList.add('is-live');
    gsap.set(segs, { scaleX: 0 });
    beats[0]?.classList.add('is-on');
    ScrollTrigger.create({
      trigger: scene,
      start: 'top top',
      end: '+=240%',
      pin: true,
      scrub: true,
      // The floating button would cover the active beat on a phone.
      onToggle: (st) => fab?.classList.toggle('is-away', st.isActive),
      onUpdate: (st) => {
        const sec = st.progress * 20;
        if (sceneTc) sceneTc.textContent = `${sec.toFixed(1).padStart(4, '0')} s`;
        segs.forEach((s, i) => gsap.set(s, { scaleX: gsap.utils.clamp(0, 1, (sec - bounds[i]) / (bounds[i + 1] - bounds[i])) }));
        const active = sec >= 15 ? 3 : sec >= 6 ? 2 : sec >= 1 ? 1 : 0;
        beats.forEach((b, i) => b.classList.toggle('is-on', i === active));
        if (scrub && scrub.readyState >= 2 && scrub.duration) scrub.currentTime = st.progress * (scrub.duration - 0.05);
      },
    });
  }

  // Prices count up and the regular price is struck through in view.
  for (const el of $$<HTMLElement>('[data-count]')) {
    const end = Number(el.dataset.count);
    const o = { v: 0 };
    gsap.to(o, {
      v: end,
      duration: 1.4,
      ease: 'power3.out',
      onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString('en-US')),
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  }
  for (const s of $$<HTMLElement>('.price s')) {
    gsap.fromTo(s, { opacity: 0 }, { opacity: 1, duration: 0.6, delay: 1, scrollTrigger: { trigger: s, start: 'top 88%', once: true } });
  }
  ScrollTrigger.batch('.plan', {
    start: 'top 85%',
    once: true,
    onEnter: (els) => gsap.from(els, { opacity: 0, y: 50, duration: 1, stagger: 0.12, ease: 'power4.out' }),
  });

  // Process: the line draws with the scroll and the steps follow it.
  const stepsWrap = $<HTMLElement>('[data-steps]');
  if (stepsWrap) {
    gsap.fromTo('[data-steps-fill]', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: stepsWrap, start: 'top 80%', end: 'top 30%', scrub: true } });
    gsap.from('.steps li', { opacity: 0, y: 30, duration: 0.8, stagger: 0.14, ease: 'power3.out', scrollTrigger: { trigger: stepsWrap, start: 'top 80%', once: true } });
  }

  addEventListener('load', () => ScrollTrigger.refresh());
}

// Featured reels: the big button starts one with sound and pauses the others; native controls take over after that.
{
  const videos = [...document.querySelectorAll<HTMLVideoElement>('[data-feature]')];
  for (const video of videos) {
    const play = video.parentElement?.querySelector<HTMLButtonElement>('[data-feature-play]');
    if (!play) continue;
    play.addEventListener('click', () => void video.play());
    video.addEventListener('play', () => {
      play.hidden = true;
      for (const other of videos) if (other !== video) other.pause();
    });
    video.addEventListener('ended', () => (play.hidden = false));
  }
}
