"use client";

import { useId, useRef, useState } from "react";
import { reorder } from "./reorder";

const none = new Set<number>();

export function useReorder<T>(items: T[], onReorder: (next: T[]) => void,
  { lockedIndices: locked = none, disabled = false }: { lockedIndices?: Set<number>; disabled?: boolean } = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ pointer: number; from: number; startY: number; moved: boolean } | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);
  const [selectedIndex, select] = useState<number | null>(null);
  const [focus, setFocus] = useState(0);
  const [keyboard, setKeyboard] = useState(false);
  const id = useId();
  const [announcement, announce] = useState("");

  function move(from: number, to: number, swap = false) {
    const next = reorder(items, from, to, locked, swap);
    if (next !== items) {
      onReorder(next);
      setFocus(to);
      announce(swap ? `Swapped positions ${from + 1} and ${to + 1}.` : `Moved from ${from + 1} to ${to + 1}.`);
    }
    select(null);
  }
  function tap(i: number) {
    if (disabled || locked.has(i)) return;
    setFocus(i);
    if (selectedIndex === null) select(i);
    else if (selectedIndex === i) select(null);
    else move(selectedIndex, i, true);
  }
  function target(y: number) {
    const rows = Array.from(containerRef.current?.children ?? []);
    return rows.findIndex((el, i) => y <= el.getBoundingClientRect().bottom + 4 || i === rows.length - 1);
  }
  function cancel() {
    drag.current = null;
    setActiveIndex(null);
    setOverIndex(null);
  }
  function onPointerMove(e: React.PointerEvent) {
    const d = drag.current;
    if (!d || e.pointerId !== d.pointer || disabled) return;
    if (!d.moved && Math.abs(e.clientY - d.startY) < 7) return;
    d.moved = true;
    select(null);
    setActiveIndex(d.from);
    const index = target(e.clientY);
    setOverIndex(locked.has(index) ? null : index);
  }
  function onPointerUp(e: React.PointerEvent) {
    const d = drag.current;
    if (!d || e.pointerId !== d.pointer) return;
    cancel();
    if (disabled) return;
    if (d.moved) move(d.from, target(e.clientY));
    else tap(d.from);
  }
  function onKeyDown(e: React.KeyboardEvent) {
    if (disabled || drag.current || e.altKey || e.metaKey || e.ctrlKey) return;
    if (!["ArrowDown","ArrowUp"," ","Enter","Escape"].includes(e.key)) return;
    e.preventDefault();
    setKeyboard(true);
    if (e.key === "Escape") return select(null);
    if (e.key === " " || e.key === "Enter") return tap(focus);
    const step = e.key === "ArrowDown" ? 1 : -1;
    let next = focus + step;
    while (locked.has(next)) next += step;
    if (next < 0 || next >= items.length) return;
    if (e.shiftKey && !locked.has(focus)) move(focus, next);
    else setFocus(next);
  }
  return {
    listProps: {
      ref: containerRef, tabIndex: 0, onPointerMove, onPointerUp, onPointerCancel: cancel, onKeyDown,
      onFocus: (e: React.FocusEvent) => setKeyboard(e.currentTarget.matches(":focus-visible")),
      onBlur: () => setKeyboard(false),
      "aria-activedescendant": id + focus,
    },
    rowProps: (i: number) => ({
      id: id + i, "aria-selected": selectedIndex === i, "aria-disabled": locked.has(i) || disabled,
      onPointerDown: (e: React.PointerEvent) => {
        if (disabled || locked.has(i) || drag.current || e.button !== 0 || !e.isPrimary) return;
        e.preventDefault();
        containerRef.current?.focus({ preventScroll: true });
        setKeyboard(false);
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { pointer: e.pointerId, from: i, startY: e.clientY, moved: false };
      },
      // Screen readers may issue a click without a pointer sequence.
      onClick: (e: React.MouseEvent) => { if (e.detail === 0) tap(i); },
    }),
    activeIndex, overIndex, selectedIndex, kbFocusIdx: keyboard ? focus : -1, announcement,
    clearSelection: () => { cancel(); select(null); },
  };
}
