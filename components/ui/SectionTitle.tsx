type Props = {
  title: string;
  intro?: string;
  dark?: boolean;
};

export function SectionTitle({ title, intro, dark }: Props) {
  return (
    <header className="max-w-3xl">
      <h2
        className={`font-display text-4xl leading-tight md:text-5xl lg:text-6xl ${
          dark ? "text-surface" : "text-royal"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-5 text-base leading-relaxed md:text-lg ${
            dark ? "text-surface/75" : "text-obsidian/70"
          }`}
        >
          {intro}
        </p>
      )}
    </header>
  );
}