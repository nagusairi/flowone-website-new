import { useEffect, useMemo, useState } from "react";
import { WebsiteHeader } from "../components/navigation-system";
import { BookDemoModal } from "../components/book-demo/BookDemoModal";
import { FinalFooter } from "../FinalHomepage";
import { FlowoneEyebrow } from "./components/FlowoneEyebrow";
import {
  BankReconciliationDashboard,
  CreditManagementDashboard,
  DocumentIntelligenceDashboard,
  FinanceCopilotDashboard,
  FinancialOverviewDashboard,
  GstReconciliationDashboard,
  InventoryIntelligenceDashboard,
  ProcurementPayablesDashboard,
  ReceivablesCollectionsDashboard,
} from "../components/startup-visuals/StartupDashboards";
import {
  CashOutlookBarChart,
  FragmentedComplexityDiagram,
  IntegrationConvergenceDiagram,
  UnrestrictedFlowDiagram,
} from "../components/startup-visuals/StartupChartsAndDiagrams";
import {
  CashConversionCycleSimulator,
  DsoSensitivitySimulator,
  SmeCopilotSimulation,
  SmeExceptionCentre,
  SmeFinancialClosePanel,
  SmeFinancialCommandCentre5Tab,
  SmeGstAndBankReconPanels,
  SmeSolutionFinder,
  SmeWorkingCapitalCommandCentre,
} from "../components/sme-visuals/SmeDashboards";
import {
  BusinessControlStackDiagram,
  BusinessCurrentHeroDiagram,
  ConnectedBusinessLandscapeDiagram,
  FinanceOpsArchitectureDiagram,
  FlowBreaksDiagram,
  FragmentedStructureDiagram,
  SilosToConnectedDiagram,
  SmeReceivablesAgeingChart,
  WorkingCapitalPathwayDiagram,
} from "../components/sme-visuals/SmeDiagrams";

type Category = "All" | "Dashboards" | "Diagrams & Charts" | "Copilot" | "SMEs";

