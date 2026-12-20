import Image from "next/image";

/* ─── Cluster Mini Preview ───────────────────────────────────────────────── */

/*
 * Valid Cluster groups (5 groups × 3 words):
 *   Birds:       ROBIN, EAGLE, RAVEN
 *   Trees:       MAPLE, CEDAR, BIRCH
 *   Instruments: PIANO, DRUMS, FLUTE
 *   Games:       CHESS, POKER, DARTS
 *   Planets:     MARS, VENUS, PLUTO
 *
 * Preview shows a mid-game state with the "Birds" group selected.
 */
const clusterWords = [
  { word: "ROBIN", selected: true },
  { word: "MAPLE", selected: false },
  { word: "DRUMS", selected: false },
  { word: "EAGLE", selected: true },
  { word: "MARS", selected: false },
  { word: "RAVEN", selected: true },
  { word: "CEDAR", selected: false },
  { word: "PIANO", selected: false },
  { word: "PLUTO", selected: false },
];

function ClusterPreview() {
  return (
    <div className="grid grid-cols-3 gap-1.5 mb-4">
      {clusterWords.map(({ word, selected }, i) => (
        <div
          key={i}
          className={`rounded-lg py-2 px-0.5 text-center text-[8px] sm:text-[11px] font-bold uppercase tracking-wide overflow-hidden truncate transition-all
            ${selected
              ? "bg-coral text-white shadow-sm"
              : "bg-gray-100 text-text-secondary"
            }`}
        >
          {word}
        </div>
      ))}
    </div>
  );
}

/* ─── Hexle Mini Preview ─────────────────────────────────────────────────── */

