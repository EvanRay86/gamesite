"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** One deadline per question, even if the browser throttles background timers. */
export function useRoundClock(round: number, active: boolean, seconds: number) {
  const deadline = useRef(0);
  const [left, setLeft] = useState(seconds);
  const remaining = useCallback(() => Math.max(0, (deadline.current - performance.now()) / 1000), []);
  useEffect(() => {
    if (!active) return;
    deadline.current = performance.now() + seconds * 1000;
    setLeft(seconds);
    const tick = () => {
      const time = remaining();
      setLeft(time);
      if (!time) clearInterval(interval);
    };
    const interval = setInterval(tick, 75);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [round, active, remaining, seconds]);
  return { left, remaining, reset: () => setLeft(seconds) };
}
