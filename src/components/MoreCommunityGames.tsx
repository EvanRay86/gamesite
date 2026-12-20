import { Collection } from "@/components/catalog/Catalog";
import { getCommunityGames, getArcadeGames } from "@/lib/game-registry";

export default function MoreCommunityGames({ currentSlug }: { currentSlug: string }) {
  const games = [...getCommunityGames(), ...getArcadeGames()].filter(game => !game.comingSoon);
  return (
    <Collection mode="related" category="arcade" title="More games"
      games={games.filter(game => game.slug !== currentSlug).slice(0, 4)} viewAll={getArcadeGames().filter(game => !game.comingSoon).length} />
  );
}
