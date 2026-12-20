"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import GameIntro from "@/components/catalog/GameIntro";
import WordsmithGame from "@/components/WordsmithGame";
import { getDayNumber } from "@/lib/wordsmith-engine";

interface Props {
  dateStr: string;
}

export default function WordsmithModeSelect({ dateStr }: Props) {
  const [selection, setSelection] = useState<"menu" | "daily">("menu");
  const [dailyCompleted, setDailyCompleted] = useState(false);
  const dayNumber = getDayNumber(dateStr);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(`wordsmith-${dateStr}`);
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved.phase === "results") {
          setDailyCompleted(true);
        }
      }
    } catch {
      /* ignore */
    }
  }, [dateStr]);

  // If they chose daily, render the game directly
  if (selection === "daily") {
    return <WordsmithGame dateStr={dateStr} />;
  }

  return (
    <GameIntro
      slug="wordsmith"
      instructions="Build a word from seven letters each round. Choose power-ups as you go and aim for your best score over five rounds."
      beforePlay={<p className="mt-3 font-semibold">Day #{dayNumber}{dailyCompleted && " · Completed"}</p>}
      startLabel="Daily puzzle"
      onStart={() => setSelection("daily")}
    >
      <Link href="/daily/wordsmith/quickplay" className="mt-4 block rounded-xl bg-surface p-3 hover:bg-surface-hover">
        <strong>Quickplay</strong>
        <span className="block text-sm text-text-muted">Unlimited random puzzles</span>
      </Link>
    </GameIntro>
  );
}
