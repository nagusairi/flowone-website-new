export type StartupsVariationId =
  | "structured-momentum"
  | "structured-momentum-a1"
  | "momentum-effect"
  | "architectural-precision"
  | "growth-narrative"
  | "living-financial-os"
  | "beyond-the-canvas";

export interface StartupsVariationMeta {
  id: StartupsVariationId;
  code: "A" | "A.1" | "B" | "C" | "D" | "E" | "F";
  name: string;
  description: string;
  implemented: boolean;
}

export const STARTUPS_VARIATIONS: StartupsVariationMeta[] = [
  {
    id: "structured-momentum",
    code: "A",
    name: "Structured Momentum",
    description:
      "Technical editorial framing, deconstructed bento grid, light-mode minimalism, and native financial visualizations.",
    implemented: true,
  },
  {
    id: "structured-momentum-a1",
    code: "A.1",
    name: "Structured Momentum A.1",
    description:
      "Refined bento contrast (#F5F5F7 canvas + #FFFFFF cards), architectural hairline grids, dark cash focal card, and interactive tooltips.",
    implemented: true,
  },
  {
    id: "momentum-effect",
    code: "B",
    name: "The Momentum Effect",
    description: "Cinematic editorial narrative driven by The Ascending Flow.",
    implemented: true,
  },
  {
    id: "architectural-precision",
    code: "C",
    name: "Architectural Precision",
    description: "Swiss International Typographic Style and modular architectural foundation.",
    implemented: true,
  },
  {
    id: "growth-narrative",
    code: "D",
    name: "The Growth Narrative",
    description: "Immersive light-mode scrollytelling from Day 1 to connected scale.",
    implemented: true,
  },
  {
    id: "living-financial-os",
    code: "E",
    name: "The Living Financial OS",
    description: "Interactive light-mode financial workspace, workflow explorer, and Solution Finder.",
    implemented: true,
  },
  {
    id: "beyond-the-canvas",
    code: "F",
    name: "Beyond the Canvas",
    description: "Immersive full-bleed editorial digital exhibition with unrestricted flow.",
    implemented: true,
  },
];

export function isStartupsVariationId(value: string | null): value is StartupsVariationId {
  return STARTUPS_VARIATIONS.some((v) => v.id === value && v.implemented);
}
