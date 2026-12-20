const paths = {
  heart: <path d="M20.7 5.5a5.5 5.5 0 0 0-7.8 0l-.9.9-.9-.9a5.5 5.5 0 0 0-7.8 7.8l7.6 7.1a1.6 1.6 0 0 0 2.2 0l7.6-7.1a5.5 5.5 0 0 0 0-7.8Z" />,
  search: <><circle cx="10.5" cy="10.5" r="7.4" /><path d="m16 16 5 5" /></>,
  user: <><circle cx="12" cy="7.5" r="4.2"/><path d="M4.5 21v-1a6 6 0 0 1 6-6h3a6 6 0 0 1 6 6v1"/></>,
  menu: <path d="M3 5h18M3 12h18M3 19h18"/>,
  close: <path d="m5 5 14 14M19 5 5 19"/>,
  play: <path strokeWidth="1" fill="currentColor" d="M5 4.5q0-3 2.6-1.6l13 7.5q2.4 1.6 0 3.2l-13 7.5Q5 22.5 5 19.5Z"/>,
  star: <path fill="currentColor" strokeWidth="1.5" d="M11 2.7q1-1.7 2 0l2.6 5.4 6 .9q1.8.3.5 1.8L17.7 15l1 6q.2 1.6-1.4.8L12 19l-5.3 2.8q-1.6.8-1.4-.8l1-6-4.4-4.2Q.6 9.3 2.4 9l6-.9Z"/>,
  daily: <><rect x="2.6" y="4.4" width="18.8" height="17" rx="3.5" fill="currentColor" opacity=".13" stroke="none"/><rect x="2.6" y="4.4" width="18.8" height="17" rx="3.5"/><path d="M7.5 2v4M16.5 2v4M3 9h18M8.5 15l2.3 2.3 4.7-4.8" /></>,
  arcade: <><path d="M8 5.5h8q4 0 4.8 5l1.2 6.3c.6 3-2.9 4.2-4.6 2L15 16H9l-2.4 2.8c-1.7 2.2-5.2 1-4.6-2l1.2-6.3q.8-5 4.8-5Z" fill="currentColor" fillOpacity=".13"/><path d="M6 11h4M8 9v4m7-1.4h.1m2.3-2h.1"/></>,
  learn: <><path d="M1 9 12 3.5 23 9l-11 5.5Z" fill="currentColor" fillOpacity=".14"/><path d="M5 11v6q6.9 5 14 0v-6m3-1v7"/></>,
  community: <><circle cx="9" cy="7.5" r="4"/><path d="M2 20a7 6 0 0 1 14 0M16 4a4 4 0 0 1 0 7.5M18 14a6 6 0 0 1 4 6"/></>,
  blog: <><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 8h4v4H7zM15 8h2m-2 4h2M7 16h10"/></>,
};

export function Icon({ name, size = 22, filled = false }: {
  name: keyof typeof paths;
  size?: number;
  filled?: boolean;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={filled ? "currentColor" : "none"}
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}
