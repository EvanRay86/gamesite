import Link from "next/link";
import { buildGameMetadata } from "@/lib/seo";
import GameJsonLd from "@/components/seo/GameJsonLd";
import MoreDailyGames from "@/components/MoreDailyGames";
import { gameDocument } from "./document";
import Dungeon from "./Dungeon";

const description =
  "Spell words, link your final letters and collect relics to survive ten rooms. Everyone gets the same free Wordslay dungeon each day.";

export const metadata = buildGameMetadata({
  title: "Wordslay Daily Dungeon — A Daily Word RPG",
  description,
  path: "daily/wordslay",
  color: "purple",
});

export default function WordslayDaily() {
  return (
    <>
      <GameJsonLd
        name="Wordslay Daily Dungeon"
        description={description}
        path="daily/wordslay"
        category="daily"
      />
      <h1 className="sr-only">Wordslay Daily Dungeon</h1>
      <Dungeon markup={gameDocument} />
      <section className="mx-auto max-w-[940px] px-5 pt-6 pb-2">
        <h2 className="font-display text-2xl text-text-primary">
          How to play Wordslay
        </h2>
        <p className="mt-2 text-base text-text-muted">
          Tap, drag across tiles or type a word of three or more letters. Check the striped health bars to preview the hit, then cast.
          Your last letter stays on the rack. Try STAR, then RAIN, then NEST,
          then TIDE. That third link blocks the counterattack. Pick enchantments
          and relics on your way to the boss in room ten.
        </p>
        <p className="mt-3 text-base text-text-muted">
          A new free dungeon opens at midnight UTC. Progress and records stay in
          this browser. Looking for the original game?{" "}
          <Link className="font-bold underline" href="/arcade/wordslay">
            Play Wordslay Classic
          </Link>
        </p>
      </section>
      <MoreDailyGames currentSlug="wordslay" />
    </>
  );
}
