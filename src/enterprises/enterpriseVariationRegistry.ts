export type EnterpriseVariationId =
  | "executive-briefing"
  | "intelligence-fabric"
  | "intelligence-atlas"
  | "enterprise-transformation"
  | "decision-theatre"
  | "enterprise-var-f";

export interface EnterpriseVariationMeta {
  id: EnterpriseVariationId;
  code: string;
  name: string;
  description: string;
  implemented: boolean;
}

export const ENTERPRISE_VARIATIONS: EnterpriseVariationMeta[] = [
  {
    id: "executive-briefing",
    code: "A",
    name: "The Executive Briefing",
    description:
      "Corporate strategy publication aesthetic with editorial exhibits, governance matrix, and interactive executive brief.",
    implemented: true,
  },
  {
    id: "intelligence-fabric",
    code: "B",
    name: "The Enterprise Intelligence Fabric",
    description:
      "Scroll-driven 3D Intelligence Stack, spatial consequence mapping, and shared role oversight.",
    implemented: true,
  },
  {
    id: "intelligence-atlas",
    code: "C",
    name: "The Intelligence Atlas",
    description:
      "Interactive information cartography, working capital terrain, signal propagation, and cartographic 3D Stack.",
    implemented: true,
  },
  {
    id: "enterprise-transformation",
    code: "D",
    name: "The Enterprise Transformation",
    description:
      "Before-and-after workflow transformations, geometric sculpture, and Modular 3D Transformation Stack.",
    implemented: true,
  },
  {
    id: "decision-theatre",
    code: "E",
    name: "The Executive Decision Theatre",
    description:
      "Scenario-driven executive evaluation across 5 synchronized enterprise situations and adaptive charts.",
    implemented: true,
  },
  {
    id: "enterprise-var-f",
    code: "F",
    name: "Variation F",
    description: "Reserved for future enterprise design direction F.",
    implemented: false,
  },
];

export function isEnterpriseVariationId(value: string | null): value is EnterpriseVariationId {
  return ENTERPRISE_VARIATIONS.some((v) => v.id === value && v.implemented);
}
