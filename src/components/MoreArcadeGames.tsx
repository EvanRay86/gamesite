import { Collection } from "@/components/catalog/Catalog";
import { getArcadeGames } from "@/lib/game-registry";

export default function MoreArcadeGames({ currentSlug }: { currentSlug: string }) {
  const games = getArcadeGames().filter(game => !game.comingSoon);
  return (
    <Collection mode="related" category="arcade" title="More Arcade Games"
      games={games.filter(game => game.slug !== currentSlug).slice(0, 4)} viewAll={games.length} />
  );
}