export default function StartupsVisualAssetLab({
  initialCategory = "All",
}: {
  initialCategory?: Category;
}) {
  const [demoOpen, setDemoOpen] = useState(false);
  const [category, setCategory] = useState<Category>(initialCategory);
  const [query, setQuery] = useState("");
  const [surface, setSurface] = useState<"white" | "porcelain">("white");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [cashAlt, setCashAlt] = useState<"dashboard" | "chart">("dashboard");

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "flowOne Startups Visual Asset Lab (Dev Only)";
    let robots = document.querySelector('meta[name="robots"]');
    let created = false;
    if (!robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      document.head.appendChild(robots);
      created = true;
    }
    const prevContent = robots.getAttribute("content") || "";
    robots.setAttribute("content", "noindex, nofollow");

    return () => {
      document.title = prevTitle;
      if (created && robots && robots.parentNode) {
        robots.parentNode.removeChild(robots);
      } else if (robots) {
        robots.setAttribute("content", prevContent);
      }
    };
  }, []);

  const assets = useMemo(
    () => [
      {
        id: "unrestricted-flow",
        title: "The Unrestricted Flow (Hero Pathway)",
        category: "Diagrams & Charts" as const,
        variations: "Variation F",
        node: <UnrestrictedFlowDiagram reducedMotion={reducedMotion} />,
      },
      {
        id: "fragmented-complexity",
        title: "Fragmented Operational Records",
        category: "Diagrams & Charts" as const,
        variations: "Variations C, D, F",
        node: <FragmentedComplexityDiagram />,
      },
      {
        id: "cash-overview",
        title: "Cash & Liquidity Overview (with Chart Alternative)",
        category: "Dashboards" as const,
        variations: "Variations A–F",
        node: cashAlt === "dashboard" ? <FinancialOverviewDashboard /> : <CashOutlookBarChart />,
      },
      {
        id: "receivables",
        title: "Receivables & Collection Queue",
        category: "Dashboards" as const,
        variations: "Variations A–F",
        node: <ReceivablesCollectionsDashboard />,
      },
      {
        id: "credit-management",
        title: "Credit Exposure & Limit Review",
        category: "Dashboards" as const,
        variations: "Variations B, E, F",
        node: <CreditManagementDashboard />,
      },
      {
        id: "bank-recon",
        title: "Bank Reconciliation (Email & WhatsApp Intake)",
        category: "Dashboards" as const,
        variations: "Variations C, D, E, F",
        node: <BankReconciliationDashboard />,
      },
      {
        id: "gst-recon",
        title: "GST Books vs GSTR-2B Exception Review",
        category: "Dashboards" as const,
        variations: "Variations A–F",
        node: <GstReconciliationDashboard />,
      },
      {
        id: "procurement-ap",
        title: "Procurement & Accounts Payable Queue",
        category: "Dashboards" as const,
        variations: "Variations A–F",
        node: <ProcurementPayablesDashboard />,
      },
      {
        id: "doc-intelligence",
        title: "Document Intelligence Review State",
        category: "Dashboards" as const,
        variations: "Variations A–F",
        node: <DocumentIntelligenceDashboard />,
      },
      {
        id: "inventory-intelligence",
        title: "Inventory Visibility & Reorder Signals",
        category: "Dashboards" as const,
        variations: "Variations B, E, F",
        node: <InventoryIntelligenceDashboard />,
      },
      {
        id: "integration-convergence",
        title: "Verified Integration Convergence Diagram",
        category: "Diagrams & Charts" as const,
        variations: "Variations B, C, E, F",
        node: <IntegrationConvergenceDiagram selectedId="tally" />,
      },
      {
        id: "finance-copilot",
        title: "flowOne Finance Copilot Simulation",
        category: "Copilot" as const,
        variations: "Variations A–F",
        node: <FinanceCopilotDashboard />,
      },
      {
        id: "sme-command-centre",
        title: "SME Working Capital Command Centre",
        category: "SMEs" as const,
        variations: "SME Variation A",
        node: <SmeWorkingCapitalCommandCentre />,
      },
      {
        id: "sme-ageing",
        title: "SME Receivables Ageing Breakdown",
        category: "SMEs" as const,
        variations: "SME Variation A",
        node: <SmeReceivablesAgeingChart />,
      },
      {
        id: "sme-ops-finance",
        title: "SME Finance & Operations Architecture",
        category: "SMEs" as const,
        variations: "SME Variation A",
        node: <FinanceOpsArchitectureDiagram />,
      },
      {
        id: "sme-gst-bank",
        title: "SME GST & Bank Statement Reconciliation",
        category: "SMEs" as const,
        variations: "SME Variation A",
        node: <SmeGstAndBankReconPanels />,
      },
      {
        id: "sme-close",
        title: "SME Financial Close & Control Checklist",
        category: "SMEs" as const,
        variations: "SME Variation A",
        node: <SmeFinancialClosePanel />,
      },
      {
        id: "sme-copilot",
        title: "SME Finance Copilot Simulation",
        category: "SMEs" as const,
        variations: "SME Variations A & B",
        node: <SmeCopilotSimulation />,
      },
      {
        id: "sme-business-current",
        title: "The Business Current (Three-Pathway Hero)",
        category: "SMEs" as const,
        variations: "SME Variation B",
        node: <BusinessCurrentHeroDiagram reducedMotion={reducedMotion} />,
      },
      {
        id: "sme-flow-breaks",
        title: "When the Flow Breaks Diagram",
        category: "SMEs" as const,
        variations: "SME Variation B",
        node: <FlowBreaksDiagram />,
      },
      {
        id: "sme-control-stack",
        title: "The Business Control Stack (5-Layer Architecture)",
        category: "SMEs" as const,
        variations: "SME Variation C",
        node: <BusinessControlStackDiagram selectedId="governance-control" />,
      },
      {
        id: "sme-fragmented-structure",
        title: "Disconnected SME Structure Diagram",
        category: "SMEs" as const,
        variations: "SME Variation C",
        node: <FragmentedStructureDiagram />,
      },
      {
        id: "sme-wc-pathway",
        title: "Working Capital Pathway Diagram",
        category: "SMEs" as const,
        variations: "SME Variation D",
        node: <WorkingCapitalPathwayDiagram reducedMotion={reducedMotion} />,
      },
      {
        id: "sme-ccc-simulator",
        title: "Cash Conversion Cycle Simulator (DIO + DSO - DPO)",
        category: "SMEs" as const,
        variations: "SME Variations D & E",
        node: <CashConversionCycleSimulator />,
      },
      {
        id: "sme-5tab-command",
        title: "SME Financial Command Centre (5-Tab OS)",
        category: "SMEs" as const,
        variations: "SME Variation E",
        node: <SmeFinancialCommandCentre5Tab />,
      },
      {
        id: "sme-dso-sensitivity",
        title: "DSO Sensitivity Simulator",
        category: "SMEs" as const,
        variations: "SME Variation E",
        node: <DsoSensitivitySimulator />,
      },
      {
        id: "sme-exception-centre",
        title: "SME Financial Exception Centre",
        category: "SMEs" as const,
        variations: "SME Variation E",
        node: <SmeExceptionCentre />,
      },
      {
        id: "sme-solution-finder",
        title: "Personalized SME Solution Finder",
        category: "SMEs" as const,
        variations: "SME Variation E",
        node: <SmeSolutionFinder />,
      },
      {
        id: "sme-connected-landscape",
        title: "The Connected Business Landscape (8 Platforms)",
        category: "SMEs" as const,
        variations: "SME Variation F",
        node: <ConnectedBusinessLandscapeDiagram reducedMotion={reducedMotion} />,
      },
      {
        id: "sme-silos-to-connected",
        title: "Silos to Connected Operating Landscape",
        category: "SMEs" as const,
        variations: "SME Variation F",
        node: <SilosToConnectedDiagram connected />,
      },
    ],
    [reducedMotion, cashAlt]
  );

  const filtered = assets.filter((a) => {
    const matchCat = category === "All" || a.category === category;
    const matchQuery =
      !query.trim() ||
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.variations.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div
      style={{
        background: surface === "white" ? "#FFFFFF" : "#FAFAFC",
        minHeight: "100vh",
        color: "#101828",
        fontFamily: '"Lorin", sans-serif',
        paddingTop: 0,
      }}
    >
      <WebsiteHeader onDemo={() => setDemoOpen(true)} />

      <main style={{ maxWidth: "1360px", marginInline: "auto", padding: "2.5rem 1.5rem 4.5rem" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "1.5rem",
            marginBottom: "2rem",
          }}
        >
          <div>
            <FlowoneEyebrow badge="Design Lab" title="Startups Visual Asset Lab" />
            <h1
              style={{
                fontFamily: '"Bebas Neue", sans-serif',
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                lineHeight: 0.96,
                margin: "0.75rem 0 0.5rem",
              }}
            >
              Startups Visual Asset & Product Library
            </h1>
            <p style={{ margin: 0, color: "#4B5563", maxWidth: "680px", lineHeight: 1.6 }}>
              Dev-only component inspector powered by the centralized illustrative startup dataset.
              All figures are illustrative examples.
            </p>
          </div>
          <a
            href="/for-startups/?view=beyond-the-canvas"
            style={{
              fontFamily: '"IBM Plex Mono", monospace',
              fontSize: "0.8rem",
              fontWeight: 600,
              color: "#185FA5",
              background: "#EAF3FC",
              border: "1px solid #CFE2F7",
              padding: "0.55rem 1rem",
              borderRadius: "8px",
              textDecoration: "none",
            }}
          >
            View Variation F (/for-startups/?view=beyond-the-canvas) →
          </a>
        </div>

        {/* Controls */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "1rem 1.25rem",
            background: "#F6F9FD",
            border: "1px solid #DCE3EC",
            borderRadius: "12px",
            marginBottom: "2rem",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {(["All", "Dashboards", "Diagrams & Charts", "Copilot", "SMEs"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                style={{
                  padding: "0.45rem 0.9rem",
                  borderRadius: "999px",
                  border: `1px solid ${category === cat ? "#185FA5" : "#DCE3EC"}`,
                  background: category === cat ? "#185FA5" : "#FFFFFF",
                  color: category === cat ? "#FFFFFF" : "#1F2937",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", alignItems: "center" }}>
            <input
              type="search"
              placeholder="Filter assets..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Filter visual assets"
              style={{
                padding: "0.45rem 0.85rem",
                borderRadius: "8px",
                border: "1px solid #DCE3EC",
                fontSize: "0.88rem",
                background: "#FFFFFF",
              }}
            />
            <button
              type="button"
              onClick={() => setSurface((s) => (s === "white" ? "porcelain" : "white"))}
              style={{
                padding: "0.45rem 0.85rem",
                borderRadius: "8px",
                border: "1px solid #DCE3EC",
                background: "#FFFFFF",
                fontSize: "0.82rem",
                cursor: "pointer",
              }}
            >
              Surface: {surface === "white" ? "Pure White" : "Porcelain"}
            </button>
            <button
              type="button"
              onClick={() => setReducedMotion((m) => !m)}
              style={{
                padding: "0.45rem 0.85rem",
                borderRadius: "8px",
                border: "1px solid #DCE3EC",
                background: reducedMotion ? "#EAF3FC" : "#FFFFFF",
                color: reducedMotion ? "#185FA5" : "#1F2937",
                fontSize: "0.82rem",
                cursor: "pointer",
              }}
            >
              Reduced Motion: {reducedMotion ? "ON" : "OFF"}
            </button>
            <button
              type="button"
              onClick={() => setCashAlt((c) => (c === "dashboard" ? "chart" : "dashboard"))}
              style={{
                padding: "0.45rem 0.85rem",
                borderRadius: "8px",
                border: "1px solid #DCE3EC",
                background: "#FFFFFF",
                fontSize: "0.82rem",
                cursor: "pointer",
              }}
            >
              Cash Alt: {cashAlt === "dashboard" ? "Overview" : "Bar Chart"}
            </button>
          </div>
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2rem" }}>
          {filtered.map((item) => (
            <section
              key={item.id}
              style={{
                border: "1px solid #DCE3EC",
                borderRadius: "16px",
                padding: "1.5rem",
                background: "#FFFFFF",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  gap: "0.5rem",
                  marginBottom: "1rem",
                }}
              >
                <h2 style={{ margin: 0, fontSize: "1.15rem", fontWeight: 700 }}>{item.title}</h2>
                <span
                  style={{
                    fontFamily: '"IBM Plex Mono", monospace',
                    fontSize: "0.75rem",
                    color: "#4B5563",
                    background: "#F5F5F7",
                    padding: "0.25rem 0.6rem",
                    borderRadius: "6px",
                  }}
                >
                  {item.category} · {item.variations}
                </span>
              </div>
              {item.node}
            </section>
          ))}
        </div>
      </main>

      <FinalFooter onDemo={() => setDemoOpen(true)} />
      <BookDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
