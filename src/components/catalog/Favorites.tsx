"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Icon } from "./Icon";
import styles from "./catalog.module.css";

const key = "gamesite:favorites:v1";
const Favorites = createContext<{ ids: string[]; toggle: (slug: string) => void } | null>(null);

function readFavorites(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (Array.isArray(value)) return [...new Set(value.filter(id => typeof id === "string"))];
  } catch {
    // Private browsing and disabled storage still support in-memory favorites.
  }
  return [];
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => {
    setIds(readFavorites());
    function sync(event: StorageEvent) {
      if (event.key === key || event.key === null) setIds(readFavorites());
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function toggle(slug: string) {
    const next = ids.includes(slug) ? ids.filter(id => id !== slug) : [slug, ...ids];
    setIds(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Keep the choice for this visit.
    }
  }

  return <Favorites.Provider value={{ ids, toggle }}>{children}</Favorites.Provider>;
}

export function useFavorites() {
  const value = useContext(Favorites);
  if (!value) throw new Error("Missing FavoritesProvider");
  return value;
}

export function FavoriteButton({ slug, name, featured = false }: {
  slug: string;
  name: string;
  featured?: boolean;
}) {
  const { ids, toggle } = useFavorites();
  const saved = ids.includes(slug);
  const action = saved ? `Remove ${name} from favorites` : `Add ${name} to favorites`;

  return (
    <button type="button" onClick={() => toggle(slug)} aria-label={action} title={action}
      aria-pressed={saved} className={featured ? styles.heroHeart : styles.heart}>
      <Icon name="heart" size={featured ? 22 : 20} filled={saved} />
    </button>
  );
}
