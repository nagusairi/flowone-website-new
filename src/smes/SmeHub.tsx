import { lazy, Suspense, useState } from "react";
import { SME_VARIATIONS, SmeVariationId } from "./smeVariationRegistry";

const SmeConnectedControl = lazy(() => import("./SmeConnectedControl"));
const SmeBusinessInMotion = lazy(() => import("./SmeBusinessInMotion"));
const SmeArchitectureControl = lazy(() => import("./SmeArchitectureControl"));
const SmeWorkingCapitalJourney = lazy(() => import("./SmeWorkingCapitalJourney"));
const SmeFinancialOS = lazy(() => import("./SmeFinancialOS"));
const SmeBusinessWithoutSilos = lazy(() => import("./SmeBusinessWithoutSilos"));

interface SmeHubProps {
  initialVariation?: SmeVariationId | "hub";
}

export default function SmeHub({ initialVariation = "hub" }: SmeHubProps) {
  const [selected, setSelected] = useState<SmeVariationId | "hub">(initialVariation);

  const handleSelect = (id: SmeVariationId | "hub") => {
    setSelected(id);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.pathname = "/for-smes/";
      if (id === "hub") {
        url.searchParams.delete("view");
      } else {
        url.searchParams.set("view", id);
      }
      window.history.replaceState({}, "", url.toString());
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#FAFAFC", color: "#101828" }}>
      {/* Top Dev/Preview Bar */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 1100,
          background: "#0B1220",
          color: "#FFFFFF",
          padding: "0.55rem 1.25rem",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.75rem",
          borderBottom: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
          <span
            style={{
              fontFamily: '"IBM Plex Mono", monospace',
              fontSize: "0.72rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#93C5FD",
              fontWeight: 600,
            }}
          >
            /for-smes/ · Preview Registry
          </span>
          <a
            href="/"
            style={{
              color: "#CBD5E1",
              fontSize: "0.8rem",
              textDecoration: "none",
              border: "1px solid rgba(255,255,255,0.18)",
              borderRadius: "999px",
              padding: "0.28rem 0.75rem",
            }}
          >
            ← Back to Home
          </a>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", flexWrap: "wrap" }}>
          <button
            type="button"
            aria-pressed={selected === "hub"}
            onClick={() => handleSelect("hub")}
            style={{
              background: selected === "hub" ? "#185FA5" : "rgba(255,255,255,0.08)",
              color: "#FFFFFF",
              border: "1px solid rgba(255,255,255,0.18)",
              borderRadius: "999px",
              padding: "0.38rem 0.85rem",
              fontSize: "0.76rem",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            All Variations
          </button>

          {SME_VARIATIONS.map((v) => {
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
                SME {v.code}
              </button>
            );
          })}
        </div>
      </div>

      {/* Render Selected Variation OR Hub Overview */}
      {selected === "connected-control" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center" }}>Loading SME Variation A...</div>}>
          <SmeConnectedControl />
        </Suspense>
      ) : selected === "business-in-motion" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center" }}>Loading SME Variation B...</div>}>
          <SmeBusinessInMotion />
        </Suspense>
      ) : selected === "architecture-of-control" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center" }}>Loading SME Variation C...</div>}>
          <SmeArchitectureControl />
        </Suspense>
      ) : selected === "working-capital-journey" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center" }}>Loading SME Variation D...</div>}>
          <SmeWorkingCapitalJourney />
        </Suspense>
      ) : selected === "sme-financial-os" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center" }}>Loading SME Variation E...</div>}>
          <SmeFinancialOS />
        </Suspense>
      ) : selected === "business-without-silos" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center" }}>Loading SME Variation F...</div>}>
          <SmeBusinessWithoutSilos />
        </Suspense>
      ) : (
        <main style={{ maxWidth: "1280px", marginInline: "auto", padding: "clamp(2.5rem, 5vw, 4.5rem) 1.5rem" }}>
          <div style={{ maxWidth: "760px", marginBottom: "2.5rem" }}>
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
              FLOWONE FOR INDIAN SMES · DESIGN VARIATIONS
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
              SME Page Explorations
            </h1>
            <p style={{ fontSize: "1.08rem", lineHeight: 1.6, color: "#475467", margin: "0 0 1.25rem" }}>
              Independent 6-variation registry for <strong>flowOne for Indian SMEs</strong> (`/for-smes/`).
              Select Variation A below or switch using the top bar.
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
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {SME_VARIATIONS.map((v) => (
              <div
                key={v.id}
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #DCE3EC",
                  borderRadius: "14px",
                  padding: "1.5rem",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "1rem",
                  opacity: v.implemented ? 1 : 0.72,
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "0.75rem",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: '"IBM Plex Mono", monospace',
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        color: v.implemented ? "#185FA5" : "#64748B",
                        background: v.implemented ? "#EAF3FC" : "#F1F5F9",
                        padding: "0.25rem 0.65rem",
                        borderRadius: "999px",
                      }}
                    >
                      SME {v.code} · {v.implemented ? "Live" : "Planned"}
                    </span>
                  </div>
                  <h2 style={{ margin: "0 0 0.5rem", fontSize: "1.25rem", fontWeight: 700 }}>
                    {v.name}
                  </h2>
                  <p style={{ margin: 0, fontSize: "0.95rem", lineHeight: 1.55, color: "#475467" }}>
                    {v.description}
                  </p>
                </div>

                {v.implemented ? (
                  <button
                    type="button"
                    onClick={() => handleSelect(v.id)}
                    style={{
                      background: "#185FA5",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "8px",
                      padding: "0.65rem 1rem",
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Open SME {v.code} →
                  </button>
                ) : (
                  <span style={{ fontSize: "0.85rem", color: "#64748B" }}>
                    Reserved for future iteration
                  </span>
                )}
              </div>
            ))}
          </div>
        </main>
      )}
    </div>
  );
}
