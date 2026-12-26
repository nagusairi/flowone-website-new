import { useEffect, useState } from "react";
import { WebsiteHeader } from "../components/navigation-system";
import { BookDemoModal } from "../components/book-demo";
import { FinalFooter } from "../FinalHomepage";
import { NarrativeHeroAndChapters } from "./components/NarrativeHeroAndChapters";
import { NarrativeFoundationsAndGrowth } from "./components/NarrativeFoundationsAndGrowth";
import { NarrativeBottomSections } from "./components/NarrativeBottomSections";
import "./startups-d.css";

export default function StartupsGrowthNarrative() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState("gn-hero");

  const openDemo = () => setDemoOpen(true);
  const closeDemo = () => setDemoOpen(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Finance Automation for Indian Startups | flowOne (The Growth Narrative)";

    let metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute("content") ?? "";
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content =
      "Connect finance, receivables, GST, expenses and AI-assisted workflows as your startup grows. Explore flowOne's unified finance operations platform.";

    let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const createdRobots = !robotsMeta;
    const prevRobots = robotsMeta?.getAttribute("content") ?? "";
    if (!robotsMeta) {
      robotsMeta = document.createElement("meta");
      robotsMeta.name = "robots";
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.content = "noindex, nofollow";

    // Track active chapter for the sticky narrative progress bar
    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      const ids = ["gn-hero", "gn-complexity", "gn-transaction", "gn-launch-scale", "gn-intelligence"];
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveChapter(entry.target.id);
          });
        },
        { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
      );
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer?.observe(el);
      });
    }

    return () => {
      observer?.disconnect();
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.content = prevDesc;
      if (robotsMeta) {
        if (createdRobots) robotsMeta.remove();
        else robotsMeta.content = prevRobots;
      }
    };
  }, []);

  return (
    <div className="gn-page">
      <WebsiteHeader onDemo={openDemo} />

      <main id="main-content">
        <NarrativeHeroAndChapters onTalkToTeam={openDemo} activeChapter={activeChapter} />
        <NarrativeFoundationsAndGrowth />
        <NarrativeBottomSections onOpenDemo={openDemo} />
      </main>

      <FinalFooter onDemo={openDemo} />
      <BookDemoModal open={demoOpen} onClose={closeDemo} />
    </div>
  );
}
