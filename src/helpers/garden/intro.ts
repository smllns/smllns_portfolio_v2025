// the first-visit loader: a counter, an inverting block growing across, and the flower arriving in slices
import gsap from 'gsap';
import { dur, reduced } from './letters';

const SLICES = 9;

export interface Handover {
  angle: number;
  grow?: boolean;
  done?: () => void;
}

// a fake loading run, 0 to 100 in about 2.5 seconds with a short pause
function loading(tick: (p: number) => void, ms = 2600) {
  return new Promise<void>((done) => {
    if (reduced()) {
      tick(100);
      done();
      return;
    }
    const curve = (t: number) =>
      t < 0.35 ? (t / 0.35) * 0.42 : t < 0.5 ? 0.42 + ((t - 0.35) / 0.15) * 0.06 : t < 0.85 ? 0.48 + ((t - 0.5) / 0.35) * 0.44 : 0.92 + ((t - 0.85) / 0.15) * 0.08;
    let start = 0;
    const step = (now: number) => {
      start ||= now;
      const t = Math.min(1, (now - start) / ms);
      tick(Math.round(curve(t) * 100));
      if (t < 1) requestAnimationFrame(step);
      else done();
    };
    requestAnimationFrame(step);
  });
}

const make = (className: string, parent: HTMLElement = document.body) => {
  const el = document.createElement('div');
  el.className = className;
  parent.appendChild(el);
  return el;
};

// the flower picture over the plate, at the plate's size
function flowerOver(parent: HTMLElement, pic: string, plate: DOMRect, bright: number) {
  const im = document.createElement('img');
  im.src = pic;
  im.alt = '';
  im.className = 'garden-solo';
  im.style.setProperty('--bright', String(bright));
  im.style.left = `${plate.left + plate.width / 2}px`;
  im.style.top = `${plate.top + plate.height / 2}px`;
  im.style.width = `${plate.width}px`;
  parent.appendChild(im);
  return im;
}

// with `leave` there's no plate to hand the flower to (a project page), so it spins away
export async function introSlices(pic: string, plate: DOMRect, leave = false, bright = 1): Promise<Handover> {
  // the loader is already on the page from the first paint; make one if not
  let layer = document.querySelector<HTMLElement>('.garden-intro.boot');
  if (layer) layer.classList.remove('boot');
  else {
    layer = make('garden-intro');
    layer.innerHTML = '<div class="garden-loading"><small>Loading</small><b>000</b></div>';
  }
  const cover = layer;
  const count = layer.querySelector('b') as HTMLElement;
  const block = make('garden-inv');
  block.style.transform = 'scaleX(0)';

  const parts = Array.from({ length: SLICES }, (_, i) => {
    const im = flowerOver(layer, pic, plate, bright);
    im.style.clipPath = `inset(${(i / SLICES) * 100}% -5% ${100 - ((i + 1) / SLICES) * 100}% -5%)`;
    im.style.opacity = '0';
    return im;
  });
  // centred by GSAP only: x and y zeroed, or a loaded picture keeps the css offset and sits too high
  gsap.set(parts, { x: 0, y: 0, xPercent: -50, yPercent: -50 });
  let landed = 0;
  await loading((p) => {
    block.style.transform = `scaleX(${p / 100})`;
    count.textContent = String(p).padStart(3, '0');
    while (landed < SLICES && p >= ((landed + 1) * 100) / SLICES - 6) {
      const from = (landed % 2 ? 1 : -1) * Math.max(700, window.innerWidth * 0.5);
      gsap.fromTo(parts[landed], { x: from, opacity: 1 }, { x: 0, duration: dur(0.7), ease: 'expo.out' });
      landed++;
    }
  });
  await new Promise((r) => setTimeout(r, reduced() ? 0 : 450));

  // swap the slices for the whole picture once it can draw, so nothing blinks
  const whole = flowerOver(layer, pic, plate, bright);
  await whole.decode().catch(() => {});
  parts.forEach((im) => im.remove());

  // the block splits into six bars that slide away, showing the page under it
  // over a light page the bars keep the loader's own grey rather than inverting the page (solid)
  const open = (wait: number, solid = false) => {
    const bars = Array.from({ length: 6 }, (_, i) => {
      const b = make(solid ? 'garden-inv solid' : 'garden-inv');
      b.style.left = `${(i * 100) / 6}%`;
      b.style.width = `${100 / 6}%`;
      return b;
    });
    block.remove();
    layer.classList.add('open');
    document.documentElement.classList.remove('first-visit');
    setTimeout(() => {
      bars.forEach((b, i) =>
        gsap.to(b, { yPercent: i % 2 ? 101 : -101, duration: dur(0.8), delay: dur(i * 0.08), ease: 'expo.inOut', onComplete: () => b.remove() })
      );
    }, reduced() ? 0 : wait);
  };

  // the counter drops away digit by digit, last first
  const label = layer.querySelector('small') as HTMLElement;
  count.innerHTML = [...(count.textContent ?? '')].map((c) => `<i>${c}</i>`).join('');
  gsap.to(label, { opacity: 0, duration: dur(0.4) });
  const dropped = new Promise<void>((done) =>
    gsap.to(count.children, { yPercent: 110, duration: dur(0.7), ease: 'expo.inOut', stagger: { each: dur(0.07), from: 'end' }, onComplete: done })
  );

  if (leave) {
    // no page under it yet: the counter and the flower go first, on the loader's own ground, and the bars open
    // once the page is there (done)
    gsap.to(whole, { scale: 0, rotation: 200, opacity: 0, duration: dur(0.9), ease: 'power3.in', onComplete: () => whole.remove() });
    await Promise.all([dropped, new Promise((r) => setTimeout(r, reduced() ? 0 : 900))]);
    return {
      angle: 0,
      done: () => {
        open(0, true);
        cover.remove();
      },
    };
  }
  open(700);
  dropped.then(() => cover.remove());
  // the plate takes the flower now; the rest goes when the counter has left
  return { angle: 0, done: () => whole.remove() };
}
