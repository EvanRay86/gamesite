import type { Metadata } from "next";
import { Catalog, Collection } from "@/components/catalog/Catalog";
import { getArcadeGames } from "@/lib/game-registry";

export const metadata: Metadata = {
  title: "Free Arcade Games Online — 2048, Snake, Volleyball & More",
  description: "Play classic arcade games free in your browser. 2048, Snake Arena, Slime Volleyball, Sky Hopper, and more.",
  alternates: { canonical: "https://gamesite.app/arcade" },
};

export default function ArcadePage() {
  const games = getArcadeGames().sort((a, b) => Number(!!a.comingSoon) - Number(!!b.comingSoon));
  return (
    <Catalog>
      <Collection category="arcade" games={games} mode="page" />
    </Catalog>
  );
}
