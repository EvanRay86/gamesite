"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { Icon } from "@/components/catalog/Icon";
import { gameHref, getLearnGames } from "@/lib/game-registry";
import Brand from "./Brand";
import GameFinder from "./GameFinder";
import styles from "./portal.module.css";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Daily Puzzles", href: "/daily" },
  { label: "Arcade", href: "/arcade" },
  { label: "Learn", href: "/learn" },
  { label: "Blog", href: "/blog" },
];

const learningPaths = getLearnGames().map(gameHref);

export default function TopNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, profile, loading, signOut } = useAuth();
  const [menu, setMenu] = useState<"mobile" | "user" | null>(null);
  const header = useRef<HTMLElement>(null);
  const accountButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const browsing = navLinks.some(link => link.href === pathname);
  const section = learningPaths.includes(pathname) ? "/learn" : "/" + pathname.split("/")[1];

  useEffect(() => { setMenu(null); }, [pathname]);
  useEffect(() => {
    if (!menu) return;
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setMenu(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      (menu === "mobile" ? menuButton : accountButton).current?.focus();
      setMenu(null);
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [menu]);

  const links = navLinks.map(link => (
    <Link key={link.href} href={link.href} onClick={() => setMenu(null)}
      aria-current={link.href === section ? (link.href === pathname ? "page" : "location") : undefined}>
      {link.label}
    </Link>
  ));
  const account = user ? (
    <>
      <span>{profile?.display_name || user.email}</span>
      <Link href="/account" onClick={() => setMenu(null)}>Account</Link>
      <button type="button" onClick={async () => {
        setMenu(null);
        await signOut();
        router.push("/");
      }}>Sign out</button>
    </>
  ) : <Link href="/login" onClick={() => setMenu(null)}>Log in</Link>;

  return (
    <nav aria-label="Main navigation" ref={header} className={styles.nav} data-compact={!browsing}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setMenu(null); }}>
      <div className={styles.bar}>
        <Brand />
        <div className={styles.links}>{links}</div>
        <div className={styles.tools}>
          <div className={styles.findTools} onClick={() => setMenu(null)}>
            <GameFinder pathname={pathname} shortcuts={browsing} />
          </div>
          <div className={styles.account}>
            {!loading && (user ? <>
              <button ref={accountButton} type="button" aria-label="User menu"
                aria-expanded={menu === "user"} className={styles.avatar}
                onClick={() => setMenu(menu === "user" ? null : "user")}>
                {profile?.avatar_url ? <img src={profile.avatar_url} alt="" /> :
                  (profile?.display_name || user.email)?.[0]?.toUpperCase() ?? "U"}
              </button>
              {menu === "user" && <div className={styles.dropdown}>{account}</div>}
            </> : <Link href="/login" className={styles.login}><Icon name="user" size={17} />Log in</Link>)}
          </div>
          <button className={styles.mobileButton} ref={menuButton} type="button"
            aria-controls="mobile-menu" aria-expanded={menu === "mobile"} aria-label="Toggle menu"
            onClick={() => setMenu(menu === "mobile" ? null : "mobile")}>
            <Icon name={menu === "mobile" ? "close" : "menu"} />
          </button>
        </div>
      </div>
      {menu === "mobile" && <div id="mobile-menu" className={styles.mobileMenu}>
        {links}
        {!loading && <><hr/>{account}</>}
      </div>}
    </nav>
  );
}
