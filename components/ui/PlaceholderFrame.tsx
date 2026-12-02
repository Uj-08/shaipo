import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  label?: string;
  className?: string;
  aspect?: "video" | "portrait" | "wide";
};

const aspectClass = {
  video: "aspect-video",
  portrait: "aspect-[3/4]",
  wide: "aspect-[16/10]",
};

export function PlaceholderFrame({
  src,
  alt,
  label,
  className = "",
  aspect = "wide",
}: Props) {
  return (
    <figure className={`relative overflow-hidden ${className}`}>
      <div
        className={`relative w-full ${aspectClass[aspect]} bg-surface-muted ring-1 ring-royal/10`}
      >
        <Image src={src} alt={alt} fill className="object-scale-down" sizes="(max-width: 768px) 100vw, 50vw" />
      </div>
      {label && (
        <figcaption className="mt-2 font-sans text-xs uppercase tracking-wider text-mauve">
          {label}
        </figcaption>
      )}
    </figure>
  );
}