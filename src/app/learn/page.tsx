import type { Metadata } from "next";
import { Catalog, Collection } from "@/components/catalog/Catalog";
import { getLearnGames } from "@/lib/game-registry";

export const metadata: Metadata = {
  title: "Free Learning Games — Math Puzzles, Geography & History Trivia",
  description: "Practice math, learn geography, and explore history through interactive games and daily quizzes.",
  alternates: { canonical: "https://gamesite.app/learn" },
};

export default function LearnPage() {
  const games = getLearnGames().sort((a, b) => Number(!!a.comingSoon) - Number(!!b.comingSoon));
  return (
    <Catalog>
      <Collection category="learn" games={games} mode="page" />
    </Catalog>
  );
}
