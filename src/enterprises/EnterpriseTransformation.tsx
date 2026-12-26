import { useEffect, useState } from "react";
import { WebsiteHeader } from "../components/navigation-system";
import { BookDemoModal } from "../components/book-demo/BookDemoModal";
import { FinalFooter } from "../FinalHomepage";
import { EntDHeroAndTransformations } from "./components/EntDHeroAndTransformations";
import { EntDVisibilityGovAndStack } from "./components/EntDVisibilityGovAndStack";
import { EntDIntegrationCloseAndBottom } from "./components/EntDIntegrationCloseAndBottom";
import "./enterprise-d.css";

export default function EnterpriseTransformation() {
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title =
      "Enterprise Finance Transformation Platform | flowOne (The Enterprise Transformation)";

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
    <div className="entd-page">
      <WebsiteHeader onDemo={openDemo} />
      <main>
        <EntDHeroAndTransformations onDemo={openDemo} />
        <EntDVisibilityGovAndStack />
        <EntDIntegrationCloseAndBottom onDemo={openDemo} />
      </main>
      <FinalFooter onDemo={openDemo} />
      <BookDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
