import { useState, useEffect, lazy, Suspense } from "react";
import Homepage from "./Homepage";
import NewHomepage from "./NewHomepage";
import FinalHomepage from "./FinalHomepage";
import FlowoneFinal from "./FlowoneFinal";
import { STARTUPS_VARIATIONS, isStartupsVariationId } from "./startups/variationRegistry";
import { isSmeVariationId } from "./smes/smeVariationRegistry";
import { isEnterpriseVariationId } from "./enterprises/enterpriseVariationRegistry";

const MegaMenuHandoffViewer = lazy(() => import("./components/MegaMenuHandoffViewer"));
const StartupsStructuredMomentum = lazy(() => import("./startups/StartupsStructuredMomentum"));
const StartupsStructuredMomentumA1 = lazy(() => import("./startups/StartupsStructuredMomentumA1"));
const StartupsMomentumEffect = lazy(() => import("./startups/StartupsMomentumEffect"));
const StartupsArchitecturalPrecision = lazy(() => import("./startups/StartupsArchitecturalPrecision"));
const StartupsHub = lazy(() => import("./startups/StartupsHub"));
const StartupsVisualAssetLab = lazy(() => import("./startups/StartupsVisualAssetLab"));
const SmeHub = lazy(() => import("./smes/SmeHub"));
const EnterpriseHub = lazy(() => import("./enterprises/EnterpriseHub"));
const EnterpriseVisualAssetLab = lazy(() => import("./enterprises/EnterpriseVisualAssetLab"));

type AppView =
  | "final"
  | "flowone-final"
  | "new"
  | "classic"
  | "megamenu"
  | "startups-hub"
  | "structured-momentum"
  | "structured-momentum-a1"
  | "momentum-effect"
  | "architectural-precision"
  | "growth-narrative"
  | "living-financial-os"
  | "beyond-the-canvas"
  | "startups-visual-lab"
  | "sme-visual-lab"
  | "sme-hub"
  | "connected-control"
  | "business-in-motion"
  | "architecture-of-control"
  | "working-capital-journey"
  | "sme-financial-os"
  | "business-without-silos"
  | "enterprise-hub"
  | "executive-briefing"
  | "intelligence-fabric"
  | "intelligence-atlas"
  | "enterprise-transformation"
  | "decision-theatre"
  | "precision-institution"
  | "enterprise-visual-lab";

