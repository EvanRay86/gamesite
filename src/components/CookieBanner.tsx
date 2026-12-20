"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setVisible(true);
    }
  }, []);

  function accept() {
    localStorage.setItem("cookie-consent", "accepted");
    window.dispatchEvent(new Event("cookie-consent-change"));
    setVisible(false);
  }

  function decline() {
    localStorage.setItem("cookie-consent", "declined");
    window.dispatchEvent(new Event("cookie-consent-change"));
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside aria-label="Cookie preferences"
      className="pointer-events-none fixed bottom-0 inset-x-0 z-50 p-3 pb-[max(.75rem,env(safe-area-inset-bottom))]">
      <div className="pointer-events-auto mx-auto flex max-w-[40rem] flex-col gap-3 rounded-2xl border border-border-light bg-white p-3.5 shadow-lg sm:flex-row sm:items-center sm:gap-5 sm:pl-5">
        <p className="flex-1 text-sm leading-5 text-text-secondary">
          We use optional cookies to measure traffic and show ads.{" "}
          <Link href="/privacy" className="font-semibold underline underline-offset-2 hover:text-[#bc334c]">
            Privacy Policy
          </Link>
        </p>
        <div className="flex gap-2 text-sm font-semibold">
          <button type="button" onClick={decline}
            className="min-h-10 flex-1 cursor-pointer rounded-full bg-surface px-5 text-text-primary transition-colors hover:bg-surface-hover">
            Decline
          </button>
          <button type="button" onClick={accept}
            className="min-h-10 flex-1 cursor-pointer rounded-full bg-[#24243d] px-5 text-white transition-colors hover:bg-[#3c3c60]">
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
}
