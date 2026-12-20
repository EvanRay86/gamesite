"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Only single-player sessions can be paused locally. */
export function useInterruption(active: boolean, pause: () => void) {
  useEffect(() => {
    if (!active) return;
    const hide = () => { if (document.hidden) pause(); };
    const focus = (e: FocusEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest("nav,dialog")) pause();
    };
    window.addEventListener("blur", pause);
    document.addEventListener("visibilitychange", hide);
    document.addEventListener("focusin", focus);
    return () => {
      window.removeEventListener("blur", pause);
      document.removeEventListener("visibilitychange", hide);
      document.removeEventListener("focusin", focus);
    };
  }, [active, pause]);
}

export function useArcadePause(active: boolean) {
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const pause = useCallback(() => {
    pausedRef.current = true;
    setPaused(true);
  }, []);
  useInterruption(active, pause);
  const resume = useCallback(() => {
    pausedRef.current = false;
    setPaused(false);
  }, []);
  useEffect(() => {
    if (!active) { resume(); return; }
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || e.repeat ||
          !["KeyP", "Escape"].includes(e.code) || document.querySelector("dialog[open]")) return;
      e.preventDefault();
      if (pausedRef.current) resume(); else pause();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, pause, resume]);
  return { active, paused, pausedRef, pause, resume };
}

type Controls = ReturnType<typeof useArcadePause>;

export function ArcadeHeader({ title, controls }: { title: string; controls: Controls }) {
  return <div className="flex items-center justify-between w-full max-w-[27rem] mb-1">
    <h1 className="font-extrabold text-2xl tracking-tight">{title}</h1>
    <button className="rounded-full px-4 h-10 bg-[#28253e] text-sm text-white font-semibold cursor-pointer disabled:invisible"
      disabled={!controls.active} onClick={e => {
        e.currentTarget.blur();
        if (controls.paused) controls.resume(); else controls.pause();
      }}>{controls.paused ? "Resume" : "Ⅱ  Pause"}</button>
  </div>;
}

export function PauseScreen({ controls }: { controls: Controls }) {
  if (!controls.paused) return null;
  return (
    <div className="absolute inset-0 z-10 grid place-content-center bg-[#16132eaa] text-white text-center backdrop-blur-sm"
      onPointerDown={e => e.stopPropagation()} onPointerMove={e => e.stopPropagation()}>
      <h2 className="text-3xl font-extrabold mb-4">Paused</h2>
      <button className="px-7 py-3 bg-[#ffda59] rounded-full font-bold text-[#261e38] cursor-pointer"
        onClick={controls.resume}>Resume game</button>
      <p className="text-sm mt-3">Press P to pause or resume</p>
    </div>
  );
}
