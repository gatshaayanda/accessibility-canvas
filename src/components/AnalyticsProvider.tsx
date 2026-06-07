"use client";

import { ReactNode, useEffect } from "react";
import { usePathname } from "next/navigation";

export function AnalyticsProvider({ children }: { children: ReactNode }) {
  const path = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    (async () => {
      try {
        const { getAnalyticsClient } = await import("@/utils/firebaseConfig");

        const analytics = await getAnalyticsClient();
        if (!analytics) return;

        const { logEvent } = await import("firebase/analytics");

        logEvent(analytics, "page_view", {
          page_path: path,
          page_location: window.location.href,
          page_title: document.title,
        });
      } catch (err) {
        console.warn("Analytics skipped:", err);
      }
    })();
  }, [path]);

  return <>{children}</>;
}