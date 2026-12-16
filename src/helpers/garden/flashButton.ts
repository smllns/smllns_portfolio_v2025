// a pressed button flashes and fades back, with touch too (look in app/garden-acts.css)
const flashes = new Map<HTMLElement, ReturnType<typeof setTimeout>[]>();

export function flashButton(b: HTMLElement) {
  flashes.get(b)?.forEach(clearTimeout);
  b.classList.remove('fading');
  b.classList.add('pressed');
  flashes.set(b, [
    setTimeout(() => b.classList.replace('pressed', 'fading'), 180),
    setTimeout(() => b.classList.remove('fading'), 1000),
  ]);
}
