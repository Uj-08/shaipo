export function IntrinsicPhoto({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return <img src={src} alt={alt} decoding="async" className={className || "block h-auto w-full"} />;
}
