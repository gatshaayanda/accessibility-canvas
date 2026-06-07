"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useState } from "react";

export default function PlaygroundPage() {
  const { t } = useLanguage();

  const [font, setFont] = useState("normal");
  const [calm, setCalm] = useState(false);
  const [contrast, setContrast] = useState(false);

  function applyFont(value: string) {
    setFont(value);
    document.documentElement.setAttribute("data-font", value);
  }

  function toggleCalm() {
    const next = !calm;
    setCalm(next);
    document.documentElement.setAttribute("data-calm", String(next));
  }

  function toggleContrast() {
    const next = !contrast;
    setContrast(next);
    document.documentElement.setAttribute(
      "data-contrast",
      next ? "high" : "normal"
    );
  }

  return (
    <main className="section-shell">
      <div className="container space-y-8">

        <div>
          <div className="eyebrow">Accessibility Playground</div>
          <h1>{t.playground.title}</h1>
        </div>

        <div className="grid gap-4 md:grid-cols-2">

          <div className="card">
            <div className="card-inner space-y-3">
              <h2 className="text-lg">Font Size</h2>

              <button className="btn btn-outline" onClick={() => applyFont("normal")}>
                Normal
              </button>

              <button className="btn btn-outline" onClick={() => applyFont("large")}>
                Large
              </button>

              <button className="btn btn-outline" onClick={() => applyFont("xlarge")}>
                Extra Large
              </button>
            </div>
          </div>

          <div className="card">
            <div className="card-inner space-y-3">
              <h2 className="text-lg">Calm Mode</h2>

              <button className="btn btn-primary" onClick={toggleCalm}>
                {calm ? "Disable Calm Mode" : "Enable Calm Mode"}
              </button>
            </div>
          </div>

          <div className="card">
            <div className="card-inner space-y-3">
              <h2 className="text-lg">Contrast</h2>

              <button className="btn btn-primary" onClick={toggleContrast}>
                Toggle High Contrast
              </button>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}