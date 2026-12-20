import Link from "next/link";
import Brand from "./Brand";
import styles from "./portal.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div>
        <Brand />
        <nav aria-label="Footer">
          <Link href="/blog">Blog</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
        </nav>
        <p>&copy; {new Date().getFullYear()} Gamesite</p>
      </div>
    </footer>
  );
}
