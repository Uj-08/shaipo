export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="48"
      height="48"
      viewBox="0 0 48 48"
      aria-hidden
    >
      <rect width="48" height="48" rx="24" fill="currentColor" opacity="0.12" />
      <text
        x="50%"
        y="54%"
        textAnchor="middle"
        fontSize="16"
        fontFamily="var(--font-display)"
        fill="currentColor"
      >
        SS
      </text>
    </svg>
  );
}