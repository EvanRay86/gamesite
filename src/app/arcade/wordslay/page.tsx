import Link from "next/link";
import { buildGameMetadata } from "@/lib/seo";
import GameJsonLd from "@/components/seo/GameJsonLd";
import MoreArcadeGames from "@/components/MoreArcadeGames";
import LexiconQuestEmbed from "@/components/LexiconQuestEmbed";

export const metadata = buildGameMetadata({
  title: "Wordslay Classic — Free Word Roguelike Game",
  description:
    "Play Wordslay free — spell words to slay monsters in this roguelike dungeon crawler. A free word RPG you can play in your browser.",
  path: "arcade/wordslay",
  color: "purple",
});

export default function WordslayPage() {
  return (
    <>
      <GameJsonLd
        name="Wordslay"
        description="Spell words to slay monsters in this roguelike dungeon crawler. How deep can you go?"
        path="arcade/wordslay"
        category="arcade"
      />
      <h1 className="sr-only">Wordslay Classic</h1>
      <div className="bg-[#0a0a1a] py-4">
        <div className="mx-auto mb-3 flex max-w-[800px] items-center justify-between gap-2 px-3 text-base text-white">
          <span>Wordslay Classic</span>
          <Link
            className="font-bold text-amber-200 underline"
            href="/daily/wordslay"
          >
            Play Daily Dungeon
          </Link>
        </div>
        <LexiconQuestEmbed />
      </div>
      <MoreArcadeGames currentSlug="wordslay-classic" />
    </>
  );
}
