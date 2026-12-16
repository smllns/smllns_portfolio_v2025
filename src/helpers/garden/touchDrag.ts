// on touch, a flower is picked up only on a sideways move so swipes still scroll; a still lift is a tap
export function whenDragged(
  e: PointerEvent,
  start: (e: PointerEvent) => void,
  tap?: () => void,
) {
  if (e.pointerType !== 'touch') {
    start(e);
    return;
  }
  const types = ['pointermove', 'pointerup', 'pointercancel'] as const;
  const stop = () => types.forEach((t) => window.removeEventListener(t, on));
  const on = (m: PointerEvent) => {
    if (m.pointerId !== e.pointerId) return;
    if (m.type === 'pointermove' && Math.abs(m.clientX - e.clientX) < 8) return;
    stop();
    if (m.type === 'pointermove') start(e);
    else if (m.type === 'pointerup') tap?.();
  };
  types.forEach((t) => window.addEventListener(t, on));
}
