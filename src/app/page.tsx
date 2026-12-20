import { Catalog, Collection, Feature } from "@/components/catalog/Catalog";
import {
  getArcadeGames, getCommunityGames, getDailyGames, getFeaturedGame, getLearnGames,
  type Game, type GameCategory,
} from "@/lib/game-registry";

export default function HomePage() {
  const featured = getFeaturedGame();
  const shelves: [GameCategory, Game[]][] = [
    ["daily", getDailyGames()],
    ["arcade", getArcadeGames()],
    ["learn", getLearnGames()],
    ["community", getCommunityGames()],
  ];

  return (
    <Catalog>
      {featured ? <Feature game={featured} /> : <h1 className="sr-only">Gamesite</h1>}
      {shelves.map(([category, games]) => {
        const available = games.filter(game => !game.comingSoon);
        const picks = available.filter(game => game.slug !== featured?.slug);
        return (
          <Collection key={category} category={category}
            games={category === "community" ? picks : picks.slice(0, 4)}
            viewAll={available.length} />
        );
      })}
    </Catalog>
  );
}
