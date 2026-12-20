"use client";

import { useEffect, useRef } from "react";
import type { GameStats } from "@/hooks/useGameStats";
import type { GameColor } from "@/lib/game-registry";

const COLOR_MAP: Record<GameColor, string> = {
  coral: "#FF6B6B",
  teal: "#4ECDC4",
  sky: "#45B7D1",
  amber: "#F7B731",
  purple: "#A855F7",
  green: "#22C55E",
};

interface Props {
  open: boolean;
  onClose: () => void;
  stats: GameStats;
  gameName: string;
  color: GameColor;
  maxGuesses?: number;
  metric?: "guesses" | "mistakes" | "score" | "words" | "steps" | "none";
}

export default function StatsModal({
  open,
  onClose,
  stats,
  gameName,
  color,
  maxGuesses,
  metric = "guesses",
}: Props) {
  const overlayRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = overlayRef.current;
    if (!open || !dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, [open]);

  if (!open) return null;

  const winRate =
    stats.gamesPlayed > 0
      ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100)
      : 0;

  // Build distribution bars
  const dist = stats.guessDistribution;
  const maxCount = Math.max(1, ...Object.values(dist));
  const accent = COLOR_MAP[color];

  // Generate distribution keys (1..maxGuesses + "X")
  const distKeys: string[] = [];
  if (maxGuesses && metric !== "score") {
    for (let i = 1; i <= maxGuesses; i++) distKeys.push(String(i));
  } else {
    // Fallback: use whatever keys exist, sorted
    const numericKeys = Object.keys(dist)
      .filter((k) => k !== "X")
      .sort((a, b) => Number(a) - Number(b));
    distKeys.push(...numericKeys);
  }
  distKeys.push("X");

  return (
    <dialog
      ref={overlayRef}
      aria-label={gameName + " statistics"}
      onCancel={onClose}
      onKeyDown={e => e.stopPropagation()}
      onKeyUp={e => e.stopPropagation()}
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
      className="m-auto max-h-[86dvh] overflow-y-auto overscroll-contain w-[92vw] max-w-sm rounded-2xl bg-[#1a1a2e] backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      <div className="bg-[#1a1a2e] rounded-2xl shadow-2xl w-full p-6 relative animate-[fade-up_0.3s_ease_forwards]">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center rounded-full
                     text-gray-400 hover:text-white hover:bg-white/10 transition-colors text-xl"
          aria-label="Close stats"
        >
          &times;
        </button>

        {/* Title */}
        <h2 className="font-display text-2xl text-white text-center mb-5">
          {gameName} Stats
        </h2>

        {/* Stat boxes */}
        <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-6">
          {[
            { value: stats.gamesPlayed, label: "Played" },
            { value: `${winRate}%`, label: "Win %" },
            { value: stats.currentStreak, label: "Streak" },
            { value: stats.maxStreak, label: "Best" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-white">{value}</div>
              <div className="text-[10px] sm:text-xs text-gray-400 mt-0.5 uppercase tracking-wider">
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* Guess distribution */}
        {metric !== "none" && distKeys.some((k) => (dist[k] || 0) > 0) && (
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
              {{ guesses: "Guesses", mistakes: "Mistakes", score: "Score", words: "Words found", steps: "Steps" }[metric]} in wins
            </h3>
            <div className="space-y-1.5">
              {distKeys.map((key) => {
                const count = dist[key] || 0;
                const pct = maxCount > 0 ? (count / maxCount) * 100 : 0;

                return (
                  <div key={key} className="flex items-center gap-2 text-sm">
                    <span className="w-10 text-right text-gray-400 font-mono text-xs shrink-0">
                      {key === "X" ? "Lost" : metric === "mistakes" ? Number(key) - 1 : key}
                    </span>
                    <div className="flex-1 h-5 relative">
                      <div
                        className="h-full rounded-sm flex items-center justify-end px-1.5 text-[11px] font-bold transition-all duration-500"
                        style={{
                          color: key === "X" ? "#fff" : "#130e1e",
                          width: `${Math.max(pct, count > 0 ? 8 : 0)}%`,
                          backgroundColor: key === "X" ? "#666" : accent,
                          minWidth: count > 0 ? "20px" : "0",
                        }}
                      >
                        {count > 0 ? count : ""}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Empty state */}
        {stats.gamesPlayed === 0 && (
          <p className="text-center text-gray-400 text-sm mt-2">
            Play your first game to see stats here!
          </p>
        )}
      </div>
    </dialog>
  );
}
