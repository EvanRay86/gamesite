"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { collectionNames, gameCover, gameHref, games } from "@/lib/game-registry";
import { Icon } from "@/components/catalog/Icon";
import { useFavorites } from "@/components/catalog/Favorites";
import styles from "./portal.module.css";

const catalog = games.filter(game => !game.hidden && !game.comingSoon);
const normalize = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");
type Mode = "search" | "favorites";

export default function GameFinder({ shortcuts, pathname }: { shortcuts: boolean; pathname: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode | null>(null);
  const [query, setQuery] = useState("");
  const { ids, toggle } = useFavorites();
  const favorites = catalog.filter(game => ids.includes(game.slug));
  const search = normalize(query);
  const matches = mode === "favorites" ? favorites : catalog.filter(game =>
    normalize([game.name, game.slug, game.caption, game.description, collectionNames[game.category]].join(" ")).includes(search)
  ).sort((a, b) => Number(normalize(b.name).startsWith(search)) - Number(normalize(a.name).startsWith(search)));

  useEffect(() => {
    if (!shortcuts) return;
    function shortcut(event: KeyboardEvent) {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey || event.defaultPrevented ||
          (event.target instanceof HTMLElement && event.target.closest("input, textarea, select, [contenteditable], dialog"))) return;
      event.preventDefault();
      setMode("search");
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [shortcuts]);

  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  useEffect(() => {
    if (mode) {
      dialog.current?.showModal();
      input.current?.focus();
    }
  }, [mode]);

  function close() {
    dialog.current?.close();
  }

  return (
    <>
      <button type="button" className={styles.search} aria-label="Search games" aria-haspopup="dialog"
        onClick={() => setMode("search")}>
        <Icon name="search" size={20} /><span>Search games</span>{shortcuts && <kbd>/</kbd>}
      </button>
      <button type="button" className={styles.tool} aria-label="Favorites" title="Favorites"
        aria-haspopup="dialog" onClick={() => setMode("favorites")}>
        <Icon name="heart" size={23} />
        {favorites.length > 0 && <span className={styles.count}>{favorites.length}</span>}
      </button>
      <dialog ref={dialog} className={styles.finder} aria-labelledby="finder-title"
        onClick={event => { if (event.target === dialog.current) close(); }}
        onKeyDown={event => event.stopPropagation()}
        onKeyUp={event => event.stopPropagation()}
        onClose={() => { setMode(null); setQuery(""); }}>
        {mode && <div className={styles.dialogBody}>
          <div className={styles.dialogTitle}>
            <h2 id="finder-title">{mode === "search" ? "Search games" : "Favorites"}</h2>
            <button type="button" className={styles.tool} aria-label="Close" onClick={close}><Icon name="close" /></button>
          </div>
          {mode === "search" ? (
            <label className={styles.field}>
              <Icon name="search" size={21} />
              <input ref={input} placeholder="Try a game or topic" aria-label="Search by game or topic" type="search"
                value={query} onChange={event => { setQuery(event.target.value); results.current?.scrollTo(0, 0); }}
                onKeyDown={event => {
                  if (event.nativeEvent.isComposing) return;
                  const first = results.current?.querySelector("a");
                  if (event.key === "Enter") { event.preventDefault(); first?.click(); }
                  if (event.key === "ArrowDown") { event.preventDefault(); first?.focus(); }
                }} />
            </label>
          ) : <p className={styles.hint}>Your picks on this browser</p>}
          <div className={styles.results} ref={results} onKeyDown={event => {
            if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
            const links = Array.from(event.currentTarget.querySelectorAll("a"));
            const index = links.findIndex(link => link === event.target);
            if (index < 0) return;
            event.preventDefault();
            if (index === 0 && event.key === "ArrowUp") input.current?.focus();
            else links[index + (event.key === "ArrowDown" ? 1 : -1)]?.focus();
          }}>
            {matches.map(game => (
              <div key={game.slug} className={styles.row}>
                <Link href={gameHref(game)} prefetch={false} onClick={close}>
                  <img src={gameCover(game)} width="76" height="43" alt="" loading="lazy" />
                  <div><strong>{game.name}</strong><span>{collectionNames[game.category]}</span></div>
                </Link>
                {mode === "favorites" && <button type="button" className={styles.tool}
                  aria-label={`Remove ${game.name} from favorites`} onClick={() => toggle(game.slug)}>
                  <Icon name="heart" size={20} filled />
                </button>}
              </div>
            ))}
            {matches.length === 0 && (
              <div className={styles.empty} role="status">
                <Icon name={mode === "favorites" ? "heart" : "search"} size={32} />
                {mode === "favorites" ? <>
                  <strong>Keep your favorite games here</strong>
                  <p>Tap the heart on a game to save it.</p>
                  <button type="button" onClick={() => setMode("search")}>Browse games</button>
                </> : <>
                  <strong>No games found</strong>
                  <p>Try a different name or topic.</p>
                </>}
              </div>
            )}
          </div>
        </div>}
      </dialog>
    </>
  );
}
