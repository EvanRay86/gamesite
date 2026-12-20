"use client";

import type { ReactNode } from "react";
import { getGameBySlug, gameCover } from "@/lib/game-registry";
import { FavoriteButton } from "./Favorites";
import { Icon } from "./Icon";
import styles from "./GameIntro.module.css";

interface Props {
  slug: string;
  instructions: ReactNode;
  onStart: () => void;
  startLabel?: string;
  date?: string;
  beforePlay?: ReactNode;
  children?: ReactNode;
}

/** Only the opening screen is shared. The game owns its state and play handler. */
export default function GameIntro({
  slug, instructions, onStart, startLabel = "Play", date, beforePlay, children,
}: Props) {
  const game = getGameBySlug(slug)!;
  return (
    <div className={styles.stage}>
      <div className={styles.panel}>
        <img src={gameCover(game)} alt="" width="550" height="306" className={styles.art} />
        <div className={styles.copy}>
          <h1>{game.name}</h1>
          {date && <time dateTime={date}>{new Date(date).toLocaleDateString("en-US", {
            month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
          })}</time>}
          <div className={styles.rules}>{instructions}</div>
          {beforePlay}
          <div className={styles.actions}>
            <button type="button" onClick={() => {
              onStart();
              // A launch button may be below the fold on shorter displays.
              window.scrollTo({ top: 0, behavior: "instant" });
            }} className={styles.start}>
              <Icon name="play" size={17} /> {startLabel}
            </button>
            <FavoriteButton slug={slug} name={game.name} featured />
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
