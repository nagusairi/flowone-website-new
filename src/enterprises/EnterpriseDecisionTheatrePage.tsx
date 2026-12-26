import { useEffect, useState } from "react";
import { WebsiteHeader } from "../components/navigation-system";
import { BookDemoModal } from "../components/book-demo/BookDemoModal";
import { FinalFooter } from "../FinalHomepage";
import { DECISION_THEATRE_SCENARIOS } from "../data/illustrative-enterprise-data/enterpriseDataset";
import { EntEHeroAndTheatre } from "./components/EntEHeroAndTheatre";
import { EntEGovernanceStackAndAi } from "./components/EntEGovernanceStackAndAi";
import { EntESystemsPrioritiesAndBottom } from "./components/EntESystemsPrioritiesAndBottom";
import "./enterprise-e.css";

export default function EnterpriseDecisionTheatrePage() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [scenarioId, setScenarioId] = useState(DECISION_THEATRE_SCENARIOS[0].id);
  const [priorities, setPriorities] = useState<string[]>([
    "Receivables and collections",
    "GST reconciliation",
  ]);

  useEffect(() => {
    const prevTitle = document.title;
    document.title =
      "Enterprise Financial Decision Intelligence | flowOne (The Executive Decision Theatre)";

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

  const activeScenario =
    DECISION_THEATRE_SCENARIOS.find((s) => s.id === scenarioId) ||
    DECISION_THEATRE_SCENARIOS[0];

  const openDemo = () => setDemoOpen(true);

  return (
    <div className="ente-page">
      <WebsiteHeader onDemo={openDemo} />
      <main>
        <EntEHeroAndTheatre
          onDemo={openDemo}
          scenario={activeScenario}
          onSelectScenario={setScenarioId}
        />
        <EntEGovernanceStackAndAi scenario={activeScenario} />
        <EntESystemsPrioritiesAndBottom
          onDemo={openDemo}
          scenario={activeScenario}
          priorities={priorities}
          onPrioritiesChange={setPriorities}
        />
      </main>
      <FinalFooter onDemo={openDemo} />
      <BookDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
