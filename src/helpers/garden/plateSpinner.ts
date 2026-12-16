// the plate's flower always turns, its speed on a soft spring; once calm it turns slowly
interface PlateSpin {
  grow: (size: number) => void;
  calmDown: () => void;
}

export interface SpinningImage extends HTMLImageElement {
  spinSpeed?: number;
}

const SLOW = 8;

// three slow waves that never line up, so the breath is uneven but smooth (-1..1)
const breath = (t: number, ph: number[]) =>
  0.5 * Math.sin(t * 1.1 + ph[0]) +
  0.3 * Math.sin(t * 1.9 + ph[1]) +
  0.2 * Math.sin(t * 0.5 + ph[2]);

export function plateSpinner(
  el: SpinningImage,
  { size = 0, angle = 0, speed = 0, peak = 540 } = {},
  calm = false,
): PlateSpin {
  if (calm) return { grow() {}, calmDown() {} };

  let a = angle;
  let w = speed;
  let push = 0;
  let aim = peak;
  let stiff = 3.2;
  let s = size;
  let to = size;
  let last = 0;
  let beat = 0;
  let t = 0;
  let slow = false;
  const ph = [0, 0, 0].map(() => Math.random() * Math.PI * 2);

  el.dataset.spinning = '1';
  // rests while out of view and carries on when back
  let seen = true;
  let running = true;
  const watch = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    if (seen && !running && el.isConnected) {
      running = true;
      last = 0;
      requestAnimationFrame(tick);
    }
  });
  watch.observe(el);
  const paint = () => {
    el.style.transform = `scale(${s * (1 + 0.07 * beat * breath(t, ph))}) rotate(${a}deg)`;
  };
  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    t += dt;
    s += (to - s) * (1 - Math.exp(-dt * 3));
    push += (stiff * (aim - w) - 2 * Math.sqrt(stiff) * push) * dt;
    w += push * dt;
    if (slow) beat = Math.min(1, beat + dt * 0.25);
    a += w * dt;
    el.spinSpeed = w;
    paint();
    // stops once the planted copy takes its place
    if (!el.isConnected) watch.disconnect();
    else if (seen) requestAnimationFrame(tick);
    else running = false;
  };
  paint();
  requestAnimationFrame(tick);

  return {
    grow(v) {
      to = v;
    },
    calmDown() {
      aim = SLOW;
      stiff = 0.8;
      slow = true;
    },
  };
}

// the plate flower's current scale and angle, hover included; angle in -180..180 so a copy doesn't unwind far
export function plateTurn(im: SpinningImage) {
  const [, sc = '1', ang = '0'] =
    /scale\(([-\d.e]+)\) rotate\(([-\d.e]+)deg\)/.exec(im.style.transform) ??
    [];
  const cs = getComputedStyle(im);
  const hoverScale = parseFloat(cs.scale) || 1;
  const hoverTurn = parseFloat(cs.rotate) || 0;
  return {
    scale: +sc * hoverScale,
    angle: ((((+ang + hoverTurn) % 360) + 540) % 360) - 180,
    speed: im.spinSpeed ?? 0,
  };
}

export type Turn = ReturnType<typeof plateTurn>;
