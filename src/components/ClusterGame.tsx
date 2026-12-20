"use client";

import { useEffect, useState } from "react";
import type { Puzzle } from "@/types/puzzle";
import { clusterRound, sameTrio } from "@/lib/cluster-round";
import { shareOrCopy } from "@/lib/share";
import { useGameStats } from "@/hooks/useGameStats";
import GameIntro from "./catalog/GameIntro";
import StatsButton from "./StatsButton";
import StatsModal from "./StatsModal";
import XShareButton from "./XShareButton";
import styles from "./puzzles.module.css";

const squares = ["🟨", "🟩", "🟦", "🟪", "🟥"];
function shuffle(items: string[]) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function ClusterGame({ puzzle, puzzleNumber }: { puzzle: Puzzle; puzzleNumber?: number }) {
  const key = "gamesite:cluster:" + puzzle.puzzle_date;
  const [started, start] = useState(false);
  const [attempts, setAttempts] = useState<string[][]>([]);
  const [order, setOrder] = useState<string[]>([]);
  const [selected, select] = useState<string[]>([]);
  const [focus, setFocus] = useState(0);
  const [statsOpen, setStatsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { stats, recordGame } = useGameStats("cluster", puzzle.puzzle_date);
  const { solved, mistakes, won, history, finished } = clusterRound(puzzle.groups, attempts);
  const remaining = order.filter(w => !solved.some(g => g.words.includes(w)));
  const repeat = history.find(h => sameTrio(h.words, selected));
  const last = history.at(-1);

  useEffect(() => {
    const words = puzzle.groups.flatMap(g => g.words);
    let list = shuffle(words);
    let saved: string[][] = [];
    try {
      const data = JSON.parse(localStorage.getItem(key) ?? "null");
      if (data?.id === puzzle.id && Array.isArray(data.order) && data.order.length === words.length &&
          words.every(w => data.order.includes(w)) && Array.isArray(data.attempts)) {
        list = data.order;
        saved = data.attempts;
      }
    } catch { /* A fresh puzzle can be played without storage. */ }
    setOrder(list);
    setAttempts(saved);
    select([]);
    setFocus(0);
  }, [key, puzzle]);

  function save(words: string[], rows: string[][]) {
    try { localStorage.setItem(key, JSON.stringify({ id: puzzle.id, order: words, attempts: rows })); }
    catch { /* This round stays in memory. */ }
  }

  function toggle(word: string) {
    if (!word || finished) return;
    select(prev => prev.includes(word) ? prev.filter(w => w !== word) : prev.length < 3 ? [...prev, word] : prev);
  }
  function submit() {
    if (finished || selected.length !== 3 || repeat) return;
    const rows = [...attempts, selected];
    const result = clusterRound(puzzle.groups, rows);
    setAttempts(rows);
    save(order, rows);
    if (result.history.at(-1)?.correct) {
      select([]);
      setFocus(0);
    }
    if (result.finished) recordGame(result.won, result.mistakes + 1);
  }
  function getShareText() {
    const grid = history.map(h => h.words.map(w => squares[puzzle.groups.findIndex(g => g.words.includes(w))]).join("")).join("\n");
    return `Cluster ${puzzle.puzzle_date}${puzzleNumber ? " #" + puzzleNumber : ""} · ${solved.length}/5\n${grid}\nhttps://gamesite.app/daily/cluster`;
  }
  if (!started) return (
    <GameIntro slug="cluster" instructions="Find five sets of three related words. A near miss means two belong together. Four mistakes end the puzzle."
      startLabel={finished ? "View results" : history.length ? "Resume" : "Play"}
      beforePlay={history.length > 0 && <p className="mt-3 font-semibold">{solved.length} of 5 groups found</p>}
      onStart={() => start(true)} />
  );
  return (
    <div className={styles.game}>
      <div className={styles.top}>
        <h1>Cluster</h1>
        <div className={styles.lives} aria-label={`${4 - mistakes} mistakes left`}>
          {Array.from({ length: 4 }, (_, i) => <span key={i} data-left={i < 4 - mistakes}>♥</span>)}
        </div>
        <StatsButton onClick={() => setStatsOpen(true)} />
      </div>
      <div className={styles.meta}>
        <span>{solved.length} of 5 groups found</span>
        <span>{4 - mistakes} {mistakes === 3 ? "mistake" : "mistakes"} left</span>
      </div>
      {[...solved, ...(finished ? puzzle.groups.filter(g => !solved.includes(g)) : [])].map((g, i) => (
        <div className={styles.group} key={g.category} data-missed={i >= solved.length}
          style={{ backgroundColor: g.color + "30", borderLeftColor: g.color }}>
          <strong>{i >= solved.length ? "Missed · " : ""}{g.category}</strong>
          <span>{g.words.join("  ·  ")}</span>
        </div>
      ))}
      {!finished && <>
        <div className={styles.trios} role="group" aria-label="Choose three related words"
          onKeyDown={e => {
            if (e.key === "Escape") { select([]); return; }
            if (e.key === "Enter" && selected.length === 3) { e.preventDefault(); submit(); return; }
            const step = ({ArrowRight: 1, ArrowLeft: -1, ArrowDown: 3, ArrowUp: -3} as Record<string, number>)[e.key];
            if (!step) return;
            e.preventDefault();
            const i = (focus + step + remaining.length) % remaining.length;
            (e.currentTarget.children[i] as HTMLButtonElement)?.focus();
          }}>
          {remaining.map((w, i) => <button key={w} className={styles.word}
            data-long={w.length >= 9} aria-pressed={selected.includes(w)} tabIndex={focus === i ? 0 : -1}
            onFocus={() => setFocus(i)} onClick={() => toggle(w)}>{w}</button>)}
        </div>
        <div role="status" className={styles.feedback} data-error={!!repeat} key={history.length}>
          {repeat ? (repeat === last ? "" : "Already tried. ") + (repeat.oneAway ? "Two belong together. Swap one." : "Three different groups. Try again.") :
            selected.length ? `${selected.length} of 3 selected` : last?.correct ? "Group found! Pick the next three." : "Choose three related words"}
        </div>
        <div className={styles.buttons}>
          <button onClick={() => { const next = shuffle(order); setOrder(next); save(next, attempts); }}>Shuffle</button>
          <button onClick={() => select([])} disabled={!selected.length}>Clear</button>
          <button className={styles.primary} disabled={selected.length !== 3 || !!repeat} onClick={submit}>Submit</button>
        </div>
      </>}
      {finished && <div className={styles.end} role="status">
        <h2>{won ? mistakes ? "All five groups found!" : "Perfect round!" : `${solved.length} of 5 groups found`}</h2>
        <div className={styles.buttons}>
          <button className={styles.primary} onClick={async () => {
            if (await shareOrCopy(getShareText())) { setCopied(true); setTimeout(() => setCopied(false), 2000); }
          }}>{copied ? "Copied!" : "Copy result"}</button>
          <XShareButton getText={getShareText} />
        </div>
      </div>}
      {history.length > 0 && <details className={styles.history}>
        <summary>Guesses ({history.length})</summary>
        {history.map((h, i) => <p key={i}>{h.words.join(" · ")} <strong>{h.correct ? "Solved" : h.oneAway ? "One away" : "No match"}</strong></p>)}
      </details>}
      <StatsModal metric="mistakes" open={statsOpen} onClose={() => setStatsOpen(false)} stats={stats} gameName="Cluster" color="coral" maxGuesses={4} />
    </div>
  );
}
