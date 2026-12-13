import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";

type Item = { src: string; alt: string; placeholder?: boolean };

export function ImageGallery({ items }: { items: Item[] }) {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2">
      {items.map((item) => (
        <PlaceholderFrame
          key={item.src}
          src={item.src}
          alt={item.alt}
          label={item.placeholder ? "Replace asset" : undefined}
          aspect="wide"
          className={items.length === 1 ? "md:col-span-2" : undefined}
        />
      ))}
    </div>
  );
}