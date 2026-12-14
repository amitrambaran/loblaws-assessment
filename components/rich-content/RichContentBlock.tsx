import type { RichContent } from "@/lib/types";
import { TextBanner } from "./TextBanner";

/**
 * Maps a content block to its component. To add a type: add it to the
 * RichContent union, then add a case here. TypeScript flags any missing case.
 */
export function RichContentBlock({ block }: { block: RichContent }) {
  switch (block.type) {
    case "textBanner":
      return <TextBanner {...block} />;
    default: {
      const unhandled: never = block.type;
      throw new Error(`Unknown rich content type: ${unhandled}`);
    }
  }
}
