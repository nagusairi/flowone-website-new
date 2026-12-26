import { lazy, Suspense, useState } from "react";
import { STARTUPS_VARIATIONS, StartupsVariationId } from "./variationRegistry";

const StartupsStructuredMomentum = lazy(() => import("./StartupsStructuredMomentum"));
const StartupsStructuredMomentumA1 = lazy(() => import("./StartupsStructuredMomentumA1"));
const StartupsMomentumEffect = lazy(() => import("./StartupsMomentumEffect"));
const StartupsArchitecturalPrecision = lazy(() => import("./StartupsArchitecturalPrecision"));
const StartupsGrowthNarrative = lazy(() => import("./StartupsGrowthNarrative"));
const StartupsLivingOS = lazy(() => import("./StartupsLivingOS"));
const StartupsBeyondCanvas = lazy(() => import("./StartupsBeyondCanvas"));

interface StartupsHubProps {
  initialVariation?: StartupsVariationId | "hub";
  onSelectVariation?: (id: StartupsVariationId | "hub") => void;
}

export default function StartupsHub({ initialVariation = "hub", onSelectVariation }: StartupsHubProps) {
  const [selected, setSelected] = useState<StartupsVariationId | "hub">(initialVariation);

  const handleSelect = (next: StartupsVariationId | "hub") => {
    setSelected(next);
    onSelectVariation?.(next);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.pathname = "/for-startups/";
      if (next === "hub") {
        url.searchParams.delete("view");
      } else {
        url.searchParams.set("view", next);
      }
      window.history.replaceState({}, "", url.toString());
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#FAFAFC", color: "#101828", fontFamily: '"Lorin", sans-serif' }}>
      {/* Dedicated Startups Variation Bar (Works on localhost & Vercel) */}
      <div
        role="navigation"
        aria-label="Startups design variations switcher"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 1200,
          background: "#0B1220",
          color: "#FFFFFF",
          borderBottom: "1px solid rgba(255,255,255,0.12)",
          padding: "0.65rem 1.25rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.75rem",
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
          <a
            href="/"
            style={{
              color: "#93C5FD",
              fontSize: "0.78rem",
              fontWeight: 700,
              textDecoration: "none",
              padding: "0.35rem 0.65rem",
              borderRadius: "6px",
              border: "1px solid rgba(147, 197, 253, 0.25)",
            }}
          >
            ← Main Site
          </a>
          <button
            type="button"
            onClick={() => handleSelect("hub")}
            aria-pressed={selected === "hub"}
            style={{
              background: selected === "hub" ? "#185FA5" : "rgba(255,255,255,0.08)",
              color: "#FFFFFF",
              border: "1px solid rgba(255,255,255,0.16)",
              borderRadius: "999px",
              padding: "0.38rem 0.85rem",
              fontSize: "0.76rem",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            All Variations
          </button>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", flexWrap: "wrap" }}>
          {STARTUPS_VARIATIONS.map((v) => {
            const isActive = selected === v.id;
            return (
              <button
                key={v.id}
                type="button"
                disabled={!v.implemented}
                aria-pressed={isActive}
                onClick={() => v.implemented && handleSelect(v.id)}
                title={v.implemented ? `${v.code} — ${v.name}` : `${v.code} — ${v.name} (Planned)`}
                style={{
                  background: isActive ? "#0528F2" : "rgba(255,255,255,0.06)",
                  color: v.implemented ? "#FFFFFF" : "rgba(255,255,255,0.38)",
                  border: `1px solid ${isActive ? "#38BDF8" : "rgba(255,255,255,0.12)"}`,
                  borderRadius: "999px",
                  padding: "0.38rem 0.85rem",
                  fontSize: "0.76rem",
                  fontWeight: 700,
                  cursor: v.implemented ? "pointer" : "not-allowed",
                }}
              >
                Startups {v.code}
              </button>
            );
          })}
        </div>
      </div>

      {/* Render Selected Variation OR Hub Overview */}
      {selected === "structured-momentum" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center" }}>Loading Startups A...</div>}>
          <StartupsStructuredMomentum />
        </Suspense>
      ) : selected === "structured-momentum-a1" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center" }}>Loading Startups A.1...</div>}>
          <StartupsStructuredMomentumA1 />
        </Suspense>
      ) : selected === "momentum-effect" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center" }}>Loading Startups B...</div>}>
          <StartupsMomentumEffect />
        </Suspense>
      ) : selected === "architectural-precision" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center" }}>Loading Startups C...</div>}>
          <StartupsArchitecturalPrecision />
        </Suspense>
      ) : selected === "growth-narrative" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center" }}>Loading Startups D...</div>}>
          <StartupsGrowthNarrative />
        </Suspense>
      ) : selected === "living-financial-os" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center" }}>Loading Startups E...</div>}>
          <StartupsLivingOS />
        </Suspense>
      ) : selected === "beyond-the-canvas" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center" }}>Loading Startups F...</div>}>
          <StartupsBeyondCanvas />
        </Suspense>
      ) : (
        <main style={{ maxWidth: "1280px", marginInline: "auto", padding: "clamp(2.5rem, 5vw, 4.5rem) 1.5rem" }}>
          <div style={{ maxWidth: "740px", marginBottom: "2.5rem" }}>
            <span
              style={{
                display: "inline-block",
                fontFamily: '"IBM Plex Mono", monospace',
                fontSize: "0.74rem",
                fontWeight: 600,
                color: "#185FA5",
                background: "#EAF3FC",
                padding: "0.3rem 0.7rem",
                borderRadius: "6px",
                marginBottom: "1rem",
              }}
            >
              FLOWONE FOR STARTUPS · DESIGN VARIATIONS
            </span>
            <h1
              style={{
                fontFamily: '"Bebas Neue", sans-serif',
                fontSize: "clamp(2.75rem, 5.5vw, 4.5rem)",
                lineHeight: 0.96,
                margin: "0 0 1rem",
                color: "#101828",
              }}
            >
              Startups Page Explorations
            </h1>
            <p style={{ fontSize: "1.08rem", lineHeight: 1.6, color: "#475467", margin: "0 0 1.25rem" }}>
              Compare all experimental Startups page designs in one place. Select any variation below or use the top
              bar to switch between live designs.
            </p>
            <a
              href="/design-lab/startups-visuals/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontFamily: '"IBM Plex Mono", monospace',
                fontSize: "0.78rem",
                fontWeight: 600,
                color: "#185FA5",
                background: "#EAF3FC",
                border: "1px solid #CFE2F7",
                padding: "0.45rem 0.9rem",
                borderRadius: "8px",
                textDecoration: "none",
              }}
            >
              Open Visual Asset Lab (/design-lab/startups-visuals/) →
            </a>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {STARTUPS_VARIATIONS.map((v) => (
              <article
                key={v.id}
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  borderRadius: "12px",
                  padding: "1.5rem",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "1.25rem",
                  opacity: v.implemented ? 1 : 0.65,
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.6rem" }}>
                    <span
                      style={{
                        fontFamily: '"IBM Plex Mono", monospace',
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        color: v.implemented ? "#185FA5" : "#64748B",
                      }}
                    >
                      VARIATION {v.code}
                    </span>
                    <span
                      style={{
                        fontFamily: '"IBM Plex Mono", monospace',
                        fontSize: "0.68rem",
                        padding: "0.2rem 0.55rem",
                        borderRadius: "999px",
                        background: v.implemented ? "#EAF3FC" : "#F1F5F9",
                        color: v.implemented ? "#185FA5" : "#64748B",
                      }}
                    >
                      {v.implemented ? "READY" : "PLANNED"}
                    </span>
                  </div>
                  <h2 style={{ fontSize: "1.25rem", fontWeight: 700, margin: "0 0 0.5rem", color: "#101828" }}>
                    {v.name}
                  </h2>
                  <p style={{ fontSize: "0.94rem", lineHeight: 1.55, color: "#475467", margin: 0 }}>
                    {v.description}
                  </p>
                </div>

                {v.implemented ? (
                  <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
                    <button
                      type="button"
                      onClick={() => handleSelect(v.id)}
                      style={{
                        background: "#185FA5",
                        color: "#FFFFFF",
                        border: "none",
                        borderRadius: "8px",
                        padding: "0.6rem 1rem",
                        fontSize: "0.88rem",
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      Open Startups {v.code} →
                    </button>
                  </div>
                ) : (
                  <span style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: "0.75rem", color: "#64748B" }}>
                    Reserved in variation registry
                  </span>
                )}
              </article>
            ))}
          </div>
        </main>
      )}
    </div>
  );
}
