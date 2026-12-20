"use client";

import { useEffect, useRef, useState } from "react";
import type { TriviaPuzzle } from "@/types/trivia";
import { useGameStats } from "@/hooks/useGameStats";
import { useRoundClock } from "@/hooks/useRoundClock";
import { shareOrCopy } from "@/lib/share";
import GameIntro from "./catalog/GameIntro";
import StatsModal from "./StatsModal";
import StatsButton from "./StatsButton";
import XShareButton from "./XShareButton";
import styles from "./puzzles.module.css";

const seconds = 8;
type Answer = { picked: number | null; time: number };

export default function TriviaGame({ puzzle }: { puzzle: TriviaPuzzle }) {
  const { questions } = puzzle;
  const [stage, setStage] = useState<"intro" | "quiz" | "results">("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [statsOpen, setStatsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [missedOnly, filter] = useState(false);
  const locked = useRef(false);
  const { stats, recordGame } = useGameStats("daily-trivia", puzzle.puzzle_date);
  const question = questions[index];
  const result = answers[index];
  const clock = useRoundClock(index, stage === "quiz" && !result, seconds);
  const correct = answers.map((a, i) => a.picked === questions[i].correctIndex);
  const score = correct.filter(Boolean).length;
  const total = questions.length;
  let best = 0, streak = 0;
  for (const right of correct) {
    streak = right ? streak + 1 : 0;
    best = Math.max(best, streak);
  }

  function answer(picked: number | null) {
    if (result || locked.current) return;
    locked.current = true;
    const remaining = clock.remaining();
    const response = remaining > 0 ? picked : null;
    setAnswers([...answers, { picked: response, time: seconds - remaining }]);
    if (index === total - 1) {
      const points = score + Number(response === question.correctIndex);
      recordGame(points >= Math.ceil(total / 2), points);
    }
  }
  function next() {
    if (!result) return;
    if (index === total - 1) { setStage("results"); return; }
    clock.reset();
    locked.current = false;
    setIndex(index + 1);
  }
  useEffect(() => {
    if (stage === "quiz" && !result && !clock.left) answer(null);
  }, [stage, result, clock.left]);

  useEffect(() => {
    if (stage !== "quiz") return;
    function onKey(e: KeyboardEvent) {
      if (e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.defaultPrevented) return;
      if (result && e.key === "Enter") {
        if (e.target instanceof HTMLButtonElement && e.target.matches(":focus-visible")) return;
        e.preventDefault(); next();
      } else if (!result && /^[1-4a-d]$/i.test(e.key)) {
        const choice = /[1-4]/.test(e.key) ? Number(e.key) - 1 : e.key.toUpperCase().charCodeAt(0) - 65;
        if (choice < question.options.length) { e.preventDefault(); answer(choice); }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function share() {
    const marks = answers.map((a, i) => a.picked === null ? "⏰" : correct[i] ? "🟩" : "🟥").join("");
    return `8 Second Trivia · ${puzzle.puzzle_date}\n${marks}\n${score}/${total} correct · Best streak ${best}\nhttps://gamesite.app/daily/daily-trivia`;
  }

  if (stage === "intro") return <GameIntro slug="daily-trivia" date={puzzle.puzzle_date} startLabel="Start"
    instructions={<>Answer {total} questions in <strong>8 seconds each</strong>. Get {Math.ceil(total / 2)} right to win. Take a breather between questions.</>}
    onStart={() => setStage("quiz")} />;

  return <div className={styles.game}>
    <div className={styles.top}>
      <h1>8 Second Trivia</h1>
      {stage === "results" ? <StatsButton onClick={() => setStatsOpen(true)} /> :
        <strong className="text-[#5e40a7]">{score} right</strong>}
    </div>
    <div className={styles.meta}>
      <span>{stage === "results" ? "Daily results" : `Question ${index + 1} of ${total}`}</span>
      <span>{stage === "results" ? `Best streak · ${best}` : streak > 1 ? `${streak} in a row!` : "8s per question"}</span>
    </div>
    <div className={styles.steps} aria-hidden="true">{questions.map((_, i) =>
      <span key={i} data-state={answers[i] ? correct[i] ? "yes" : "no" : i === index ? "now" : ""} />
    )}</div>
    {stage === "quiz" ? <section className={styles.pad} key={index}>
      <div className={styles.clock} data-short={!result && clock.left <= 3}>
        <div><span style={{ width: (result ? 100 - result.time * 100 / seconds : clock.left * 100 / seconds) + "%" }}/></div>
        <strong>{result ? result.time.toFixed(1) : Math.ceil(clock.left)}s</strong>
      </div>
      <p className="mt-3 font-semibold text-[#6541b4]">{question.category}</p>
      <h2 className="mt-2 mb-5 text-xl sm:text-2xl font-bold leading-tight">{question.question}</h2>
      <div className={styles.answers} role="group" aria-label="Choose one answer">
        {question.options.map((option, i) => <button key={i} disabled={!!result} onClick={() => answer(i)}
          data-state={!result ? "" : i === question.correctIndex ? "yes" : i === result.picked ? "no" : "other"}>
          <b>{String.fromCharCode(65 + i)}</b>
          <span>{option}</span>
          {result && i === question.correctIndex && <strong aria-label="Correct answer">✓</strong>}
          {result && i === result.picked && i !== question.correctIndex && <strong aria-label="Your answer">✕</strong>}
        </button>)}
      </div>
      <div role="status" className={styles.feedback} data-error={!!result && !correct[index]}>
        {!result ? "Tap or press A–D or 1–4" : correct[index] ? streak > 1 ? `Correct! ${streak} in a row.` : "Correct!" :
          (result.picked === null ? "Time’s up. " : "Missed it. ") + "The answer is " + question.options[question.correctIndex] + "."}
      </div>
      {result && <div className={styles.buttons}><button className={styles.primary} onClick={next}>
        {index === total - 1 ? "See results" : "Next question"}
      </button></div>}
    </section> : <section className={styles.end}>
      <h2>{score}/{total} correct · {score === total ? "Perfect!" : score >= Math.ceil(total / 2) ? "You won!" : "Try again tomorrow"}</h2>
      <div className={styles.buttons}>
        <button className={styles.primary} onClick={async () => setCopied(await shareOrCopy(share()))}>{copied ? "Copied!" : "Copy result"}</button>
        <XShareButton getText={share}/>
      </div>
      {score < total && <button className={styles.subtle} onClick={() => filter(!missedOnly)}>
        {missedOnly ? "Review all questions" : `Review missed questions (${total - score})`}
      </button>}
      {questions.map((q, i) => missedOnly && correct[i] ? null : <div key={i} className={styles.review}>
        <p><b>{i + 1}. {q.question}</b></p>
        {!correct[i] && <p className="text-[#ad3049]">{answers[i].picked === null ? "Time ran out" : "You chose " + q.options[answers[i].picked!]}</p>}
        <p className="text-[#087255] font-semibold">✓ {q.options[q.correctIndex]} {correct[i] && `· ${answers[i].time.toFixed(1)}s`}</p>
      </div>)}
      <StatsModal metric="score" open={statsOpen} onClose={() => setStatsOpen(false)} stats={stats} gameName="8 Second Trivia" color="sky" maxGuesses={total} />
    </section>}
  </div>;
}
