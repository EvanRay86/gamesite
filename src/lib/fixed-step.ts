const STEP = 1000 / 60;

/** Legacy arcade physics use per-frame units. Discard long stalls instead of fast-forwarding. */
export function frameSteps() {
  let previous: number | undefined;
  let elapsed = 0;
  return (now: number, paused = false) => {
    if (paused || previous === undefined) {
      previous = now;
      elapsed = 0;
      return 0;
    }
    elapsed += Math.max(0, Math.min(now - previous, STEP * 5));
    previous = now;
    const ticks = Math.floor((elapsed + 0.00001) / STEP);
    elapsed -= ticks * STEP;
    return ticks;
  };
}

export function startArcadeLoop(step: (render: boolean) => void, paused: { current: boolean }) {
  const steps = frameSteps();
  let frame = 0;
  function loop(now: number) {
    const count = steps(now, paused.current);
    for (let i = 0; i < count; i++) step(i === count - 1);
    frame = requestAnimationFrame(loop);
  }
  frame = requestAnimationFrame(loop);
  return () => cancelAnimationFrame(frame);
}
