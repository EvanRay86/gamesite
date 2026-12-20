import Link from "next/link";
import type { ReactNode } from "react";
import { collectionNames, gameCover, gameHref, type Game, type GameCategory } from "@/lib/game-registry";
import { FavoriteButton } from "./Favorites";
import { Icon } from "./Icon";
import styles from "./catalog.module.css";

export function Feature({ game }: { game: Game }) {
  const isDungeon = game.slug === "wordslay";
  return (
    <section className={styles.hero} aria-label="Featured game">
      <img className={styles.scene} src={isDungeon ? "/covers/dungeon.webp" : "/covers/controller.webp"}
        alt="" fetchPriority="high" width="2172" height="724" />
      <div className={styles.heroCopy}>
        <div className={styles.eyebrow}><Icon name="star" size={17} /> Featured game</div>
        <h1>{game.name}</h1>
        <p>{isDungeon ? "Spell words, battle monsters, and conquer a new dungeon every day." : game.description}</p>
        <div className={styles.actions}>
          <Link href={gameHref(game)} aria-label={`Play ${game.name}`} className={styles.play}>
            <Icon name="play" size={18} /> Play now
          </Link>
          <FavoriteButton slug={game.slug} name={game.name} featured />
        </div>
      </div>
    </section>
  );
}

function Card({ game, heading: Heading }: { game: Game; heading: "h2" | "h3" }) {
  const content = (
    <>
      <div className={styles.cover}>
        <img src={gameCover(game)} alt=""
          width="550" height="306" loading="lazy" decoding="async" />
        {game.comingSoon && <span className={styles.soon}>Coming soon</span>}
      </div>
      <div className={styles.cardCopy}>
        <Heading>{game.name}</Heading>
        <p>{game.caption ?? game.description}</p>
        {!!game.creditCost && !game.comingSoon && <strong>{game.creditCost} credits</strong>}
      </div>
    </>
  );
  if (game.comingSoon) return <div className={styles.card}>{content}</div>;
  return (
    <div className={styles.card}>
      <Link href={gameHref(game)} prefetch={false}>{content}</Link>
      <FavoriteButton slug={game.slug} name={game.name} />
    </div>
  );
}

export function Catalog({ children }: { children: ReactNode }) {
  return <div className={styles.catalog}>{children}</div>;
}

const labels = { daily: "daily puzzles", arcade: "arcade games", learn: "learning games" };

const intro = {
  daily: "New puzzles every day. Pick a challenge and compare results with friends.",
  arcade: "Jump into a quick match or chase your next high score.",
  learn: "Practice math, explore the world, and pick up a few new words.",
  community: "Play together and challenge friends.",
};

export function Collection({ category, games, viewAll, title, mode = "home" }: {
  category: GameCategory;
  games: Game[];
  viewAll?: number;
  title?: string;
  mode?: "home" | "page" | "related";
}) {
  if (games.length === 0) return null;
  const full = mode === "page";
  const Heading = full ? "h1" : "h2";
  const name = title ?? collectionNames[category];
  return (
    <section className={mode === "related" ? styles.related : styles.collection} id={category}>
      <div className={styles.sectionHead}>
        <Heading><span data-kind={category}><Icon name={category} size={29} /></span>{name}</Heading>
        {viewAll && category !== "community" ? (
          <Link href={`/${category}`} className={styles.view} aria-label={`View all ${viewAll} ${labels[category]}`}>
            View all {viewAll}
          </Link>
        ) : null}
      </div>
      {full && <p className={styles.intro}>{intro[category]}</p>}
      <div className={styles.grid}>
        {games.map(game => <Card key={game.slug} game={game} heading={full ? "h2" : "h3"} />)}
      </div>
    </section>
  );
}
