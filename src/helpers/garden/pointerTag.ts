// the garden's tag at the pointer: a verb and a flower name that roll over, kept inside the hero
import { keepIn } from '../keepIn';
import { rollTo } from '../rollText';

export function pointerTag(el: HTMLElement, hero: HTMLElement) {
  const verb = el.querySelector<HTMLElement>('.verb')!;
  const who = el.querySelector<HTMLElement>('.who')!;
  let at = [0, 0];
  const place = () => {
    const x = keepIn(at[0], el.offsetWidth, hero.clientWidth);
    const y = keepIn(at[1], el.offsetHeight, hero.clientHeight);
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const resized = new ResizeObserver(place);
  resized.observe(el);
  return {
    set(v: string, name: string, pink: boolean) {
      el.classList.toggle('named', pink);
      rollTo(verb, v, 8);
      rollTo(who, name);
    },
    // to the pointer (page coordinates)
    follow(x: number, y: number) {
      const r = hero.getBoundingClientRect();
      at = [x - r.left + 18, y - r.top + 18];
      place();
    },
    stop: () => resized.disconnect(),
  };
}
