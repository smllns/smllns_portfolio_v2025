// the home hero: a flower spins on a plate, a click plants it and the next one spins up
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { DESK_ORCHID, FLOWERS, flowerSrc, setBright } from '@/lib/flowers';
import { flowerQueue } from '@/helpers/garden/flowerQueue';
import { flashButton } from '@/helpers/garden/flashButton';
import { decodeImage } from '@/helpers/images';
import { jumpToTop } from '@/helpers/scrollPage';
import { Handover, introSlices } from '@/helpers/garden/intro';
import { dur, reduced, wobbler } from '@/helpers/garden/letters';
import {
  plateSpinner,
  plateTurn,
  SpinningImage,
} from '@/helpers/garden/plateSpinner';
import { bunchSpots } from '@/helpers/garden/bunchSpots';
import { createGarden } from '@/helpers/garden/plantPhysics';
import { whenDragged } from '@/helpers/garden/touchDrag';
import { growWords, nameOnTag, prepareWords } from '@/helpers/garden/words';
import { pointerTag } from '@/helpers/garden/pointerTag';
import { rollTo } from '@/helpers/rollText';

const wait = (ms: number) =>
  new Promise((r) => setTimeout(r, reduced() ? 0 : ms));

// onFlower gets the number of each new flower on the plate
export function useHeroGarden(
  heroRef: React.RefObject<HTMLElement | null>,
  firstVisit: boolean | null,
  onReady: () => void,
  onFlower: (k: number) => void,
) {
  // latest callbacks, so the garden doesn't restart when they change
  const readyRef = useRef(onReady);
  readyRef.current = onReady;
  const flowerRef = useRef(onFlower);
  flowerRef.current = onFlower;

  useEffect(() => {
    const hero = heroRef.current;
    const plate = hero?.querySelector<HTMLElement>('.garden-plate');
    const tagAt = hero?.querySelector<HTMLElement>('.garden-tagat');
    const count = hero?.querySelector<HTMLElement>('.garden-count b');
    const bunch = hero?.querySelector<HTMLButtonElement>('.garden-acts .bunch');
    const clear = hero?.querySelector<HTMLButtonElement>('.garden-acts .clear');
    if (
      !hero ||
      !plate ||
      !tagAt ||
      !count ||
      !bunch ||
      !clear ||
      firstVisit === null
    )
      return;

    const calm = reduced();
    let alive = true;
    let ready = false;
    let k = 0;
    let img: SpinningImage | null = null;
    const garden = createGarden(hero, plate, calm);
    const tag = pointerTag(tagAt, hero);
    const hint = hero.querySelector('.garden-hint');
    if (hint && window.matchMedia('(pointer: coarse)').matches)
      hint.textContent = hint.textContent!.replace('click', 'tap');
    prepareWords(hero);

    // the orchid comes first, then only the next two flowers are loaded ahead
    k = DESK_ORCHID;
    const queue = flowerQueue(k);
    const next = () => {
      const j = queue.next();
      if (ready) queue.upcoming(2).forEach((i) => decodeImage(flowerSrc(i)));
      return j;
    };

    // a new flower spins up out of the plate
    const show = (j: number, hand?: Handover, planted?: Promise<void>) => {
      k = j;
      const old = img;
      img = document.createElement('img') as SpinningImage;
      img.src = flowerSrc(k);
      img.alt = FLOWERS[k].name;
      setBright(img, k);
      plate.appendChild(img);
      const turn = plateSpinner(
        img,
        hand
          ? { size: hand.grow ? 0 : 1, angle: hand.angle }
          : { size: 0.5, speed: 30 },
        calm,
      );
      if (!hand || hand.grow) turn.grow(1);
      if (!hand) turn.calmDown();
      // the old flower stays underneath until its planted copy can be drawn, so nothing blinks
      if (old) {
        (planted ?? Promise.resolve()).then(() => old.remove());
        gsap.from(img, { opacity: 0, duration: dur(0.9), ease: 'power1.out' });
      }
      if (!hand) nameOnTag(hero, FLOWERS[k].name, false);
      tag.set('plant', FLOWERS[k].name, false);
      // the orchid note shows only while the orchid is on the plate
      hero.classList.toggle('desk', k === DESK_ORCHID);
      flowerRef.current(k);
      return turn;
    };

    const plantHere = (x?: number, y?: number) => {
      const planted = garden.plant(
        k,
        FLOWERS[k].name,
        img ? plateTurn(img) : { angle: 0, scale: 1, speed: 0 },
        x,
        y,
      );
      count.classList.remove('empty');
      rollTo(count, String(garden.lying()));
      clear.disabled = false;
      show(next(), undefined, planted.shown);
      return planted;
    };

    // the cursor tag says what a press would do
    const onMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      const carried = hero.querySelector<HTMLElement>('.garden-planted.held');
      const under = target.closest<HTMLElement>('.garden-planted');
      const onPlate = !!target.closest('.garden-plate img');
      // no planting over the button, so the tag hides
      tagAt.classList.toggle(
        'on',
        ready && e.pointerType === 'mouse' && !target.closest('button, a'),
      );
      if (carried) tag.set('', carried.dataset.name ?? '', true);
      else if (under) tag.set('grab', under.dataset.name ?? '', true);
      else tag.set(onPlate ? 'grab' : 'plant', FLOWERS[k].name, onPlate);
      tag.follow(e.clientX, e.clientY);
    };
    const onLeave = () => tagAt.classList.remove('on');
    // press the plate's flower to grab it, click elsewhere to plant. On touch a tap plants and a sideways drag
    // pulls the flower off, so scrolling never plants
    let touch = false;
    const plantAt = (e: MouseEvent) => {
      const r = hero.getBoundingClientRect();
      plantHere(e.clientX - r.left, e.clientY - r.top);
    };
    const onDown = (e: PointerEvent) => {
      touch = e.pointerType === 'touch';
      const target = e.target as HTMLElement;
      if (!ready || target.closest('.garden-planted, a, button')) return;
      if (target.closest('.garden-plate img'))
        whenDragged(
          e,
          (d) => plantHere().grab(d),
          () => plantAt(e),
        );
      else if (!touch) plantAt(e);
    };
    const onTap = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        ready &&
        touch &&
        !target.closest('.garden-planted, .garden-plate img, a, button')
      )
        plantAt(e);
    };
    // a bunch: five to seven flowers in the emptiest spots. Clear removes them all and resets the count
    const pending: [number, number][] = [];
    const onBunch = async () => {
      if (!ready) return;
      flashButton(bunch);
      const spots = bunchSpots(hero, plate, [...garden.spots(), ...pending]);
      pending.push(...spots);
      // load the flowers first, so planting doesn't hitch
      await Promise.all(
        queue.upcoming(spots.length + 2).map((i) => decodeImage(flowerSrc(i))),
      );
      for (const spot of spots) {
        await wait(240);
        pending.splice(pending.indexOf(spot), 1);
        if (!alive) return;
        plantHere(...spot);
      }
    };
    const onClear = () => {
      if (!garden.clear()) return;
      flashButton(clear);
      count.classList.add('empty');
      rollTo(count, '0');
      clear.disabled = true;
    };

    // the letters of name wobble under a mouse, but not while a flower is carried or a button is down
    const onLetter = wobbler(
      '.garden-name .hero-c',
      (e) => !calm && !e.buttons && !hero.classList.contains('carrying'),
    );

    (async () => {
      await decodeImage(flowerSrc(k));
      if (!alive) return;
      let hand: Handover = { angle: 0, grow: true };
      if (firstVisit) {
        // measure the landing spot with the page at the top, wherever the browser left it
        jumpToTop();
        window.lenis?.stop();
        const p = plate.getBoundingClientRect(),
          top = hero.getBoundingClientRect().top;
        hand = await introSlices(
          flowerSrc(k),
          new DOMRect(p.x, p.y - top, p.width, p.height),
          false,
          FLOWERS[k].brightness,
        );
        jumpToTop();
        window.lenis?.start();
      }
      if (!alive) return;
      plate.classList.add('on');
      const main = show(k, hand);
      // remove the loader's picture once the plate's own can be drawn, so nothing blinks
      img!
        .decode()
        .catch(() => {})
        .then(() => hand.done?.());
      // the words wait for the flower to spin up, so they fly off at full speed
      await wait(800);
      const nameUp = growWords(hero, plate) * 1000;
      nameOnTag(hero, FLOWERS[k].name, true);
      await wait(2000);
      main.calmDown();
      ready = true;
      hero.classList.add('ready');
      queue.upcoming(2).forEach((i) => decodeImage(flowerSrc(i)));
      // the button shows once the name is up
      wait(nameUp - 2000).then(() => alive && readyRef.current());
    })();

    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerleave', onLeave);
    hero.addEventListener('pointerdown', onDown);
    hero.addEventListener('click', onTap);
    hero.addEventListener('pointerover', onLetter);
    bunch.addEventListener('click', onBunch);
    clear.addEventListener('click', onClear);
    return () => {
      alive = false;
      window.lenis?.start();
      document
        .querySelectorAll('.garden-intro:not(.boot), .garden-inv')
        .forEach((el) => el.remove());
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      hero.removeEventListener('pointerdown', onDown);
      hero.removeEventListener('click', onTap);
      hero.removeEventListener('pointerover', onLetter);
      tag.stop();
      bunch.removeEventListener('click', onBunch);
      clear.removeEventListener('click', onClear);
    };
  }, [heroRef, firstVisit]);
}
