import { StarS } from "@/components/brand/BrandMarks";

export function Monogram({ className = "" }: { className?: string }) {
  return (
    <span className="inline-flex size-12 items-center justify-center rounded-xl bg-royal">
      <StarS className={`size-9 ${className}`} />
    </span>
  );
}
