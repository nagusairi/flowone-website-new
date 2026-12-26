import { useEffect, useState } from "react";
import { WebsiteHeader } from "../components/navigation-system";
import { BookDemoModal } from "../components/book-demo/BookDemoModal";
import { FinalFooter } from "../FinalHomepage";
import { SmeDHeroAndReality } from "./components/SmeDHeroAndReality";
import { SmeDJourneyAndCcc } from "./components/SmeDJourneyAndCcc";
import { SmeDExceptionsOpsAndAi } from "./components/SmeDExceptionsOpsAndAi";
import { SmeDSystemsAndBottom } from "./components/SmeDSystemsAndBottom";
import "./sme-d.css";

const CHAPTER_IDS = [
  "ch-capital",
  "ch-inventory",
  "ch-revenue",
  "ch-collections",
  "ch-reconciliation",
  "ch-intelligence",
];

export default function SmeWorkingCapitalJourney() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState("ch-capital");

  useEffect(() => {
    const prevTitle = document.title;
    document.title =
      "AI Finance Automation for Indian SMEs | flowOne (The Working Capital Journey)";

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

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setActiveChapter(entry.target.id);
          }
        });
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0.05 }
    );

    CHAPTER_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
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
    <div className="smed-page">
      <WebsiteHeader onDemo={openDemo} />
      <main>
        <SmeDHeroAndReality onDemo={openDemo} activeChapter={activeChapter} />
        <SmeDJourneyAndCcc />
        <SmeDExceptionsOpsAndAi />
        <SmeDSystemsAndBottom onDemo={openDemo} />
      </main>
      <FinalFooter onDemo={openDemo} />
      <BookDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
