"use client";

import { useEffect, useRef, useState } from "react";
import type { AnagramPuzzle } from "@/types/anagram";
import { useGameStats } from "@/hooks/useGameStats";
import { useRoundClock } from "@/hooks/useRoundClock";
import { rackFor, reshuffle } from "@/lib/anagram-rack";
import { shareOrCopy } from "@/lib/share";
import GameIntro from "./catalog/GameIntro";
import StatsModal from "./StatsModal";
import StatsButton from "./StatsButton";
import XShareButton from "./XShareButton";
import styles from "./puzzles.module.css";

const seconds = 30;
type Round = { solved: boolean; time: number; reason: "skip" | "time" | "correct" };

export default function AnagramGame({ puzzle }: { puzzle: AnagramPuzzle }) {
  const [stage, setStage] = useState<"intro" | "playing" | "results">("intro");
  const [index, setIndex] = useState(0);
  const [rounds, setRounds] = useState<Round[]>([]);
  const [picks, pick] = useState<number[]>([]);
  const [order, sort] = useState<number[]>([]);
  const [message, say] = useState("");
  const [statsOpen, setStatsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const locked = useRef(false);
  const { stats, recordGame } = useGameStats("anagram", puzzle.puzzle_date);
  const { words } = puzzle;
  const current = words[index];
  const answer = current.word.toUpperCase();
  const rack = rackFor(answer, current.scrambled);
  const slots = order.length === rack.length ? order : rack.map((_, i) => i);
  const guess = picks.map(i => rack[i]).join("");
  const solved = rounds.filter(r => r.solved).length;
  const result = rounds[index];
  const clock = useRoundClock(index, stage === "playing" && !result, seconds);

  function finish(reason: Round["reason"]) {
    if (locked.current || result) return;
    locked.current = true;
    const remaining = clock.remaining();
    const outcome = remaining <= 0 ? "time" : reason;
    const rows = [...rounds, { solved: outcome === "correct", time: seconds - remaining, reason: outcome }];
    setRounds(rows);
    if (rows.length === words.length) recordGame(rows.every(r => r.solved), rows.filter(r => r.solved).length);
  }
  useEffect(() => {
    if (!clock.left && !result && stage === "playing") finish("time");
  }, [clock.left, result, stage]);

  function next() {
    if (index === words.length - 1) {
      setStage("results");
      return;
    }
    pick([]); sort([]); say(""); clock.reset(); locked.current = false;
    setIndex(index + 1);
  }
  function add(i: number) {
    if (result || locked.current) return;
    if (i < 0 || picks.includes(i)) { say("That letter isn’t available."); return; }
    say("");
    pick([...picks, i]);
  }
  function remove(pos: number) {
    say("");
    pick(picks.filter((_, i) => i !== pos));
  }
  function submit() {
    if (guess.length !== rack.length) { say("Use every tile once."); return; }
    if (guess === answer) finish("correct");
    else say("Try another order. Tap a letter to remove it.");
  }
  useEffect(() => {
    if (stage !== "playing" || statsOpen) return;
    const key = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.isComposing || e.defaultPrevented) return;
      if (e.key === "Enter") {
        if (e.target instanceof HTMLButtonElement && e.target.matches(":focus-visible")) return;
        e.preventDefault();
        if (!e.repeat) { if (result) next(); else submit(); }
      } else if (!result && e.key === "Backspace") {
        e.preventDefault(); remove(picks.length - 1);
      } else if (!result && e.key === "Escape") {
        pick([]); say("");
      } else if (!result && /^[a-z]$/i.test(e.key)) {
        add(rack.findIndex((letter, i) => letter === e.key.toUpperCase() && !picks.includes(i)));
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  const share = () => `Anagram Scramble · ${puzzle.puzzle_date}\n${rounds.map(r => r.solved ? "🟩" : "⬜").join("")}\n${solved}/${words.length} solved\nhttps://gamesite.app/daily/anagram`;
  if (stage === "intro") return (
    <GameIntro slug="anagram" startLabel="Start" date={puzzle.puzzle_date}
      instructions={<>Unscramble {words.length} words. Tap the tiles or type your answer. You have <strong>30 seconds</strong> per word and unlimited guesses.</>}
      onStart={() => setStage("playing")} />
  );

  return <div className={styles.game}>
    <div className={styles.top}>
      <h1>Anagram Scramble</h1>
      {stage === "results" && <StatsButton onClick={() => setStatsOpen(true)} />}
    </div>
    <div className={styles.meta}>
      <span>{stage === "results" ? "Final score" : `Word ${index + 1} of ${words.length}`}</span>
      <span>{solved} solved</span>
    </div>
    <div className={styles.steps} aria-hidden="true">{words.map((_, i) =>
      <span key={i} data-state={rounds[i] ? rounds[i].solved ? "yes" : "no" : i === index ? "now" : ""} />
    )}</div>
    {stage === "results" ? <div className={styles.end}>
      <h2>{solved === words.length ? "Perfect round!" : `${solved} of ${words.length} solved`}</h2>
      <div className={styles.history}>{words.map((w, i) => (
        <p key={i}><strong>{w.word}</strong> {w.hint}
          <span>{rounds[i].solved ? rounds[i].time.toFixed(1) + "s" : rounds[i].reason === "time" ? "Time up" : "Skipped"}</span>
        </p>
      ))}</div>
      <div className={styles.buttons}>
        <button className={styles.primary} onClick={async () => setCopied(await shareOrCopy(share()))}>{copied ? "Copied!" : "Copy result"}</button>
        <XShareButton getText={share}/>
      </div>
      <button className={styles.subtle} onClick={() => {
        setIndex(0); pick([]); sort([]); say(""); setRounds([]); setCopied(false);
        locked.current = false; clock.reset(); setStage("intro");
      }}>Play again</button>
      <StatsModal metric="score" open={statsOpen} onClose={() => setStatsOpen(false)} stats={stats} gameName="Anagram Scramble" color="teal" />
    </div> : <section className={styles.pad}>
      <div className={styles.clock} data-short={clock.left <= 5}>
        <div><span style={{width: (result ? 0 : clock.left * 100 / seconds) + "%"}} /></div>
        <strong>{result ? result.time.toFixed(1) : Math.ceil(clock.left)}s</strong>
      </div>
      <p className={styles.clue}>{current.hint}</p>
      <div className={styles.rack} aria-label="Your answer" data-result={result ? result.solved ? "yes" : "no" : ""}>
        {rack.map((_, i) => <button key={i} aria-label={result ? answer[i] : picks[i] !== undefined ? "Remove " + rack[picks[i]] : "Empty slot"}
          disabled={!!result || picks[i] === undefined} onClick={() => remove(i)}>{result ? answer[i] : rack[picks[i]]}</button>)}
      </div>
      <div role="status" className={styles.feedback} data-error={message !== "" && !result}>
        {result ? result.solved ? `Correct in ${result.time.toFixed(1)}s!` : result.reason === "time" ? "Time’s up!" : "Skipped" :
          message || (picks.length ? "Tap a letter above to put it back." : "Tap the tiles or type a word.")}
      </div>
      {result ? <div className={styles.buttons}>
        <button onClick={next} className={styles.primary}>{index === words.length - 1 ? "See results" : "Next word"}</button>
      </div> : <>
        <div className={styles.rack} data-tiles="true">
          {slots.map(i => <button key={i} onClick={() => add(i)} disabled={picks.includes(i)}>{rack[i]}</button>)}
        </div>
        <div className={styles.buttons}>
          <button onClick={() => sort(reshuffle(slots, rack, answer))}>Shuffle</button>
          <button onClick={() => { pick([]); say(""); }} disabled={!picks.length}>Clear</button>
          <button onClick={submit} className={styles.primary} disabled={picks.length !== rack.length}>Submit</button>
        </div>
        <button className={styles.subtle} onClick={() => finish("skip")}>Skip word</button>
      </>}
    </section>}
  </div>;
}
