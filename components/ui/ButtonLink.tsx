import Link from "next/link";
import { cn } from "@/lib/cn";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "gold" | "ghost" | "outline";
  className?: string;
  download?: boolean;
  external?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "gold",
  className,
  download,
  external,
}: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-transform hover:scale-[1.02] active:scale-[0.98]";
  const variants = {
    gold: "bg-gold text-cosmic hover:bg-gold/90",
    ghost: "bg-transparent text-surface hover:bg-white/10",
    outline:
      "border border-royal/30 bg-transparent text-royal hover:border-royal hover:bg-royal/5",
  };

  const classes = cn(base, variants[variant], className);

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  if (download) {
    return (
      <a href={href} download className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}