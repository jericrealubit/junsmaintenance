import {
  Blocks,
  Construction,
  Grid3x3,
  Layers2,
  PaintRoller,
  Route,
  Scissors,
  ShowerHead,
  Sprout,
  Square,
  SquareStack,
  Trees,
  Wrench,
  type LucideIcon,
} from "lucide-react";

// One icon per category, keyed by content/services.ts slug. Verified against
// the installed lucide-react package's actual exports before use.
export const serviceIcons: Record<string, LucideIcon> = {
  bricklaying: Blocks,
  concreting: Construction,
  paving: Route,
  tiling: Grid3x3,
  rendering: PaintRoller,
  "plastering-gyprock": Layers2,
  "retaining-walls": SquareStack,
  waterproofing: ShowerHead,
  "landscaping-gardening": Trees,
  "garden-maintenance": Scissors,
  "lawn-turf": Sprout,
  handyman: Wrench,
  "patios-driveways": Square,
};
