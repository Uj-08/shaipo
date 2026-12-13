type MarkProps = { className?: string };

/** Points sampled along an S, so the joins still read as the letter. */
const S_NODES: ReadonlyArray<readonly [number, number]> = [
  [33, 11],
  [22, 8.5],
  [13, 15],
  [20, 20.5],
  [32, 24],
  [35, 29],
  [26, 36],
  [14, 34],
];

function starPath(cx: number, cy: number, r: number) {
  const ir = r * 0.42;
  return `M ${cx} ${cy - r} L ${cx + ir} ${cy - ir} L ${cx + r} ${cy} L ${cx + ir} ${cy + ir} L ${cx} ${cy + r} L ${cx - ir} ${cy + ir} L ${cx - r} ${cy} L ${cx - ir} ${cy - ir} Z`;
}

function segment(a: readonly [number, number], b: readonly [number, number], t0 = 0, t1 = 1) {
  const x1 = a[0] + (b[0] - a[0]) * t0;
  const y1 = a[1] + (b[1] - a[1]) * t0;
  const x2 = a[0] + (b[0] - a[0]) * t1;
  const y2 = a[1] + (b[1] - a[1]) * t1;
  return `M ${x1} ${y1} L ${x2} ${y2}`;
}

export function StarS({ className }: MarkProps) {
  const starAt = new Set([0, 2, 5, 7]);
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth={1.15}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {S_NODES.slice(0, -1).map((node, i) => (
          <path key={i} d={segment(node, S_NODES[i + 1], 0.22, 0.78)} />
        ))}
      </g>
      {S_NODES.map(([cx, cy], i) =>
        starAt.has(i) ? (
          <path key={i} d={starPath(cx, cy, i === 2 || i === 5 ? 2.7 : 3.2)} fill="currentColor" />
        ) : (
          <circle key={i} cx={cx} cy={cy} r="1.2" fill="currentColor" />
        ),
      )}
    </svg>
  );
}
