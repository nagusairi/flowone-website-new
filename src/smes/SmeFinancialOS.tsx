import { useEffect, useState } from "react";
import { WebsiteHeader } from "../components/navigation-system";
import { BookDemoModal } from "../components/book-demo/BookDemoModal";
import { FinalFooter } from "../FinalHomepage";
import { SmeEHeroAndLab } from "./components/SmeEHeroAndLab";
import { SmeEReceivablesExceptionsOps } from "./components/SmeEReceivablesExceptionsOps";
import { SmeEAiFinderAndConnect } from "./components/SmeEAiFinderAndConnect";
import { SmeESystemsAndBottom } from "./components/SmeESystemsAndBottom";
import "./sme-e.css";

export default function SmeFinancialOS() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "Overdue customer payments",
    "GST reconciliation",
  ]);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "AI Finance Automation for Indian SMEs | flowOne (The SME Financial OS)";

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

  const openDemo = () => setDemoOpen(true);

  return (
    <div className="smee-page">
      <WebsiteHeader onDemo={openDemo} />
      <main>
        <SmeEHeroAndLab onDemo={openDemo} />
        <SmeEReceivablesExceptionsOps />
        <SmeEAiFinderAndConnect onInterestsChange={setSelectedInterests} />
        <SmeESystemsAndBottom onDemo={openDemo} selectedInterests={selectedInterests} />
      </main>
      <FinalFooter onDemo={openDemo} />
      <BookDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
