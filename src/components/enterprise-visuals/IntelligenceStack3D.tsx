import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./intelligence-stack-3d.css";

gsap.registerPlugin(ScrollTrigger);

export type StackMaterialPreset = "optical" | "frosted" | "porcelain";

export const STACK_3D_LAYERS = [
  {
    id: "systems",
    phase: "01",
    name: "Existing Business Systems",
    headline: "Build on the systems your enterprise already uses.",
    description:
      "Connect Tally, Zoho, SAP, PayG, Email, and WhatsApp Business into a coordinated foundation without replacing your core ERP.",
    caps: ["Tally", "Zoho", "SAP", "PayG", "Email", "WhatsApp Business"],
    baseZ: 0,
  },
  {
    id: "operations",
    phase: "02",
    name: "Business Operations",
    headline: "Connect the activities that move your enterprise.",
    description:
      "Align procurement, vendor management, inventory, warehouse operations, and asset & expense workflows with finance.",
    caps: ["Procurement", "Vendor Management", "Inventory", "Warehouse", "Asset & Expense"],
    baseZ: 52,
  },
  {
    id: "finance",
    phase: "03",
    name: "Financial Operations",
    headline: "Bring financial activity into a connected context.",
    description:
      "Coordinate Customer-to-Cash, credit & collections, accounts payable, cash & banking, accounting close, and GST workflows.",
    caps: ["Customer-to-Cash", "Credit & Collections", "Accounts Payable", "Cash & Banking", "GST & Close"],
    baseZ: 104,
  },
  {
    id: "governance",
    phase: "04",
    name: "Governance and Controls",
    headline: "Bring control closer to every financial decision.",
    description:
      "Embed workflow automation, approvals, dynamic forms, audit context, task management, master data, and access controls.",
    caps: ["Workflow Automation", "Approvals", "Dynamic Forms", "Audit Context", "IAM"],
    baseZ: 156,
  },
  {
    id: "intelligence",
    phase: "05",
    name: "Executive Intelligence",
    headline: "See the bigger picture. Make better-informed decisions.",
    description:
      "Surface AI Finance Copilot insights, predictive intelligence, exception identification, and executive reporting for human review.",
    caps: ["AI Finance Copilot", "Predictive Intelligence", "Executive Reporting", "Exception Review"],
    baseZ: 208,
  },
];

interface IntelligenceStack3DProps {
  material?: StackMaterialPreset;
  staticPreview?: boolean;
}

export function IntelligenceStack3D({
  material = "optical",
  staticPreview = false,
}: IntelligenceStack3DProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const slabRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (staticPreview) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = typeof window !== "undefined" && window.innerWidth >= 1024;

    if (prefersReduced || !isDesktop || !sectionRef.current || !triggerRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      // Initial exploded/unsettled state for layers 1..4
      STACK_3D_LAYERS.forEach((layer, idx) => {
        const el = slabRefs.current[idx];
        if (!el) return;
        if (idx === 0) {
          gsap.set(el, { z: layer.baseZ, opacity: 1 });
        } else {
          gsap.set(el, { z: layer.baseZ + 180, opacity: 0.15 });
        }
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: triggerRef.current,
          start: "top top",
          end: "+=2800",
          scrub: 0.45,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            const nextIdx = Math.min(4, Math.floor(p * 5));
            setActiveIdx(nextIdx);
          },
        },
      });

      // Sequential deterministic assembly (fully reversible on scroll up)
      STACK_3D_LAYERS.forEach((layer, idx) => {
        const el = slabRefs.current[idx];
        if (!el || idx === 0) return;
        tl.to(
          el,
          {
            z: layer.baseZ,
            opacity: 1,
            duration: 1,
            ease: "power2.out",
          },
          (idx - 1) * 0.9
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [staticPreview]);

  const activeLayer = STACK_3D_LAYERS[activeIdx] || STACK_3D_LAYERS[0];

  return (
    <div ref={sectionRef} className="is3d-section" id="intelligence-stack-3d">
      <div ref={triggerRef} className="is3d-pinned-wrap">
        <div className="is3d-grid">
          {/* Left: Contextual Editorial Content */}
          <div>
            <div className="is3d-progress-pills" role="tablist" aria-label="3D Intelligence Stack Layers">
              {STACK_3D_LAYERS.map((l, idx) => (
                <button
                  key={l.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIdx}
                  className={`is3d-phase-pill ${idx === activeIdx ? "is3d-phase-pill--active" : ""}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  {l.phase} · {l.name.split(" ")[0]}
                </button>
              ))}
            </div>

            <div
              style={{
                fontFamily: '"IBM Plex Mono", monospace',
                fontSize: "0.76rem",
                color: activeIdx === 4 ? "#534AB7" : "#185FA5",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: "0.45rem",
              }}
            >
              Layer {activeLayer.phase} of 05 · {activeLayer.name}
            </div>

            <h2
              style={{
                fontFamily: '"Bebas Neue", sans-serif',
                fontSize: "clamp(2.35rem, 4.2vw, 3.65rem)",
                lineHeight: 0.95,
                margin: "0 0 0.85rem",
                color: "#101828",
              }}
            >
              {activeLayer.headline}
            </h2>

            <p style={{ margin: 0, fontSize: "1.02rem", lineHeight: 1.65, color: "#374151" }}>
              {activeLayer.description}
            </p>

            <div className="is3d-cap-list">
              {activeLayer.caps.map((c) => (
                <span key={c} className="is3d-cap-chip">
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Right: 3D Architectural Assembly */}
          <div className="is3d-stage" aria-label="Five-Layer 3D Architectural Intelligence Stack">
            <div className="is3d-scene">
              {STACK_3D_LAYERS.map((layer, idx) => {
                const isUpper = idx >= 2;
                const isIntel = idx === 4;
                const isSelected = idx === activeIdx;
                return (
                  <div
                    key={layer.id}
                    ref={(el) => {
                      slabRefs.current[idx] = el;
                    }}
                    onClick={() => setActiveIdx(idx)}
                    style={{
                      transform: `translateZ(${layer.baseZ}px)`,
                      cursor: "pointer",
                    }}
                    className={`is3d-slab is3d-slab--${material} ${
                      isUpper ? "is3d-slab--upper" : ""
                    } ${isIntel ? "is3d-slab--intel" : ""} ${
                      isSelected ? "is3d-slab--active" : ""
                    }`}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className="is3d-slab-num">LAYER {layer.phase}</span>
                      <span className="is3d-slab-meta">{layer.caps.length} capabilities</span>
                    </div>
                    <div>
                      <div className="is3d-slab-title">{layer.name}</div>
                      <div className="is3d-slab-meta">{layer.caps.slice(0, 3).join(" · ")}</div>
                    </div>
                    <div
                      className="is3d-slab-edge"
                      style={{
                        background: isIntel ? "#534AB7" : isUpper ? "#185FA5" : "#CBD5E1",
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
