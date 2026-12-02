"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function ContactSuccess() {
  const params = useSearchParams();
  const success = params.get("success") === "1";
  const [showBanner, setShowBanner] = useState(success);

  useEffect(() => {
    if (success) {
      // Auto-fade the banner
      const hideId = setTimeout(() => setShowBanner(false), 6000);
      // Clean the URL so the banner doesn't reappear on refresh/back
      const cleanId = setTimeout(() => {
        if (typeof window !== "undefined") {
          const url = new URL(window.location.href);
          url.searchParams.delete("success");
          window.history.replaceState({}, "", url.toString());
        }
      }, 6600);
      return () => {
        clearTimeout(hideId);
        clearTimeout(cleanId);
      };
    }
  }, [success]);

  if (!success) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className={`relative md:static fixed left-1/2 -translate-x-1/2 bottom-4 z-50 w-[calc(100%-2rem)] md:w-auto mt-6 md:mt-6 max-w-xl rounded-md border bg-secondary/30 p-4 text-sm shadow-md backdrop-blur transition-opacity duration-700 ${
        showBanner ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      style={{ paddingBottom: "max(env(safe-area-inset-bottom), 8px)" }}
    >
      <button
        type="button"
        aria-label="Dismiss message"
        onClick={() => {
          setShowBanner(false);
          if (typeof window !== "undefined") {
            const url = new URL(window.location.href);
            url.searchParams.delete("success");
            window.history.replaceState({}, "", url.toString());
          }
        }}
        className="absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center rounded hover:bg-secondary/60"
      >
        ×
      </button>
      Thanks for reaching out — your message was sent successfully. I’ll get back to you soon.
    </div>
  );
}