function HexlePreview() {
  /* Answer: BRONZE — colours follow the real evaluateGuess() two-pass algorithm */
  const guesses = [
    { word: "THROWN", colors: ["absent", "absent", "present", "present", "absent", "present"] },
    { word: "BROKEN", colors: ["correct", "correct", "correct", "absent", "present", "present"] },
    { word: "BRONZE", colors: ["correct", "correct", "correct", "correct", "correct", "correct"] },
  ];
  const bg: Record<string, string> = {
    correct: "bg-amber",
    present: "bg-teal",
    absent: "bg-[#3a3a4a]",
  };
  return (
    <div className="mb-3 flex flex-col items-center gap-1">
      {guesses.map((row, ri) => (
        <div key={ri} className="flex gap-0.5">
          {row.word.split("").map((ch, ci) => (
            <div
              key={ci}
              className={`w-5 h-5 sm:w-7 sm:h-7 flex items-center justify-center text-[9px] sm:text-[11px] font-bold rounded-md text-white shadow-sm
                ${bg[row.colors[ci]]}`}
            >
              {ch}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ─── Trivia Mini Preview ────────────────────────────────────────────────── */

function TriviaPreview() {
  return (
    <div className="mb-3 rounded-xl bg-gradient-to-br from-sky/5 to-sky/10 border border-sky/15 p-3.5">
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-sky">Question 3 of 8</span>
        <span className="text-[10px] font-bold text-coral tabular-nums bg-coral/8 px-2 py-0.5 rounded-full">5s</span>
      </div>
      <p className="text-xs font-semibold text-text-primary leading-snug mb-2.5">
        What planet has the most moons in our solar system?
      </p>
      <div className="grid grid-cols-2 gap-1.5">
        <div className="rounded-lg bg-white/80 border border-black/5 px-2 py-2 text-[10px] font-medium text-text-secondary text-center">Jupiter</div>
        <div className="rounded-lg bg-sky text-white px-2 py-2 text-[10px] font-bold text-center shadow-[0_2px_8px_rgba(69,183,209,0.3)]">Saturn</div>
        <div className="rounded-lg bg-white/80 border border-black/5 px-2 py-2 text-[10px] font-medium text-text-secondary text-center">Neptune</div>
        <div className="rounded-lg bg-white/80 border border-black/5 px-2 py-2 text-[10px] font-medium text-text-secondary text-center">Uranus</div>
      </div>
    </div>
  );
}

/* ─── Crossword Mini Preview ────────────────────────────────────────────── */

function CrosswordPreview() {
  const mini: number[][] = [
    [0, 0, 1, 0, 0, 0, 0],
    [0, 0, 1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 0, 0],
    [0, 0, 1, 0, 1, 0, 0],
    [0, 0, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 1, 0, 0],
  ];
  const letters = [
    ["", "", "N", "", "", "", ""],
    ["", "", "E", "", "", "", ""],
    ["P", "R", "E", "S", "S", "", ""],
    ["", "", "D", "", "T", "", ""],
    ["", "", "S", "T", "O", "R", "Y"],
    ["", "", "", "", "P", "", ""],
  ];
  return (
    <div className="mb-3 flex justify-center">
      <div className="inline-grid gap-[2px] bg-text-primary/10 p-[3px] rounded-lg shadow-sm">
        {mini.map((row, ri) =>
          row.map((cell, ci) => (
            <div
              key={`${ri}-${ci}`}
              className={`flex items-center justify-center text-[9px] sm:text-[10px] font-bold uppercase rounded-[2px]
                ${cell ? "bg-white text-text-primary" : "bg-transparent"}`}
              style={{
                width: 22,
                height: 22,
                gridRow: ri + 1,
                gridColumn: ci + 1,
              }}
            >
              {cell ? letters[ri][ci] : ""}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ─── Country Mastery Mini Preview ────────────────────────────────────── */

function GeoGuessPreview() {
  return (
    <div className="mb-3 rounded-xl bg-gradient-to-br from-green/5 to-green/10 border border-green/15 p-3.5">
      <div className="flex items-center gap-3 mb-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/countries/br.svg" alt="" className="h-10 w-auto opacity-70" />
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-green">Hint 1</span>
          <p className="text-xs font-semibold text-text-primary">Country Outline</p>
        </div>
      </div>
      <div className="flex gap-1.5 min-w-0">
        <div className="rounded-lg bg-white/80 border border-black/5 px-2 py-1.5 text-[10px] font-medium text-text-secondary flex-1 text-center min-w-0 truncate">Argentina?</div>
        <div className="rounded-lg bg-green text-white px-2 py-1.5 text-[10px] font-bold flex-1 text-center min-w-0 truncate shadow-[0_2px_8px_rgba(34,197,94,0.3)]">Brazil</div>
      </div>
    </div>
  );
}

/* ─── Mathler Mini Preview ─────────────────────────────────────────────── */

function MathlerPreview() {
  const rows = [
    { chars: "15+9*3", colors: ["green", "gray", "yellow", "gray", "green", "green"] },
    { chars: "18-3*2", colors: ["green", "green", "green", "green", "green", "green"] },
  ];
  return (
    <div className="mb-3 flex flex-col items-center gap-1.5">
      <span className="text-[10px] font-bold uppercase tracking-wider text-purple bg-purple/8 px-2.5 py-0.5 rounded-full mb-1">Target: 12</span>
      {rows.map((row, ri) => (
        <div key={ri} className="flex gap-0.5 sm:gap-1">
          {row.chars.split("").map((ch, ci) => (
            <div
              key={ci}
              className={`w-5 h-5 sm:w-7 sm:h-7 flex items-center justify-center text-[9px] sm:text-[11px] font-bold rounded-md text-white shadow-sm
                ${row.colors[ci] === "green" ? "bg-green" : row.colors[ci] === "yellow" ? "bg-amber" : "bg-gray-300/80"}`}
            >
              {ch}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ─── Word Ladder Mini Preview ────────────────────────────────────────── */

function WordLadderPreview() {
  const words = ["COLD", "CORD", "CARD", "WARD", "WARM"];
  return (
    <div className="mb-4 flex flex-col items-center gap-1">
      {words.map((word, wi) => (
        <div key={wi} className="flex items-center gap-1">
          {wi > 0 && <span className="text-text-dim text-[8px] absolute -mt-3">↓</span>}
          <div className="flex gap-0.5">
            {word.split("").map((ch, ci) => {
              const prev = wi > 0 ? words[wi - 1] : null;
              const changed = prev && prev[ci] !== ch;
              return (
                <div
                  key={ci}
                  className={`w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-[9px] sm:text-[11px] font-bold rounded ${
                    wi === 0
                      ? "bg-teal/10 text-teal"
                      : wi === words.length - 1
                        ? "bg-amber/10 text-amber"
                        : changed
                          ? "bg-teal/10 text-teal"
                          : "bg-gray-100 text-text-secondary"
                  }`}
                >
                  {ch}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Anagram Mini Preview ────────────────────────────────────────────── */

function AnagramPreview() {
  const scrambled = "RAPTOR".split("");
  return (
    <div className="mb-4 rounded-lg bg-teal/10 border border-teal/30 p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-teal">Word 2 of 5</span>
        <span className="text-[10px] font-bold text-coral tabular-nums">⏱ 42s</span>
      </div>
      <p className="text-[10px] text-text-dim mb-2">Hint: Bird</p>
      <div className="flex gap-1 justify-center mb-2">
        {scrambled.map((ch, i) => (
          <div key={i} className="w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center rounded bg-gray-100 border border-gray-200 text-[10px] sm:text-[11px] font-bold text-text-primary">
            {ch}
          </div>
        ))}
      </div>
      <div className="flex gap-1.5 justify-center">
        <span className="text-[9px] font-semibold text-white bg-teal rounded-full px-2.5 py-0.5">Submit</span>
        <span className="text-[9px] font-semibold text-text-dim bg-gray-100 border border-gray-200 rounded-full px-2.5 py-0.5">Skip</span>
      </div>
    </div>
  );
}

/* ─── Emoji Decoder Mini Preview ─────────────────────────────────────── */

function EmojiDecoderPreview() {
  const rounds = [
    { emojis: "🎸🌟🎤", answer: "ROCKSTAR", solved: true },
    { emojis: "🌊🏄‍♂️☀️", answer: "SURF", solved: true },
    { emojis: "🏰👸🐉", answer: "???", solved: false },
  ];
  return (
    <div className="mb-3 rounded-xl bg-gradient-to-br from-amber/5 to-amber/10 border border-amber/15 p-3.5">
      <span className="text-[10px] font-bold uppercase tracking-wider text-amber mb-2.5 block">
        Round 3 of 5
      </span>
      <div className="flex flex-col gap-2">
        {rounds.map((r, i) => (
          <div key={i} className="flex items-center gap-2.5">
            <span className="text-base leading-none">{r.emojis}</span>
            <span
              className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                r.solved
                  ? "bg-green/10 text-green"
                  : "bg-amber/10 text-amber"
              }`}
            >
              {r.answer}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Top 5 Mini Preview ────────────────────────────────────────────── */

function Top5Preview() {
  const items = [
    { rank: 1, label: "China", status: "correct" },
    { rank: 2, label: "India", status: "correct" },
    { rank: 3, label: "USA", status: "wrong" },
    { rank: 4, label: "Indonesia", status: "pending" },
    { rank: 5, label: "Brazil", status: "pending" },
  ];
  return (
    <div className="mb-3 rounded-xl bg-gradient-to-br from-amber/5 to-amber/10 border border-amber/15 p-3.5">
      <span className="text-[10px] font-bold uppercase tracking-wider text-amber mb-2.5 block">
        Most Populated Countries
      </span>
      <div className="flex flex-col gap-1.5">
        {items.map((item) => (
          <div key={item.rank} className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-text-dim w-3 text-right">
              {item.rank}
            </span>
            <div
              className={`flex-1 rounded-lg px-2 py-1.5 text-[10px] font-medium text-center ${
                item.status === "correct"
                  ? "bg-green/10 text-green font-bold"
                  : item.status === "wrong"
                    ? "bg-coral/10 text-coral font-bold"
                    : "bg-white/80 border border-black/5 text-text-secondary"
              }`}
            >
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Quotable Mini Preview ─────────────────────────────────────────── */

function QuotablePreview() {
  const words = [
    { text: "Be", revealed: true },
    { text: "the", revealed: true },
    { text: "change", revealed: true },
    { text: "you", revealed: false },
    { text: "wish", revealed: false },
    { text: "to", revealed: true },
    { text: "see", revealed: false },
  ];
  return (
    <div className="mb-3 rounded-xl bg-gradient-to-br from-purple/5 to-purple/10 border border-purple/15 p-3.5">
      <span className="text-[10px] font-bold uppercase tracking-wider text-purple mb-2.5 block">
        Who said it?
      </span>
      <div className="flex flex-wrap gap-1 mb-2.5">
        {words.map((w, i) => (
          <span
            key={i}
            className={`text-xs font-semibold px-1.5 py-0.5 rounded-md ${
              w.revealed
                ? "text-text-primary"
                : "bg-purple/8 text-purple/40"
            }`}
          >
            {w.revealed ? w.text : "━━━"}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <div className="rounded-lg bg-white/80 border border-black/5 px-2 py-1.5 text-[10px] font-medium text-text-secondary text-center">
          Einstein
        </div>
        <div className="rounded-lg bg-purple text-white px-2 py-1.5 text-[10px] font-bold text-center shadow-[0_2px_8px_rgba(168,85,247,0.3)]">
          Gandhi
        </div>
      </div>
    </div>
  );
}

/* ─── Timeline Mini Preview ─────────────────────────────────────────── */

function TimelinePreview() {
  const events = [
    { year: "1969", label: "Moon Landing", status: "correct" },
    { year: "1989", label: "Berlin Wall Falls", status: "correct" },
    { year: "????", label: "World Wide Web", status: "active" },
    { year: "", label: "First iPhone", status: "pending" },
    { year: "", label: "Mars Rover", status: "pending" },
  ];
  return (
    <div className="mb-3 rounded-xl bg-gradient-to-br from-teal/5 to-teal/10 border border-teal/15 p-3.5">
      <span className="text-[10px] font-bold uppercase tracking-wider text-teal mb-2.5 block">
        Put in order
      </span>
      <div className="flex flex-col gap-1.5">
        {events.map((e, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="text-[9px] font-bold text-text-dim w-7 text-right tabular-nums">
              {e.year}
            </span>
            <div className="flex-1 h-[3px] relative rounded-full overflow-hidden bg-gray-100">
              <div
                className={`absolute inset-0 rounded-full ${
                  e.status === "correct"
                    ? "bg-green"
                    : e.status === "active"
                      ? "bg-teal animate-pulse"
                      : "bg-transparent"
                }`}
              />
            </div>
            <span
              className={`text-[10px] font-medium flex-shrink-0 ${
                e.status === "correct"
                  ? "text-green font-bold"
                  : e.status === "active"
                    ? "text-teal font-bold"
                    : "text-text-dim"
              }`}
            >
              {e.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── 2048 Mini Preview ────────────────────────────────────────────── */

function Game2048Preview() {
  const tiles: number[][] = [
    [2, 0, 4, 0],
    [8, 16, 4, 2],
    [32, 64, 8, 4],
    [128, 256, 32, 16],
  ];
  const tileColor: Record<number, string> = {
    0: "bg-stone-200/60",
    2: "bg-stone-100 text-stone-600",
    4: "bg-stone-200 text-stone-600",
    8: "bg-orange-300 text-white",
    16: "bg-orange-400 text-white",
    32: "bg-orange-500 text-white",
    64: "bg-red-400 text-white",
    128: "bg-amber-300 text-white",
    256: "bg-amber-400 text-white",
  };
  return (
    <div className="mb-3 rounded-xl bg-gradient-to-br from-amber/5 to-amber/10 border border-amber/15 p-3.5">
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-amber">
          Score: 1,024
        </span>
        <span className="text-[10px] font-bold text-text-dim">Best: 4,096</span>
      </div>
      <div className="grid grid-cols-4 gap-1 bg-stone-200/80 rounded-lg p-1.5">
        {tiles.flat().map((v, i) => (
          <div
            key={i}
            className={`${tileColor[v] ?? "bg-purple-500 text-white"} aspect-square flex items-center justify-center rounded-md text-[9px] font-bold shadow-sm`}
          >
            {v > 0 ? v : ""}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Chain Reaction Mini Preview ────────────────────────────────────── */

function ChainReactionPreview() {
  const chain = [
    { word: "FIRE", status: "solved" },
    { link: "→", status: "solved" },
    { word: "TRUCK", status: "solved" },
    { link: "→", status: "active" },
    { word: "???", status: "pending" },
    { link: "→", status: "pending" },
    { word: "???", status: "pending" },
  ];
  return (
    <div className="mb-3 rounded-xl bg-gradient-to-br from-coral/5 to-coral/10 border border-coral/15 p-3.5">
      <span className="text-[10px] font-bold uppercase tracking-wider text-coral mb-2.5 block">
        Complete the chain
      </span>
      <div className="flex items-center gap-1.5 flex-wrap">
        {chain.map((item, i) =>
          "link" in item && item.link ? (
            <span
              key={i}
              className={`text-[10px] font-bold ${
                item.status === "solved" ? "text-green" : item.status === "active" ? "text-coral animate-pulse" : "text-gray-300"
              }`}
            >
              {item.link}
            </span>
          ) : (
            <span
              key={i}
              className={`text-[10px] font-bold px-2.5 py-1 rounded-lg ${
                item.status === "solved"
                  ? "bg-green/10 text-green"
                  : item.status === "active"
                    ? "bg-coral/10 text-coral border border-coral/25"
                    : "bg-white/80 border border-black/5 text-text-dim"
              }`}
            >
              {"word" in item ? item.word : ""}
            </span>
          ),
        )}
      </div>
    </div>
  );
}

/* ─── Wordsmith Mini Preview ────────────────────────────────────────── */

function WordsmithPreview() {
  const tiles = ["F", "O", "R", "G", "E", "D", "S"];
  const powerUps = ["\u{1F525}", "\u26A1", "\u{1F48E}"];
  return (
    <div className="mb-3 rounded-xl bg-gradient-to-br from-amber/5 to-amber/10 border border-amber/15 p-3.5">
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-amber">
          Round 3 of 5
        </span>
        <span className="text-[10px] font-bold text-amber">Score: 247</span>
      </div>
      <div className="flex gap-1 mb-2.5">
        {tiles.map((letter, i) => (
          <span
            key={i}
            className={`w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center rounded-lg text-[10px] sm:text-xs font-bold border shadow-sm ${
              i < 4
                ? "bg-amber/10 border-amber/25 text-amber"
                : "bg-white/80 border-black/5 text-text-primary"
            }`}
          >
            {letter}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-1.5">
        {powerUps.map((emoji, i) => (
          <span key={i} className="text-xs bg-amber/10 rounded-full px-2 py-0.5">
            {emoji}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── Meteor Mayhem Mini Preview ─────────────────────────────────────── */

function MeteorPreview() {
  return (
    <div className="mb-3 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 border border-coral/20 p-3.5 relative overflow-hidden">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-coral">Score: 2,450</span>
        <span className="text-[10px] font-bold text-gray-400">Wave 3</span>
      </div>
      <div className="flex justify-center gap-3 py-3">
        <span className="text-3xl" style={{ animation: "meteor-trail 1.5s ease-in-out infinite" }}>☄️</span>
        <span className="text-3xl" style={{ animation: "meteor-trail 1.5s ease-in-out infinite 0.3s" }}>☄️</span>
        <span className="text-2xl" style={{ animation: "float 2s ease-in-out infinite" }}>🚀</span>
        <span className="text-3xl" style={{ animation: "meteor-trail 1.5s ease-in-out infinite 0.6s" }}>☄️</span>
      </div>
      <div className="flex justify-center gap-1 mt-1">
        {[1, 2, 3].map((i) => (
          <span key={i} className="text-[10px] text-coral">❤️</span>
        ))}
      </div>
      {/* Neon glow overlay */}
      <div className="absolute inset-0 pointer-events-none rounded-xl" style={{background: "radial-gradient(ellipse at 50% 80%, rgba(255,107,107,0.1) 0%, transparent 60%)"}} />
    </div>
  );
}

/* ─── Big Ah Sword Mini Preview ──────────────────────────────────────── */

function SwordPreview() {
  return (
    <div className="mb-3 rounded-xl bg-gradient-to-br from-coral/5 to-coral/10 border border-coral/15 p-3.5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-coral">Level 12</span>
        <span className="text-[10px] font-bold text-amber bg-amber/8 px-2 py-0.5 rounded-full">340 gold</span>
      </div>
      <div className="flex justify-center py-3">
        <span className="text-5xl" style={{ animation: "sword-swing 2s ease-in-out infinite", transformOrigin: "bottom center", display: "inline-block" }}>⚔️</span>
      </div>
      <div className="flex justify-between text-[9px] mt-1 bg-white/60 rounded-lg px-3 py-1.5">
        <span className="text-text-dim">ATK: <span className="text-coral font-bold">128</span></span>
        <span className="text-text-dim">SIZE: <span className="text-purple font-bold">MEGA</span></span>
        <span className="text-text-dim">SPD: <span className="text-teal font-bold">1.4x</span></span>
      </div>
    </div>
  );
}

/* ─── Sky Hopper Mini Preview ────────────────────────────────────────── */

function SkyHopperPreview() {
  return (
    <div className="mb-3 rounded-xl bg-gradient-to-b from-[#87CEEB]/30 to-[#E0F7FA]/30 border border-sky/15 p-3.5 relative overflow-hidden">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-sky">Score: 47</span>
        <span className="text-[10px] font-bold text-amber bg-amber/8 px-2 py-0.5 rounded-full">Best: 112</span>
      </div>

      {/* Game scene */}
      <div className="relative flex items-end justify-center h-24 sm:h-28">
        {/* Pipe 1 - left */}
        <div className="absolute left-[18%] top-0 bottom-3 flex flex-col items-center gap-7">
          <div className="w-6 flex-1 bg-[#4CAF50] rounded-b-sm shadow-sm relative">
            <div className="absolute bottom-0 left-[-2px] right-[-2px] h-3 bg-[#43A047] rounded-sm" />
          </div>
          <div className="w-6 flex-1 bg-[#4CAF50] rounded-t-sm shadow-sm relative">
            <div className="absolute top-0 left-[-2px] right-[-2px] h-3 bg-[#43A047] rounded-sm" />
          </div>
        </div>

        {/* Bird - yellow circle facing right */}
        <div className="absolute left-[42%] top-[30%] z-10">
          <svg width="32" height="28" viewBox="0 0 32 28" fill="none">
            {/* Body */}
            <ellipse cx="14" cy="14" rx="12" ry="11" fill="#F7B731" />
            {/* Wing */}
            <ellipse cx="10" cy="16" rx="7" ry="5" fill="#FF9800" />
            {/* Eye white */}
            <circle cx="19" cy="10" r="5" fill="white" />
            {/* Eye pupil */}
            <circle cx="20.5" cy="10" r="2.5" fill="#333" />
            {/* Beak */}
            <polygon points="26,13 32,15 26,17" fill="#FF5722" />
          </svg>
        </div>

        {/* Pipe 2 - right */}
        <div className="absolute right-[18%] top-0 bottom-3 flex flex-col items-center gap-10">
          <div className="w-6 flex-1 bg-[#4CAF50] rounded-b-sm shadow-sm relative">
            <div className="absolute bottom-0 left-[-2px] right-[-2px] h-3 bg-[#43A047] rounded-sm" />
          </div>
          <div className="w-6 flex-1 bg-[#4CAF50] rounded-t-sm shadow-sm relative">
            <div className="absolute top-0 left-[-2px] right-[-2px] h-3 bg-[#43A047] rounded-sm" />
          </div>
        </div>

        {/* Ground */}
        <div className="absolute bottom-0 left-0 right-0 h-3 bg-[#8B6914] rounded-b-lg">
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#4CAF50]" />
        </div>
      </div>
    </div>
  );
}

/* ─── Image-based Previews ────────────────────────────────────────────── */

function HeardlePreview() {
  return (
    <div className="mb-4 rounded-xl overflow-hidden">
      <Image src="/images/heardle.jpg" alt="Heardle - guess the song" width={688} height={384} className="w-full h-auto" />
    </div>
  );
}

function FramedPreview() {
  return (
    <div className="mb-4 rounded-xl overflow-hidden">
      <Image src="/images/framed.jpg" alt="Framed - guess the movie" width={688} height={384} className="w-full h-auto" />
    </div>
  );
}

function SlimePreview() {
  return (
    <div className="mb-4 rounded-xl overflow-hidden">
      <Image src="/images/slime-volleyball.jpg" alt="Slime Volleyball" width={688} height={384} className="w-full h-auto" />
    </div>
  );
}

function KoalaPreview() {
  const upgrades = [
    { emoji: "🌿", name: "Baby Koala", count: 12, lps: "2.4" },
    { emoji: "🪺", name: "Cozy Nest", count: 5, lps: "8.0" },
    { emoji: "🌳", name: "Eucalyptus Grove", count: 2, lps: "15.0" },
  ];

  return (
    <div className="mb-3 rounded-xl bg-gradient-to-br from-green/5 to-green/10 border border-green/15 p-3.5">
      {/* Header */}
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-green">Koala Colony</span>
        <span className="text-[10px] font-bold text-green tabular-nums bg-green/8 px-2 py-0.5 rounded-full">🍃 12,847</span>
      </div>

      {/* Koala click target */}
      <div className="flex justify-center mb-2.5">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-green/15 to-green/25 border-2 border-green/30 flex items-center justify-center shadow-sm">
          <span className="text-3xl sm:text-4xl select-none">🐨</span>
        </div>
      </div>

      {/* Per-second indicator */}
      <div className="text-center mb-2.5">
        <span className="text-[10px] text-text-dim">+25.4 leaves/sec</span>
      </div>

      {/* Mini upgrade list */}
      <div className="flex flex-col gap-1">
        {upgrades.map((u, i) => (
          <div key={i} className="flex items-center gap-2 bg-white/60 rounded-lg px-2 py-1 border border-green/10">
            <span className="text-xs">{u.emoji}</span>
            <span className="text-[9px] sm:text-[10px] font-semibold text-text-primary flex-1">{u.name}</span>
            <span className="text-[8px] text-text-dim">x{u.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SnakePreview() {
  return (
    <div className="mb-4 rounded-xl overflow-hidden">
      <Image src="/images/snake-arena.jpg" alt="Snake Arena" width={688} height={384} className="w-full h-auto" />
    </div>
  );
}

/* ─── Wordslay Mini Preview ─────────────────────────────────────────── */

function DungeonPreview() {
  return (
    <div
      className="relative mb-3 flex min-h-36 w-full flex-col justify-between overflow-hidden rounded-xl border border-[#b07037] bg-[#29150d] p-3 text-white"
      style={{ background: 'linear-gradient(#180f18a8, transparent 55%, #150910d9), url("/wordslay/daily/keep.webp") center / cover' }}
    >
      <div className="flex justify-between gap-2 font-bold text-xs">
        <span>Room 10 / 10</span>
        <span>Boss battle</span>
      </div>
      <div className="flex justify-center gap-1">
        {["S", "T", "O", "R", "M"].map((l) => (
          <span key={l} className="grid h-9 w-8 place-items-center rounded-md border border-amber-100 bg-amber-200 font-serif text-lg font-bold text-amber-950 shadow-[0_3px_0_#935523]">{l}</span>
        ))}
      </div>
    </div>
  );
}

function LexiconPreview() {
  const tiles = ["Q", "U", "E", "S", "T"];
  return (
    <div className="mb-3 rounded-xl bg-gradient-to-br from-purple/5 to-purple/10 border border-purple/15 p-3.5">
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-purple">Stage 4</span>
        <span className="text-[10px] font-bold text-purple">Score: 580</span>
      </div>
      <div className="flex gap-1 justify-center mb-2.5">
        {tiles.map((letter, i) => (
          <span
            key={i}
            className="w-6 h-6 sm:w-9 sm:h-9 flex items-center justify-center rounded-lg text-[10px] sm:text-xs font-bold bg-purple/10 border border-purple/20 text-purple shadow-sm"
          >
            {letter}
          </span>
        ))}
      </div>
      <div className="flex justify-center gap-3 text-[9px] text-text-dim">
        <span>Words: <span className="text-purple font-bold">12</span></span>
        <span>Letters: <span className="text-purple font-bold">7</span></span>
      </div>
    </div>
  );
}

/* ─── Rift Mini Preview ─────────────────────────────────────────────────── */

function RiftPreview() {
  // Mini hex grid data: a small snapshot of faction-controlled territory
  // Each row is offset to create a honeycomb pattern
  const hexRows: { faction: "crimson" | "verdant" | "azure" | null; type: "plains" | "fortress" | "capital" }[][] = [
    [
      { faction: "crimson", type: "plains" },
      { faction: "crimson", type: "fortress" },
      { faction: "crimson", type: "plains" },
      { faction: null, type: "plains" },
      { faction: "azure", type: "plains" },
    ],
    [
      { faction: "crimson", type: "capital" },
      { faction: "crimson", type: "plains" },
      { faction: null, type: "plains" },
      { faction: "azure", type: "plains" },
      { faction: "azure", type: "fortress" },
    ],
    [
      { faction: "crimson", type: "plains" },
      { faction: "verdant", type: "plains" },
      { faction: "verdant", type: "plains" },
      { faction: null, type: "plains" },
      { faction: "azure", type: "capital" },
    ],
    [
      { faction: "verdant", type: "fortress" },
      { faction: "verdant", type: "capital" },
      { faction: "verdant", type: "plains" },
      { faction: "verdant", type: "plains" },
      { faction: "azure", type: "plains" },
    ],
  ];

  const factionColors = {
    crimson: { bg: "bg-[#FF6B6B]", text: "text-[#FF6B6B]", light: "bg-[#FF6B6B]/15" },
    verdant: { bg: "bg-[#22C55E]", text: "text-[#22C55E]", light: "bg-[#22C55E]/15" },
    azure: { bg: "bg-[#45B7D1]", text: "text-[#45B7D1]", light: "bg-[#45B7D1]/15" },
  };

  const typeIcons: Record<string, string> = {
    capital: "♚",
    fortress: "♞",
    plains: "",
  };

  const territory = { crimson: 38, verdant: 31, azure: 31 };

  return (
    <div className="mb-3 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 border border-purple/20 p-3.5">
      {/* Header */}
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-purple">
          Territory War
        </span>
        <span className="text-[10px] font-bold text-gray-400">Season 4</span>
      </div>

      {/* Mini hex grid */}
      <div className="flex flex-col items-center gap-[3px] mb-3">
        {hexRows.map((row, ri) => (
          <div
            key={ri}
            className="flex gap-[3px]"
            style={{ marginLeft: ri % 2 === 1 ? 14 : 0 }}
          >
            {row.map((hex, ci) => {
              const color = hex.faction ? factionColors[hex.faction] : null;
              return (
                <div
                  key={ci}
                  className={`w-6 h-5 flex items-center justify-center text-[8px] font-bold rounded-sm ${
                    color
                      ? `${color.bg} text-white/90`
                      : "bg-gray-200 text-gray-400"
                  }`}
                  style={{
                    clipPath: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
                    width: 26,
                    height: 24,
                  }}
                >
                  {typeIcons[hex.type]}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Territory control bars */}
      <div className="flex gap-0.5 rounded-full overflow-hidden h-2 mb-2">
        <div className="bg-[#FF6B6B]" style={{ width: `${territory.crimson}%` }} />
        <div className="bg-[#22C55E]" style={{ width: `${territory.verdant}%` }} />
        <div className="bg-[#45B7D1]" style={{ width: `${territory.azure}%` }} />
      </div>

      {/* Faction labels */}
      <div className="flex justify-between text-[9px] mb-2.5">
        <span className="text-[#FF6B6B] font-bold">Crimson {territory.crimson}%</span>
        <span className="text-[#22C55E] font-bold">Verdant {territory.verdant}%</span>
        <span className="text-[#45B7D1] font-bold">Azure {territory.azure}%</span>
      </div>

      {/* Duel preview */}
      <div className="flex items-center justify-between bg-white/10 rounded-lg px-2.5 py-2 border border-white/10">
        <div className="flex items-center gap-1.5">
          <span className="text-[9px] font-bold text-purple uppercase">Duel</span>
          <span className="text-[10px] font-semibold text-gray-200">Word Blitz</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-[9px] text-gray-400">ELO</span>
          <span className="text-[10px] font-bold text-amber">1247</span>
          <span className="text-[8px] px-1 py-0.5 rounded bg-amber/20 text-amber font-bold uppercase">Captain</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Word Bloom Mini Preview ──────────────────────────────────────────── */

function WordBloomPreview() {
  const center = "R";
  const petals = ["T", "A", "E", "S", "L", "N"];
  const petalPositions = [
    { x: 0, y: -28 },
    { x: 24, y: -14 },
    { x: 24, y: 14 },
    { x: 0, y: 28 },
    { x: -24, y: 14 },
    { x: -24, y: -14 },
  ];

  return (
    <div className="mb-3 rounded-xl bg-gradient-to-br from-green/5 to-green/10 border border-green/15 p-3.5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-green">Word Bloom</span>
        <span className="text-[10px] font-bold text-green">Bloom 🌸</span>
      </div>
      <div className="flex justify-center mb-2">
        <div className="relative" style={{ width: 80, height: 80 }}>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-green text-white font-bold text-[11px] flex items-center justify-center shadow-sm">
            {center}
          </div>
          {petals.map((letter, i) => {
            const pos = petalPositions[i];
            return (
              <div
                key={i}
                className="absolute left-1/2 top-1/2 w-6 h-6 rounded-full bg-white border border-border-light text-text-primary font-bold text-[10px] flex items-center justify-center shadow-sm"
                style={{
                  transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))`,
                }}
              >
                {letter}
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex justify-center gap-3 text-[9px] text-text-dim">
        <span>Found: <span className="text-green font-bold">8</span></span>
        <span>Score: <span className="text-green font-bold">42</span></span>
      </div>
    </div>
  );
}

/* ─── Orb Merge Mini Preview ────────────────────────────────────────── */

function OrbMergePreview() {
  const orbs = [
    { x: 38, y: 62, r: 10, color: "#a855f7", glow: "rgba(168,85,247,0.5)", name: "Nova" },
    { x: 62, y: 58, r: 10, color: "#a855f7", glow: "rgba(168,85,247,0.5)", name: "Nova" },
    { x: 50, y: 38, r: 13, color: "#ff6b9d", glow: "rgba(255,107,157,0.5)", name: "Bloom" },
    { x: 25, y: 75, r: 7, color: "#feca57", glow: "rgba(254,202,87,0.4)", name: "Glow" },
    { x: 75, y: 72, r: 8, color: "#48dbfb", glow: "rgba(72,219,251,0.4)", name: "Pulse" },
    { x: 50, y: 80, r: 6, color: "#ff9f43", glow: "rgba(255,159,67,0.4)", name: "Ember" },
    { x: 35, y: 48, r: 5, color: "#ff6b6b", glow: "rgba(255,107,107,0.4)", name: "Spark" },
    { x: 68, y: 44, r: 9, color: "#0abde3", glow: "rgba(10,189,227,0.4)", name: "Surge" },
  ];

  return (
    <div className="mb-3 rounded-xl border border-purple/20 p-3.5 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #080515 0%, #0f0a1e 50%, #1a1035 100%)" }}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-purple">Score: 1,280</span>
        <span className="text-[10px] font-bold text-gray-400 bg-white/5 px-2 py-0.5 rounded-full">Best: 3,450</span>
      </div>

      {/* Cup with orbs */}
      <div className="relative mx-auto" style={{ width: 120, height: 90 }}>
        {/* Cup outline */}
        <svg viewBox="0 0 120 90" className="absolute inset-0 w-full h-full">
          <path
            d="M 20 10 L 15 80 Q 15 88 25 88 L 95 88 Q 105 88 105 80 L 100 10"
            fill="none"
            stroke="rgba(168,85,247,0.3)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>

        {/* Orbs */}
        {orbs.map((orb, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${orb.x}%`,
              top: `${orb.y}%`,
              width: orb.r * 2,
              height: orb.r * 2,
              transform: "translate(-50%, -50%)",
              background: `radial-gradient(circle at 35% 35%, ${orb.color}, ${orb.color}aa 70%)`,
              boxShadow: `0 0 ${orb.r}px ${orb.glow}`,
            }}
          />
        ))}
      </div>

      {/* Tier legend */}
      <div className="flex justify-center gap-1.5 mt-2.5">
        {[
          { color: "#ff6b6b", label: "Spark" },
          { color: "#feca57", label: "Glow" },
          { color: "#48dbfb", label: "Pulse" },
          { color: "#a855f7", label: "Nova" },
          { color: "#ff6b9d", label: "Bloom" },
        ].map((t, i) => (
          <div key={i} className="flex items-center gap-0.5">
            <div className="w-2 h-2 rounded-full" style={{ background: t.color, boxShadow: `0 0 4px ${t.color}66` }} />
            <span className="text-[7px] text-gray-500">{t.label}</span>
          </div>
        ))}
      </div>

      {/* Subtle star dots */}
      {[
        { x: 8, y: 15 }, { x: 92, y: 22 }, { x: 15, y: 88 }, { x: 88, y: 85 },
        { x: 50, y: 8 }, { x: 30, y: 20 }, { x: 78, y: 12 },
      ].map((s, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white/20"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: 1.5, height: 1.5 }}
        />
      ))}
    </div>
  );
}

/* ─── Globle Mini Preview ──────────────────────────────────────────────── */

function GloblePreview() {
  const guesses = [
    { flag: "🇧🇷", name: "Brazil", km: "9,450", color: "#67e8f9", arrow: "↗️" },
    { flag: "🇳🇬", name: "Nigeria", km: "4,120", color: "#fbbf24", arrow: "➡️" },
    { flag: "🇪🇬", name: "Egypt", km: "1,200", color: "#f97316", arrow: "↗️" },
    { flag: "🇹🇷", name: "Turkey", km: "340", color: "#ef4444", arrow: "↘️" },
  ];
  return (
    <div className="mb-3 rounded-xl bg-gradient-to-br from-green/5 to-green/10 border border-green/15 p-3.5">
      {/* Globe icon + label */}
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-green">Mystery Country</span>
        <span className="text-[10px] font-bold text-green">4 guesses</span>
      </div>

      {/* Mini globe + guess rows */}
      <div className="flex gap-3">
        {/* Simple globe SVG */}
        <div className="flex-shrink-0 flex items-center justify-center">
          <svg width="56" height="56" viewBox="0 0 56 56">
            <circle cx="28" cy="28" r="26" fill="#1a3a5c" stroke="#4da6ff" strokeWidth="1" strokeOpacity="0.3" />
            <ellipse cx="28" cy="28" rx="26" ry="26" fill="none" stroke="#4da6ff" strokeWidth="0.3" strokeOpacity="0.2" />
            <ellipse cx="28" cy="28" rx="13" ry="26" fill="none" stroke="#4da6ff" strokeWidth="0.3" strokeOpacity="0.2" />
            <line x1="2" y1="28" x2="54" y2="28" stroke="#4da6ff" strokeWidth="0.3" strokeOpacity="0.2" />
            <line x1="2" y1="18" x2="54" y2="18" stroke="#4da6ff" strokeWidth="0.3" strokeOpacity="0.15" />
            <line x1="2" y1="38" x2="54" y2="38" stroke="#4da6ff" strokeWidth="0.3" strokeOpacity="0.15" />
            {/* Simplified land blobs */}
            <path d="M20,12 Q24,10 28,12 Q30,16 26,18 Q22,16 20,12Z" fill="#556b5e" opacity="0.7" />
            <path d="M32,14 Q38,12 40,16 Q38,22 34,20 Q30,18 32,14Z" fill="#556b5e" opacity="0.7" />
            <path d="M30,24 Q34,22 36,26 Q34,34 30,32 Q28,28 30,24Z" fill="#556b5e" opacity="0.7" />
            <path d="M14,22 Q20,20 22,24 Q20,30 16,28 Q12,26 14,22Z" fill="#556b5e" opacity="0.7" />
            <path d="M36,30 Q40,28 42,32 Q40,38 36,36 Q34,34 36,30Z" fill="#556b5e" opacity="0.7" />
            {/* Colored guess dots */}
            <circle cx="18" cy="34" r="3" fill="#67e8f9" stroke="white" strokeWidth="0.8" />
            <circle cx="29" cy="28" r="3" fill="#fbbf24" stroke="white" strokeWidth="0.8" />
            <circle cx="33" cy="22" r="3" fill="#f97316" stroke="white" strokeWidth="0.8" />
            <circle cx="35" cy="18" r="3.5" fill="#ef4444" stroke="white" strokeWidth="0.8" />
          </svg>
        </div>

        {/* Guess list */}
        <div className="flex-1 flex flex-col gap-1 min-w-0">
          {guesses.map((g) => (
            <div key={g.name} className="flex items-center gap-1.5 min-w-0">
              <div className="w-1.5 h-4 rounded-full flex-shrink-0" style={{ backgroundColor: g.color }} />
              <span className="text-[11px]">{g.flag}</span>
              <span className="text-[10px] font-medium text-text-primary truncate flex-1">{g.name}</span>
              <span className="text-[9px] text-text-dim flex-shrink-0">{g.km} km {g.arrow}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Color legend */}
      <div className="mt-2.5 flex items-center justify-center gap-1">
        <span className="text-[8px] text-text-dim">Far</span>
        {["#67e8f9", "#4ade80", "#facc15", "#fb923c", "#ef4444"].map((c) => (
          <div key={c} className="h-2 w-3 rounded-sm" style={{ backgroundColor: c }} />
        ))}
        <span className="text-[8px] text-text-dim">Close</span>
      </div>
    </div>
  );
}

/* ─── Vocab Vault Mini Preview ──────────────────────────────────────────── */

function VocabVaultPreview() {
  return (
    <div className="mb-3 rounded-xl bg-gradient-to-br from-purple/5 to-purple/10 border border-purple/15 p-3.5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-purple">Word 3 of 5</span>
        <span className="text-[10px] font-bold text-purple tabular-nums bg-purple/8 px-2 py-0.5 rounded-full">9/15</span>
      </div>
      <p className="text-[10px] text-text-dim mb-1">Lasting only a short time</p>
      <p className="text-[10px] text-text-dim italic mb-2.5">&quot;The beauty of cherry blossoms is ______.&quot;</p>
      <div className="flex gap-1.5 items-center justify-center">
        <div className="flex-1 rounded-lg bg-white/80 border border-purple/20 px-2 py-1.5 text-[10px] text-text-secondary">ephemeral</div>
        <span className="text-[9px] font-semibold text-white bg-purple rounded-full px-2.5 py-1 shadow-sm">Check</span>
      </div>
      <div className="flex gap-1 mt-2 justify-center">
        <span className="text-[9px] text-purple/60">Hint: starts with &quot;E&quot;</span>
      </div>
    </div>
  );
}

/* ─── Root Words Mini Preview ──────────────────────────────────────────── */

function RootWordsPreview() {
  const foundWords = ["biology", "biography", "biopsy", "biome"];
  return (
    <div className="mb-3 rounded-xl bg-gradient-to-br from-teal/5 to-teal/10 border border-teal/15 p-3.5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-teal">Root: BIO</span>
        <span className="text-[10px] font-bold text-coral tabular-nums bg-coral/8 px-2 py-0.5 rounded-full">⏱ 67s</span>
      </div>
      <p className="text-[10px] text-text-dim mb-2">meaning: life &middot; Greek</p>
      <div className="flex flex-wrap gap-1 mb-2">
        {foundWords.map((w) => (
          <span key={w} className="text-[9px] font-medium bg-teal/15 text-teal border border-teal/20 rounded-full px-2 py-0.5">{w}</span>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <span className="text-[9px] text-text-dim">4 words &middot; 8 pts</span>
        <div className="w-16 h-1 rounded-full bg-gray-200 overflow-hidden">
          <div className="h-full bg-teal rounded-full" style={{ width: "74%" }} />
        </div>
      </div>
    </div>
  );
}

/* ─── Periodic Puzzle Mini Preview ─────────────────────────────────────── */

function PeriodicPuzzlePreview() {
  const guesses = [
    { sym: "Fe", name: "Iron", num: "26", numDir: "↓", per: "4", perDir: "↓", grp: "8", grpDir: "↑", cat: false, state: true },
    { sym: "Cu", name: "Copper", num: "29", numDir: "↓", per: "4", perDir: "↓", grp: "11", grpDir: "↑", cat: false, state: true },
  ];
  return (
    <div className="mb-3 rounded-xl bg-gradient-to-br from-green/5 to-green/10 border border-green/15 p-3.5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-green">Guess 2/6</span>
        <span className="text-[10px] font-bold text-green tabular-nums bg-green/8 px-2 py-0.5 rounded-full">⚛️</span>
      </div>
      <div className="space-y-1">
        {guesses.map((g) => (
          <div key={g.sym} className="flex gap-0.5 items-center">
            <span className="text-[9px] font-bold text-text-primary w-5">{g.sym}</span>
            <span className="flex-1 grid grid-cols-5 gap-0.5">
              <span className="rounded bg-amber-400 text-white text-[8px] font-bold text-center py-0.5">{g.num}{g.numDir}</span>
              <span className="rounded bg-amber-400 text-white text-[8px] font-bold text-center py-0.5">{g.per}{g.perDir}</span>
              <span className="rounded bg-amber-400 text-white text-[8px] font-bold text-center py-0.5">{g.grp}{g.grpDir}</span>
              <span className={`rounded ${g.cat ? "bg-green-500" : "bg-red-500"} text-white text-[8px] font-bold text-center py-0.5`}>Cat</span>
              <span className={`rounded ${g.state ? "bg-green-500" : "bg-red-500"} text-white text-[8px] font-bold text-center py-0.5`}>St</span>
            </span>
          </div>
        ))}
      </div>
      <div className="flex gap-0.5 mt-2 justify-center">
        {["H", "He", "Li", "Be", "B", "C", "N", "O"].map((s) => (
          <span key={s} className="w-4 h-4 flex items-center justify-center rounded-sm bg-blue-400/80 text-white text-[7px] font-bold">{s}</span>
        ))}
        <span className="text-[8px] text-text-dim ml-0.5">...</span>
      </div>
    </div>
  );
}

/* ─── Outrank Mini Preview ─────────────────────────────────────────────── */

function OutrankPreview() {
  return (
    <div className="mb-3 rounded-xl bg-gradient-to-br from-sky/5 to-sky/10 border border-sky/15 p-3.5">
      {/* Header: concept + current streak */}
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-sky">Which is more?</span>
        <span className="text-[10px] font-bold text-coral tabular-nums bg-coral/8 px-2 py-0.5 rounded-full">🔥 12</span>
      </div>

      {/* The question */}
      <p className="text-[11px] font-semibold text-text-primary text-center mb-2.5 leading-snug">
        Bigger population?
      </p>

      {/* Head-to-head reveal */}
      <div className="flex items-stretch gap-2">
        {/* Left — picked + correct */}
        <div className="flex-1 rounded-lg bg-sky text-white px-2 py-2.5 text-center shadow-[0_2px_8px_rgba(69,183,209,0.3)] relative">
          <span className="absolute top-1 right-1.5 text-[9px] font-bold">✓</span>
          <div className="text-xl leading-none mb-1">🗼</div>
          <div className="text-[10px] font-bold leading-tight">Tokyo</div>
          <div className="text-[11px] font-extrabold tabular-nums mt-0.5">37.4M</div>
        </div>

        {/* VS badge */}
        <div className="flex items-center justify-center">
          <span className="text-[8px] font-extrabold text-text-dim bg-white rounded-full w-5 h-5 flex items-center justify-center border border-black/5 shadow-sm">
            VS
          </span>
        </div>

        {/* Right — the lower value */}
        <div className="flex-1 rounded-lg bg-white/80 border border-black/5 px-2 py-2.5 text-center">
          <div className="text-xl leading-none mb-1">🎡</div>
          <div className="text-[10px] font-bold text-text-secondary leading-tight">London</div>
          <div className="text-[11px] font-semibold text-text-dim tabular-nums mt-0.5">9.0M</div>
        </div>
      </div>

      {/* Viral hook */}
      <p className="text-[9px] text-text-dim text-center mt-2.5">
        Build a streak &middot; challenge a friend
      </p>
    </div>
  );
}

/* ─── Brick Blitz Mini Preview ─────────────────────────────────────────── */

function BrickBlitzPreview() {
  // Three rows of neon bricks (color = durability), a ball, and the paddle.
  const rows = [
    { color: "#A855F7", glow: "rgba(168,85,247,0.5)", cells: [1, 1, 0, 1, 1, 1, 0, 1] },
    { color: "#45B7D1", glow: "rgba(69,183,209,0.5)", cells: [1, 1, 1, 1, 1, 1, 1, 1] },
    { color: "#4ECDC4", glow: "rgba(78,205,196,0.5)", cells: [1, 0, 1, 1, 1, 1, 0, 1] },
  ];
  return (
    <div
      className="mb-3 rounded-xl border border-teal/20 p-3.5 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0b1020 0%, #121633 55%, #0a0f1f 100%)" }}
    >
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-teal">Score: 2,480</span>
        <span className="text-[10px] font-bold text-coral bg-coral/15 px-2 py-0.5 rounded-full">3× COMBO</span>
      </div>

      {/* Brick field */}
      <div className="relative h-24 sm:h-28">
        <div className="flex flex-col gap-1">
          {rows.map((row, ri) => (
            <div key={ri} className="flex gap-1 justify-center">
              {row.cells.map((on, ci) =>
                on ? (
                  <div
                    key={ci}
                    className="h-3 flex-1 rounded-[2px]"
                    style={{ background: row.color, boxShadow: `0 0 5px ${row.glow}`, maxWidth: 30 }}
                  />
                ) : (
                  <div key={ci} className="h-3 flex-1" style={{ maxWidth: 30 }} />
                ),
              )}
            </div>
          ))}
        </div>

        {/* Falling power-up */}
        <div
          className="absolute left-[30%] top-[52%] w-5 h-3.5 rounded-full flex items-center justify-center text-[8px] font-bold text-[#0b1020]"
          style={{ background: "#FF6B6B", boxShadow: "0 0 8px rgba(255,107,107,0.6)" }}
        >
          ✦
        </div>

        {/* Ball */}
        <div
          className="absolute left-[58%] top-[68%] w-2.5 h-2.5 rounded-full bg-white"
          style={{ boxShadow: "0 0 8px rgba(255,255,255,0.9)" }}
        />

        {/* Paddle */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-0 h-2 w-12 rounded-full"
          style={{ background: "linear-gradient(180deg,#fff,#4ECDC4)", boxShadow: "0 0 10px rgba(78,205,196,0.7)" }}
        />
      </div>
    </div>
  );
}

/* ─── Cascade Mini Preview ─────────────────────────────────────────────── */

function CascadePreview() {
  // A mini well: a purple T-piece falling above a multi-colored stack with a
  // gap waiting to be cleared, plus a NEXT box — the falling-block at a glance.
  const C = "#22d3ee", P = "#a855f7", G = "#22c55e", Y = "#fbbf24", O = "#fb923c", R = "#ff6b6b", B = "#3b82f6";
  const X: string | null = null;
  const rows: (string | null)[][] = [
    [X, X, X, X, X, X],
    [X, X, P, P, P, X],
    [X, X, X, P, X, X],
    [X, X, X, X, X, X],
    [X, X, X, X, X, X],
    [C, X, X, X, X, G],
    [C, C, X, X, Y, G],
    [B, C, O, X, Y, G],
    [B, B, O, O, Y, R],
  ];
  return (
    <div
      className="mb-3 rounded-xl border border-cyan-400/20 p-3.5 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0b1020 0%, #121633 55%, #0a0f1f 100%)" }}
    >
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">Score: 12,400</span>
        <span className="text-[10px] font-bold text-coral bg-coral/15 px-2 py-0.5 rounded-full">LVL 4</span>
      </div>
      <div className="flex justify-center gap-2.5">
        {/* Well */}
        <div className="grid" style={{ gridTemplateColumns: "repeat(6, 15px)", gap: 2 }}>
          {rows.flat().map((col, i) => (
            <div
              key={i}
              className="rounded-[2px]"
              style={{
                width: 15,
                height: 15,
                background: col ?? "rgba(255,255,255,0.04)",
                boxShadow: col ? `0 0 5px ${col}aa` : undefined,
              }}
            />
          ))}
        </div>
        {/* Next */}
        <div className="flex flex-col items-center gap-1 pt-1">
          <span className="text-[8px] font-bold text-white/40">NEXT</span>
          <div className="grid grid-cols-2 gap-[2px]">
            {[Y, Y, Y, Y].map((c, i) => (
              <div key={i} className="rounded-[2px]" style={{ width: 11, height: 11, background: c, boxShadow: `0 0 4px ${c}aa` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── SAT/ACT Vocab Mini Preview ───────────────────────────────────────── */

function SATACTVocabPreview() {
  return (
    <div className="mb-3 rounded-xl bg-gradient-to-br from-purple/5 to-purple/10 border border-purple/15 p-3.5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-purple">Word → Definition</span>
        <span className="text-[10px] font-bold text-amber bg-amber/8 px-2 py-0.5 rounded-full">🔥 5</span>
      </div>
      <p className="text-base font-bold text-text-primary leading-none">aberration</p>
      <p className="text-[10px] text-text-dim italic mb-2">noun</p>
      <div className="space-y-1">
        <div className="rounded-lg bg-purple text-white px-2.5 py-1.5 text-[10px] font-bold shadow-[0_2px_8px_rgba(168,85,247,0.3)]">
          A departure from what is normal or expected
        </div>
        <div className="rounded-lg bg-white/80 border border-black/5 px-2.5 py-1.5 text-[10px] font-medium text-text-secondary">
          An award or expression of praise
        </div>
        <div className="rounded-lg bg-white/80 border border-black/5 px-2.5 py-1.5 text-[10px] font-medium text-text-secondary">
          Extreme greed for wealth
        </div>
      </div>
    </div>
  );
}

/* ─── Wave Rider Mini Preview ──────────────────────────────────────────── */

function WaveRiderPreview() {
  // A synthwave scene: sun + neon waveform terrain with a surfer riding it,
  // a golden orb, a red crystal hazard, and a live equalizer to say "music".
  const stars = [
    { x: 8, y: 16 }, { x: 22, y: 9 }, { x: 34, y: 22 }, { x: 58, y: 12 },
    { x: 71, y: 8 }, { x: 84, y: 20 }, { x: 92, y: 11 }, { x: 16, y: 28 },
    { x: 48, y: 7 }, { x: 64, y: 25 },
  ];
  const eqBars = [0.4, 0.7, 0.55, 0.95, 0.6, 0.8, 0.45, 0.7, 0.9, 0.5, 0.75, 0.6, 0.85, 0.5, 0.65, 0.8];

  return (
    <div
      className="mb-3 rounded-xl border border-purple/20 p-3.5 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #070418 0%, #1b0b3a 55%, #3a1d63 100%)" }}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-purple">Surf the music</span>
        <span className="text-[10px] font-bold text-amber bg-amber/10 px-2 py-0.5 rounded-full">♥♥♥♥♥</span>
      </div>

      {/* Scene */}
      <div className="relative h-24 sm:h-28 rounded-lg overflow-hidden" style={{ background: "linear-gradient(180deg, #0a0420 0%, #1b0b3a 60%, #2a1356 100%)" }}>
        {/* Sun */}
        <div
          className="absolute"
          style={{
            left: "68%", top: 10, width: 56, height: 56, borderRadius: "9999px",
            background: "radial-gradient(circle at 50% 40%, #ffe79e, #ff9e5e 42%, #ff4d8d 72%, rgba(155,93,229,0.15))",
            boxShadow: "0 0 22px rgba(255,77,141,0.55)",
            animation: "wr-sun-glow 3.2s ease-in-out infinite",
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              borderRadius: "9999px",
              background: "repeating-linear-gradient(to bottom, transparent 0 5px, rgba(10,4,25,0.92) 5px 7px)",
              WebkitMaskImage: "linear-gradient(to bottom, transparent 48%, #000 48%)",
              maskImage: "linear-gradient(to bottom, transparent 48%, #000 48%)",
            }}
          />
        </div>

        {/* Stars */}
        {stars.map((s, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: 1.5, height: 1.5, left: `${s.x}%`, top: `${s.y}%`, opacity: 0.55,
              animation: `wr-twinkle ${1.6 + (i % 4) * 0.4}s ease-in-out ${i * 0.18}s infinite`,
            }}
          />
        ))}

        {/* Synthwave floor */}
        <div
          className="absolute bottom-0 left-0 right-0 h-14"
          style={{
            background:
              "repeating-linear-gradient(to bottom, rgba(0,245,212,0.10) 0 1px, transparent 1px 12px), repeating-linear-gradient(to right, rgba(0,245,212,0.08) 0 1px, transparent 1px 22px)",
          }}
        />

        {/* Waveform terrain */}
        <svg className="absolute bottom-0 left-0 w-full" height="58" viewBox="0 0 280 58" preserveAspectRatio="none">
          <path
            d="M0,42 L18,36 L36,26 L54,40 L72,18 L90,34 L108,12 L126,38 L144,24 L162,42 L180,16 L198,38 L216,26 L234,44 L252,16 L270,36 L280,30 L280,58 L0,58 Z"
            fill="rgba(0,245,212,0.13)"
          />
          <polyline
            points="0,42 18,36 36,26 54,40 72,18 90,34 108,12 126,38 144,24 162,42 180,16 198,38 216,26 234,44 252,16 270,36 280,30"
            fill="none"
            stroke="#00f5d4"
            strokeWidth="1.8"
            style={{ filter: "drop-shadow(0 0 3px #00f5d4)" }}
          />
        </svg>

        {/* Golden orb */}
        <div
          className="absolute rounded-full"
          style={{
            left: "47%", top: "28%", width: 8, height: 8,
            background: "radial-gradient(circle at 35% 35%, #fff7e0, #f7b731 70%)",
            boxShadow: "0 0 8px rgba(247,183,49,0.8)",
            animation: "wr-orb-pulse 1.4s ease-in-out infinite",
          }}
        />

        {/* Red crystal hazard */}
        <div
          className="absolute"
          style={{
            left: "80%", bottom: 26, width: 10, height: 16,
            background: "linear-gradient(180deg, #ff9aae, #ff4444 55%, #b3002d)",
            clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
            boxShadow: "0 0 6px rgba(255,68,68,0.7)",
          }}
        />

        {/* Surfer */}
        <div className="absolute" style={{ left: "36%", bottom: 30, animation: "wr-bob 1.5s ease-in-out infinite" }}>
          <svg width="30" height="24" viewBox="0 0 34 26" fill="none">
            <ellipse cx="17" cy="20" rx="16" ry="3" fill="#00f5d4" style={{ filter: "drop-shadow(0 0 4px #00f5d4)" }} />
            <polygon points="13,17 21,17 18.5,6 15.5,6" fill="#ff006e" style={{ filter: "drop-shadow(0 0 4px #ff006e)" }} />
            <circle cx="17" cy="4.5" r="3" fill="#ff006e" />
          </svg>
        </div>
      </div>

      {/* Equalizer */}
      <div className="flex items-end justify-center gap-[3px] h-4 mt-2.5">
        {eqBars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm"
            style={{
              maxWidth: 5,
              height: `${h * 100}%`,
              background: "linear-gradient(180deg, #ff006e, #00f5d4)",
              transformOrigin: "bottom",
              animation: `wr-eq ${0.7 + (i % 5) * 0.12}s ease-in-out ${i * 0.05}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* ─── Game Preview Router ───────────────────────────────────────────────── */

export default function GamePreview({ slug }: { slug: string }) {
  switch (slug) {
    case "cluster": return <ClusterPreview />;
    case "hexle": return <HexlePreview />;
    case "daily-trivia": return <TriviaPreview />;
    case "crossword": return <CrosswordPreview />;
    case "country-mastery": return <GeoGuessPreview />;
    case "mathler": return <MathlerPreview />;
    case "word-ladder": return <WordLadderPreview />;
    case "heardle": return <HeardlePreview />;
    case "framed": return <FramedPreview />;
    case "slime-volleyball": return <SlimePreview />;
    case "koala-clicker": return <KoalaPreview />;
    case "snake-arena": return <SnakePreview />;
    case "2048": return <Game2048Preview />;
    case "anagram": return <AnagramPreview />;
    case "emoji-word": return <EmojiDecoderPreview />;
    case "top-5": return <Top5Preview />;
    case "quotable": return <QuotablePreview />;
    case "timeline": return <TimelinePreview />;
    case "chain-reaction": return <ChainReactionPreview />;
    case "wordsmith": return <WordsmithPreview />;
    case "meteor-mayhem": return <MeteorPreview />;
    case "ginormo-sword": return <SwordPreview />;
    case "sky-hopper": return <SkyHopperPreview />;
    case "wordslay-classic": return <LexiconPreview />;
    case "wordslay": return <DungeonPreview />;
    case "wave-rider": return <WaveRiderPreview />;
    case "rift": return <RiftPreview />;
    case "word-bloom": return <WordBloomPreview />;
    case "orb-merge": return <OrbMergePreview />;
    case "brick-blitz": return <BrickBlitzPreview />;
    case "cascade": return <CascadePreview />;
    case "outrank": return <OutrankPreview />;
    case "globle": return <GloblePreview />;
    case "vocab-vault": return <VocabVaultPreview />;
    case "sat-act-vocab": return <SATACTVocabPreview />;
    case "root-words": return <RootWordsPreview />;
    case "periodic-puzzle": return <PeriodicPuzzlePreview />;
    default: return null;
  }
}
