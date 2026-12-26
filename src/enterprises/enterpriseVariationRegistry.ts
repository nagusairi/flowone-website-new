export type EnterpriseVariationId =
  | "executive-briefing"
  | "enterprise-var-b"
  | "enterprise-var-c"
  | "enterprise-var-d"
  | "enterprise-var-e"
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
    id: "enterprise-var-b",
    code: "B",
    name: "Variation B",
    description: "Reserved for future enterprise design direction B.",
    implemented: false,
  },
  {
    id: "enterprise-var-c",
    code: "C",
    name: "Variation C",
    description: "Reserved for future enterprise design direction C.",
    implemented: false,
  },
  {
    id: "enterprise-var-d",
    code: "D",
    name: "Variation D",
    description: "Reserved for future enterprise design direction D.",
    implemented: false,
  },
  {
    id: "enterprise-var-e",
    code: "E",
    name: "Variation E",
    description: "Reserved for future enterprise design direction E.",
    implemented: false,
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