function resolveInitialView(): AppView {
  if (typeof window === "undefined") return "final";
  const params = new URLSearchParams(window.location.search);
  const v = params.get("view");
  const path = window.location.pathname;
  if (v === "startups-hub") return "startups-hub";
  if (v === "living-financial-os") return "living-financial-os";
  if (v === "growth-narrative") return "growth-narrative";
  if (v === "architectural-precision") return "architectural-precision";
  if (v === "momentum-effect") return "momentum-effect";
  if (v === "structured-momentum-a1") return "structured-momentum-a1";
  if (path.startsWith("/design-lab/enterprise-visuals")) return "enterprise-visual-lab";
  if (path.startsWith("/design-lab/sme-visuals")) return "sme-visual-lab";
  if (path.startsWith("/design-lab/startups-visuals")) return "startups-visual-lab";
  if (isEnterpriseVariationId(v)) return v;
  if (path.startsWith("/for-enterprises")) return "enterprise-hub";
  if (isSmeVariationId(v)) return v;
  if (path.startsWith("/for-smes")) return "sme-hub";
  if (isStartupsVariationId(v)) return v;
  if (path.startsWith("/for-startups")) return "startups-hub";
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
        nextView === "startups-hub" ||
        nextView === "structured-momentum" ||
        nextView === "structured-momentum-a1" ||
        nextView === "momentum-effect" ||
        nextView === "architectural-precision" ||
        nextView === "growth-narrative" ||
        nextView === "living-financial-os" ||
        nextView === "beyond-the-canvas"
      ) {
        url.pathname = "/for-startups/";
        if (nextView === "startups-hub") url.searchParams.delete("view");
        else url.searchParams.set("view", nextView);
      } else if (
        nextView === "sme-hub" ||
        nextView === "connected-control" ||
        nextView === "business-in-motion" ||
        nextView === "architecture-of-control" ||
        nextView === "working-capital-journey" ||
        nextView === "sme-financial-os" ||
        nextView === "business-without-silos"
      ) {
        url.pathname = "/for-smes/";
        if (nextView === "sme-hub") url.searchParams.delete("view");
        else url.searchParams.set("view", nextView);
      } else if (
        nextView === "enterprise-hub" ||
        nextView === "executive-briefing" ||
        nextView === "intelligence-fabric" ||
        nextView === "intelligence-atlas" ||
        nextView === "enterprise-transformation" ||
        nextView === "decision-theatre" ||
        nextView === "precision-institution"
      ) {
        url.pathname = "/for-enterprises/";
        if (nextView === "enterprise-hub") url.searchParams.delete("view");
        else url.searchParams.set("view", nextView);
      } else if (nextView === "enterprise-visual-lab") {
        url.pathname = "/design-lab/enterprise-visuals/";
        url.searchParams.delete("view");
      } else if (nextView === "startups-visual-lab") {
        url.pathname = "/design-lab/startups-visuals/";
        url.searchParams.delete("view");
      } else {
        if (url.pathname.startsWith("/for-startups")) url.pathname = "/";
        url.searchParams.set("view", nextView);
      }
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
      {view === "enterprise-hub" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading Enterprise Hub...</div>}>
          <EnterpriseHub initialVariation="hub" />
        </Suspense>
      ) : view === "executive-briefing" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading Enterprise Variation A...</div>}>
          <EnterpriseHub initialVariation="executive-briefing" />
        </Suspense>
      ) : view === "intelligence-fabric" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading Enterprise Variation B...</div>}>
          <EnterpriseHub initialVariation="intelligence-fabric" />
        </Suspense>
      ) : view === "intelligence-atlas" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading Enterprise Variation C...</div>}>
          <EnterpriseHub initialVariation="intelligence-atlas" />
        </Suspense>
      ) : view === "enterprise-transformation" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading Enterprise Variation D...</div>}>
          <EnterpriseHub initialVariation="enterprise-transformation" />
        </Suspense>
      ) : view === "decision-theatre" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading Enterprise Variation E...</div>}>
          <EnterpriseHub initialVariation="decision-theatre" />
        </Suspense>
      ) : view === "precision-institution" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading Enterprise Variation F...</div>}>
          <EnterpriseHub initialVariation="precision-institution" />
        </Suspense>
      ) : view === "enterprise-visual-lab" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading Enterprise Visual Lab...</div>}>
          <EnterpriseVisualAssetLab />
        </Suspense>
      ) : view === "sme-hub" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading SME Hub...</div>}>
          <SmeHub initialVariation="hub" />
        </Suspense>
      ) : view === "connected-control" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading SME Variation A...</div>}>
          <SmeHub initialVariation="connected-control" />
        </Suspense>
      ) : view === "business-in-motion" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading SME Variation B...</div>}>
          <SmeHub initialVariation="business-in-motion" />
        </Suspense>
      ) : view === "architecture-of-control" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading SME Variation C...</div>}>
          <SmeHub initialVariation="architecture-of-control" />
        </Suspense>
      ) : view === "working-capital-journey" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading SME Variation D...</div>}>
          <SmeHub initialVariation="working-capital-journey" />
        </Suspense>
      ) : view === "sme-financial-os" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading SME Variation E...</div>}>
          <SmeHub initialVariation="sme-financial-os" />
        </Suspense>
      ) : view === "business-without-silos" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading SME Variation F...</div>}>
          <SmeHub initialVariation="business-without-silos" />
        </Suspense>
      ) : view === "sme-visual-lab" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading SME Visual Lab...</div>}>
          <StartupsVisualAssetLab initialCategory="SMEs" />
        </Suspense>
      ) : view === "startups-visual-lab" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading Visual Asset Lab...</div>}>
          <StartupsVisualAssetLab />
        </Suspense>
      ) : view === "startups-hub" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading Startups Hub...</div>}>
          <StartupsHub initialVariation="hub" />
        </Suspense>
      ) : view === "beyond-the-canvas" ||
        view === "living-financial-os" ||
        view === "growth-narrative" ||
        view === "architectural-precision" ||
        view === "momentum-effect" ||
        view === "structured-momentum-a1" ||
        view === "structured-momentum" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#475467" }}>Loading Startups Variation...</div>}>
          <StartupsHub initialVariation={view} />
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

      {/* Development & Preview Switcher Toolbar (Hidden inside Startups Hub which has its own dedicated bar) */}
      {isDevOrPreview &&
        view !== "startups-hub" &&
        view !== "structured-momentum" &&
        view !== "structured-momentum-a1" &&
        view !== "momentum-effect" &&
        view !== "architectural-precision" &&
        view !== "growth-narrative" &&
        view !== "living-financial-os" &&
        view !== "beyond-the-canvas" &&
        view !== "startups-visual-lab" &&
        view !== "sme-hub" &&
        view !== "connected-control" &&
        view !== "business-in-motion" &&
        view !== "architecture-of-control" &&
        view !== "working-capital-journey" &&
        view !== "sme-financial-os" &&
        view !== "business-without-silos" &&
        view !== "sme-visual-lab" &&
        view !== "enterprise-hub" &&
        view !== "executive-briefing" &&
        view !== "intelligence-fabric" &&
        view !== "intelligence-atlas" &&
        view !== "enterprise-transformation" &&
        view !== "decision-theatre" &&
        view !== "precision-institution" &&
        view !== "enterprise-visual-lab" &&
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
            <button
              type="button"
              className="flowone-switcher-btn"
              onClick={() => handleSwitch("startups-hub")}
            >
              Startups Variations
            </button>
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
              {view === "living-financial-os"
                ? "Startups E"
                : view === "growth-narrative"
                ? "Startups D"
                : view === "architectural-precision"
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
