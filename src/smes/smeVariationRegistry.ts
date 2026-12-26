export type SmeVariationId =
  | "connected-control"
  | "business-in-motion"
  | "architecture-of-control"
  | "working-capital-journey"
  | "sme-financial-os"
  | "business-without-silos";

export interface SmeVariationMeta {
  id: SmeVariationId;
  code: string;
  name: string;
  description: string;
  implemented: boolean;
}

export const SME_VARIATIONS: SmeVariationMeta[] = [
  {
    id: "connected-control",
    code: "A",
    name: "Connected Control",
    description:
      "Technical editorial framing + deconstructed bento grid + Working Capital Command Centre.",
    implemented: true,
  },
  {
    id: "business-in-motion",
    code: "B",
    name: "The Business in Motion",
    description:
      "Cinematic editorial experience built around The Business Current (Financial, Operational, Information).",
    implemented: true,
  },
  {
    id: "architecture-of-control",
    code: "C",
    name: "The Architecture of Control",
    description:
      "Swiss architectural minimalism anchored by the five-layer Business Control Stack.",
    implemented: true,
  },
  {
    id: "working-capital-journey",
    code: "D",
    name: "The Working Capital Journey",
    description:
      "Immersive scrollytelling following working capital from procurement to reconciled cash, with a CCC simulator.",
    implemented: true,
  },
  {
    id: "sme-financial-os",
    code: "E",
    name: "The SME Financial OS",
    description:
      "Interactive product-led experience with 5-tab Command Centre, DSO/CCC simulators, Exception Centre, and Solution Finder.",
    implemented: true,
  },
  {
    id: "business-without-silos",
    code: "F",
    name: "Business Without Silos",
    description:
      "Immersive full-bleed editorial & spatial financial intelligence connecting all 8 SME platforms.",
    implemented: true,
  },
];

export function isSmeVariationId(value: string | null): value is SmeVariationId {
  return SME_VARIATIONS.some((v) => v.id === value && v.implemented);
}
