# flowOne for Startups — Visual Asset Register

Centralized inventory of all reusable visual assets, interactive product simulations, and SVG diagrams powering the Startups pages (`Variation F: Beyond the Canvas` and `/design-lab/startups-visuals/`).

## 1. Centralized Illustrative Dataset
- **Source:** `src/data/illustrative-startup-data/startupDataset.ts`
- **Reconciled Illustrative Figures:**
  - Expected Receipts: `₹14,20,000` (`INV-10482` ₹5,90,000 past due 4 days, `INV-10479` ₹4,80,000, `INV-10475` ₹3,50,000)
  - Upcoming Payables: `₹6,85,000` (includes `Bill #882` / `PO-319` ₹48,500)
  - Illustrative Net Cash Position: `₹7,35,000`
  - GST Reconciliation: `42 of 43` purchase records matched in GSTR-2B; `1` exception (`Bill #882` missing in GSTR-2B, `₹8,730` ITC under review)
  - Bank Reconciliation: Email PDF & WhatsApp Business statement intake (`STMT-901`, `STMT-902`, `STMT-903`) — no direct bank feed implied

## 2. Reusable Interactive Dashboards (`src/components/startup-visuals/StartupDashboards.tsx`)
| Component | Domain | Key Accuracy Notes |
| --- | --- | --- |
| `FinancialOverviewDashboard` | Cash & Banking | Clearly labelled illustrative; reconciles ₹14.20L - ₹6.85L = ₹7.35L |
| `ReceivablesCollectionsDashboard` | Customer-to-Cash | Selectable invoices with Email/WhatsApp follow-up context |
| `CreditManagementDashboard` | Credit Controls | Exposure vs limit with human release sign-off |
| `BankReconciliationDashboard` | Bank Reconciliation | Explicit Email PDF & WhatsApp Business statement intake |
| `GstReconciliationDashboard` | GST & Compliance | Books vs GSTR-2B (`42/43` matched, `Bill #882` exception) |
| `ProcurementPayablesDashboard` | Procure-to-Pay | Supplier bills with human sign-off status |
| `DocumentIntelligenceDashboard` | Document Intelligence | Interactive extraction-to-review state toggle |
| `InventoryIntelligenceDashboard` | Business Operations | Stock levels & reorder signals ("where relevant") |
| `FinanceCopilotDashboard` | AI Finance Copilot | Local simulation only; distinguishes AI suggestions from human sign-off |

## 3. SVG Diagrams & Charts (`src/components/startup-visuals/StartupChartsAndDiagrams.tsx`)
| Component | Purpose | Accessibility / Motion |
| --- | --- | --- |
| `UnrestrictedFlowDiagram` | Hero pathway connecting 6 core workflows | `role="img"`, supports `reducedMotion` prop |
| `FragmentedComplexityDiagram` | Visualises disconnected operational records | Static architectural SVG with clear labels |
| `CashOutlookBarChart` | Weekly receipts vs payables comparison | Accessible SVG bar chart |
| `IntegrationConvergenceDiagram` | Tally, Zoho, SAP, PayG, Email, WhatsApp Business | Interactive selection highlight |
