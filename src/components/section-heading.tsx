import { Spark } from "@/lib/spark";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-3xl space-y-4">
      <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-accent-strong)]">
        <Spark />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-balance font-serif-display text-4xl leading-none text-white sm:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="text-lg leading-8 text-[var(--color-muted)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
