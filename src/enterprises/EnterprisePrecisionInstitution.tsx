import { useEffect, useState } from "react";
import { WebsiteHeader } from "../components/navigation-system";
import { BookDemoModal } from "../components/book-demo/BookDemoModal";
import { FinalFooter } from "../FinalHomepage";
import { EntFHeroAndFoundation } from "./components/EntFHeroAndFoundation";
import { EntFGovernanceMonolithAndAi } from "./components/EntFGovernanceMonolithAndAi";
import { EntFReconEvalAndBottom } from "./components/EntFReconEvalAndBottom";
import "./enterprise-f.css";

export default function EnterprisePrecisionInstitution() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "flowOne for Enterprises — The Precision Institution (Preview)";

    let robots = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    const created = !robots;
    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.appendChild(robots);
    }
    const prevContent = robots.content;
    robots.content = "noindex, nofollow";

    return () => {
      document.title = prevTitle;
      if (robots) {
        if (created) robots.remove();
        else robots.content = prevContent;
      }
    };
  }, []);

  const handleOpenDemo = () => {
    setDemoModalOpen(true);
  };

  return (
    <div className="entf-page">
      <WebsiteHeader onDemo={handleOpenDemo} />

      <main>
        <EntFHeroAndFoundation onOpenDemo={handleOpenDemo} />
        <EntFGovernanceMonolithAndAi />
        <EntFReconEvalAndBottom onOpenDemo={handleOpenDemo} />
      </main>

      <FinalFooter onDemo={handleOpenDemo} />

      <BookDemoModal
        open={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
      />
    </div>
  );
}
