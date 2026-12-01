import type { ContentBlock } from "@/content/types";

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, i) => {
        if (block.type === "placeholder") {
          return (
            <p
              key={i}
              className="rounded-sm border border-dashed border-mauve/40 bg-surface-muted px-4 py-3 text-sm text-mauve"
            >
              [Placeholder] {block.label}
            </p>
          );
        }
        if (block.type === "quote") {
          return (
            <blockquote
              key={i}
              className="border-l-4 border-gold pl-6 font-display text-2xl italic text-royal"
            >
              {block.text}
              {block.attribution && (
                <footer className="mt-2 font-sans text-sm not-italic text-obsidian/60">
                  — {block.attribution}
                </footer>
              )}
            </blockquote>
          );
        }
        if (block.type === "list") {
          return (
            <ul key={i} className="list-disc space-y-2 pl-5 text-obsidian/85">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i} className="leading-relaxed text-obsidian/85">
            {block.text}
          </p>
        );
      })}
    </div>
  );
}