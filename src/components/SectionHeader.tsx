export default function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl px-6 text-center">
      <p className="mb-3 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-[#80CBC4]/70">
        {eyebrow}
      </p>
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-white/90 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-[14px] leading-relaxed text-white/45">
          {description}
        </p>
      )}
    </div>
  );
}
