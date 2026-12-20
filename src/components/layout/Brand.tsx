import Link from "next/link";
import styles from "./portal.module.css";

export default function Brand() {
  return (
    <Link href="/" aria-label="Gamesite home" className={styles.brand}>
      <svg aria-hidden="true" width="38" height="40" viewBox="0 0 40 42" fill="none">
        <g transform="rotate(-8 20 21)">
          <rect x="2" y="4" width="36" height="36" rx="9" fill="#CA344D" />
          <rect x="2" y="1" width="36" height="36" rx="9" fill="#FF556A" />
          <path d="M6 11a6 6 0 0 1 6-6h14" stroke="#FF96A3" strokeWidth="2" strokeLinecap="round" />
          <path d="M27 13a9.1 9.1 0 1 0 .3 11.8v-5.2h-7.2" stroke="white" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M29 28.7a1.9 1.9 0 1 1 3.5 1L29 33h4.2" stroke="white" strokeWidth="1.45" strokeLinejoin="round" />
        </g>
      </svg>
      <span>gamesite<span>.app</span></span>
    </Link>
  );
}
