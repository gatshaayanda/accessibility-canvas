import Link from "next/link";
import { WifiOff, Home, FileText, MessageCircle } from "lucide-react";

export default function OfflinePage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section className="section-shell">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <div className="card-elevated overflow-hidden">
              <div className="bg-[linear-gradient(180deg,#fffefb_0%,#f7f1e4_100%)] p-6 text-center md:p-10">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-white text-[var(--brand-primary-strong)] shadow-[var(--shadow-sm)]">
                  <WifiOff size={24} />
                </div>

                <div className="eyebrow justify-center">
                  Offline mode active
                </div>

                <h1 className="mx-auto max-w-[18ch]">
                  You are offline
                </h1>

                <p className="mx-auto mt-4 max-w-[60ch] text-sm leading-7 text-[var(--text-secondary)]">
                  Some parts of this app may still work from saved data on your device.
                  New content will load when your connection is restored.
                </p>

                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
                  <Link href="/" prefetch={false} className="btn btn-primary">
                    <Home size={18} />
                    Home
                  </Link>

                  <Link href="/blog" prefetch={false} className="btn btn-outline">
                    <FileText size={18} />
                    Saved content
                  </Link>

                  <Link href="/help" prefetch={false} className="btn btn-ghost">
                    <MessageCircle size={18} />
                    Help
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-8 frame-gold p-5 text-sm leading-7 text-[var(--text-secondary)]">
              <b className="text-[var(--text-primary)]">Note:</b>{" "}
              Offline support depends on previously loaded content. Some features may be limited.
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}