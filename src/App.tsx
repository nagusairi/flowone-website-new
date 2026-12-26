import { useState, useEffect, lazy, Suspense } from "react";
import Homepage from "./Homepage";
import NewHomepage from "./NewHomepage";
import FinalHomepage from "./FinalHomepage";
import FlowoneFinal from "./FlowoneFinal";
import { STARTUPS_VARIATIONS, isStartupsVariationId } from "./startups/variationRegistry";

const MegaMenuHandoffViewer = lazy(() => import("./components/MegaMenuHandoffViewer"));
const StartupsStructuredMomentum = lazy(() => import("./startups/StartupsStructuredMomentum"));
const StartupsStructuredMomentumA1 = lazy(() => import("./startups/StartupsStructuredMomentumA1"));
const StartupsMomentumEffect = lazy(() => import("./startups/StartupsMomentumEffect"));
const StartupsArchitecturalPrecision = lazy(() => import("./startups/StartupsArchitecturalPrecision"));

type AppView =
  | "final"
  | "flowone-final"
  | "new"
  | "classic"
  | "megamenu"
  | "structured-momentum"
  | "structured-momentum-a1"
  | "momentum-effect"
  | "architectural-precision";

function resolveInitialView(): AppView {
  if (typeof window === "undefined") return "final";
  const params = new URLSearchParams(window.location.search);
  const v = params.get("view");
  const path = window.location.pathname;
  if (v === "architectural-precision") return "architectural-precision";
  if (v === "momentum-effect") return "momentum-effect";
  if (v === "structured-momentum-a1") return "structured-momentum-a1";
  if (isStartupsVariationId(v) || path.startsWith("/for-startups")) return "structured-momentum";
  if (v === "final" || path === "/final") return "final";
  if (v === "flowone-final" || path === "/flowone-final") return "flowone-final";
  if (v === "new" || path === "/new") return "new";
  if (v === "classic" || path === "/classic") return "classic";
  if (v === "megamenu" || path === "/megamenu") return "megamenu";
  return "final";
}

export default function App() {
  // Support URL-based switching via ?view=... including /for-startups/?view=structured-momentum
  const [view, setView] = useState<AppView>(resolveInitialView);
  const [switcherVisible, setSwitcherVisible] = useState(true);
  const isDevOrPreview =
    import.meta.env.DEV ||
    (typeof window !== "undefined" &&
      (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"));

  // Sync browser URL when switching view
  const handleSwitch = (nextView: AppView) => {
    setView(nextView);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (
        nextView === "structured-momentum" ||
        nextView === "structured-momentum-a1" ||
        nextView === "momentum-effect" ||
        nextView === "architectural-precision"
      ) {
        url.pathname = "/for-startups/";
      } else if (url.pathname.startsWith("/for-startups")) {
        url.pathname = "/";
      }
      url.searchParams.set("view", nextView);
      window.history.replaceState({}, "", url.toString());
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      setView(resolveInitialView());
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  return (
    <>
      {view === "architectural-precision" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading Startups Variation C...</div>}>
          <StartupsArchitecturalPrecision />
        </Suspense>
      ) : view === "momentum-effect" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading Startups Variation B...</div>}>
          <StartupsMomentumEffect />
        </Suspense>
      ) : view === "structured-momentum-a1" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading Startups Variation A.1...</div>}>
          <StartupsStructuredMomentumA1 />
        </Suspense>
      ) : view === "structured-momentum" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading Startups Variation A...</div>}>
          <StartupsStructuredMomentum />
        </Suspense>
      ) : view === "final" ? (
        <FinalHomepage />
      ) : view === "flowone-final" ? (
        <FlowoneFinal />
      ) : view === "new" ? (
        <NewHomepage />
      ) : view === "megamenu" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#64748B" }}>Loading Mega Menu Spec...</div>}>
          <MegaMenuHandoffViewer />
        </Suspense>
      ) : (
        <Homepage />
      )}

      {/* Development & Preview Switcher Toolbar */}
      {isDevOrPreview &&
        (switcherVisible ? (
          <div className="flowone-page-switcher" role="navigation" aria-label="Page version comparison switcher">
            <span className="flowone-switcher-tag">
              <span className="flowone-switcher-dot" aria-hidden="true" />
              VIEW:
            </span>
            <button
              type="button"
              className={`flowone-switcher-btn ${view === "final" ? "is-active" : ""}`}
              onClick={() => handleSwitch("final")}
              aria-pressed={view === "final"}
            >
              Final Home (Editable)
            </button>
            <button
              type="button"
              className={`flowone-switcher-btn ${view === "flowone-final" ? "is-active" : ""}`}
              onClick={() => handleSwitch("flowone-final")}
              aria-pressed={view === "flowone-final"}
            >
              Flowone Final
            </button>
            <button
              type="button"
              className={`flowone-switcher-btn ${view === "new" ? "is-active" : ""}`}
              onClick={() => handleSwitch("new")}
              aria-pressed={view === "new"}
            >
              New Homepage
            </button>
            <button
              type="button"
              className={`flowone-switcher-btn ${view === "megamenu" ? "is-active" : ""}`}
              onClick={() => handleSwitch("megamenu")}
              aria-pressed={view === "megamenu"}
            >
              Mega Menu Spec
            </button>
            <button
              type="button"
              className={`flowone-switcher-btn ${view === "classic" ? "is-active" : ""}`}
              onClick={() => handleSwitch("classic")}
              aria-pressed={view === "classic"}
            >
              Classic Homepage
            </button>
            {STARTUPS_VARIATIONS.map((variation) => (
              <button
                key={variation.id}
                type="button"
                disabled={!variation.implemented}
                title={variation.implemented ? `${variation.code} — ${variation.name}` : `${variation.code} — ${variation.name} (Planned)`}
                className={`flowone-switcher-btn ${view === variation.id ? "is-active" : ""}`}
                style={!variation.implemented ? { opacity: 0.4, cursor: "not-allowed" } : undefined}
                onClick={() => variation.implemented && handleSwitch(variation.id)}
                aria-pressed={view === variation.id}
              >
                Startups {variation.code}
              </button>
            ))}
            <button
              type="button"
              className="flowone-switcher-btn"
              style={{ padding: "0.2rem 0.45rem", opacity: 0.6 }}
              onClick={() => setSwitcherVisible(false)}
              aria-label="Hide switcher"
              title="Hide switcher widget"
            >
              ✕
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setSwitcherVisible(true)}
            className="flowone-page-switcher"
            style={{ cursor: "pointer", opacity: 0.8 }}
            title="Show version switcher"
          >
            <span className="flowone-switcher-dot" aria-hidden="true" />
            <span style={{ padding: "0.2rem 0.5rem", color: "#CBD5E1", fontSize: "0.62rem", fontWeight: 700 }}>
              {view === "architectural-precision"
                ? "Startups C"
                : view === "momentum-effect"
                  ? "Startups B"
                : view === "structured-momentum-a1"
                  ? "Startups A.1"
                : view === "structured-momentum"
                  ? "Startups A"
                : view === "flowone-final"
                  ? "Flowone Final"
                  : view === "new"
                    ? "New Homepage"
                    : view === "final"
                      ? "Final Home"
                      : "Classic Homepage"}{" "}
              ⇄
            </span>
          </button>
        ))}
    </>
  );
}
