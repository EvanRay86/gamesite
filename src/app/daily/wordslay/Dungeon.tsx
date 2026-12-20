"use client";

import { useEffect, useRef } from "react";

export default function Dungeon({ markup }: { markup: string }) {
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // Forward playable keys until the user clicks into the game. Leave the
    // rest of the site (especially inputs and keyboard navigation) alone.
    function playKey(event: KeyboardEvent) {
      const win = frame.current?.contentWindow;
      if (
        !win ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.defaultPrevented ||
        event.target !== document.body ||
        !/^[a-z]$/i.test(event.key)
      )
        return;
      const bounds = frame.current!.getBoundingClientRect();
      if (bounds.bottom < 100 || bounds.top > window.innerHeight) return;
      win.focus();
      win.document.dispatchEvent(
        new KeyboardEvent("keydown", { key: event.key, bubbles: true }),
      );
    }
    // A second challenge link can update just the parent URL. Preserve the
    // selected tiles and the clock while refreshing the target.
    function syncChallenge() {
      frame.current?.contentWindow?.dispatchEvent(new Event("hashchange"));
    }
    window.addEventListener("keydown", playKey);
    window.addEventListener("hashchange", syncChallenge);
    return () => {
      window.removeEventListener("keydown", playKey);
      window.removeEventListener("hashchange", syncChallenge);
    };
  }, []);

  return (
    <iframe
      ref={frame}
      title="Play Wordslay Daily Dungeon"
      srcDoc={markup}
      allow="clipboard-write; web-share"
      className="block w-full border-0 bg-[#28160d]"
      style={{ height: "max(550px, calc(100svh - 57px))", scrollMarginTop: 57 }}
    />
  );
}
