import { Collection } from "@/components/catalog/Catalog";
import { getDailyGames } from "@/lib/game-registry";

export default function MoreDailyGames({ currentSlug }: { currentSlug: string }) {
  const games = getDailyGames().filter(game => !game.comingSoon);
  return (
    <Collection mode="related" category="daily" title="More Daily Games"
      games={games.filter(game => game.slug !== currentSlug).slice(0, 4)} viewAll={games.length} />
  );
}
