import type { Metadata } from "next";
import { Catalog, Collection } from "@/components/catalog/Catalog";
import { getDailyGames } from "@/lib/game-registry";

export const metadata: Metadata = {
  title: "Daily Puzzle Games — Free Word Games, Trivia & Crossword",
  description: "Play free daily word puzzles, crosswords, trivia, anagrams, and more. A new set of challenges every day.",
  alternates: { canonical: "https://gamesite.app/daily" },
};

export default function DailyPage() {
  const games = getDailyGames().sort((a, b) => Number(!!a.comingSoon) - Number(!!b.comingSoon));
  return (
    <Catalog>
      <Collection category="daily" games={games} mode="page" />
    </Catalog>
  );
}
