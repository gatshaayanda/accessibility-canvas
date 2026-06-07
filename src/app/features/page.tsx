"use client";

import { useLanguage } from "@/context/LanguageContext";
import { CheckCircle2 } from "lucide-react";

export default function FeaturesPage() {
  const { t } = useLanguage();

  return (
    <main className="section-shell">
      <div className="container space-y-10">

        <div>
          <div className="eyebrow">Accessibility Features</div>
          <h1>{t.features.title}</h1>
        </div>

        <div className="grid gap-4 md:grid-cols-2">

          <Feature title="Persistent Preferences">
            Saved in localStorage and restored on reload.
          </Feature>

          <Feature title="Calm Mode">
            Reduces visual noise via CSS variables.
          </Feature>

          <Feature title="High Contrast">
            Overrides colors for readability.
          </Feature>

          <Feature title="Large Text Support">
            Scales typography globally.
          </Feature>

          <Feature title="Keyboard Navigation">
            Full tab-accessible UI with skip links.
          </Feature>

          <Feature title="Offline PWA Ready">
            Works without network after first load.
          </Feature>

          <Feature title="Reduced Motion Support">
            Respects motion preferences via CSS.
          </Feature>

          <Feature title="Language Switching (EN/ES)">
            Controlled globally via header toggle.
          </Feature>

        </div>
      </div>
    </main>
  );
}

function Feature({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card">
      <div className="card-inner">
        <div className="flex items-center gap-2 font-bold">
          <CheckCircle2 size={18} />
          {title}
        </div>
        <p className="mt-2 text-sm">{children}</p>
      </div>
    </div>
  );
}