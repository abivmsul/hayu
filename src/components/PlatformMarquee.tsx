export function PlatformMarquee({ items }: { items: string[] }) {
  const repeated = [...items, ...items];

  return (
    <section
      aria-label="Platforms and core disciplines"
      className="relative overflow-hidden border-y border-[var(--border)] bg-[var(--surface)]/70 py-4 backdrop-blur-sm"
    >
      <div className="animate-marquee flex items-center gap-8">
        {repeated.map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="flex shrink-0 items-center gap-8"
          >
            <span
              className={`whitespace-nowrap text-sm font-medium tracking-wide sm:text-base ${
                index % 2 === 1
                  ? "font-serif text-lg italic text-[var(--accent)] sm:text-xl"
                  : "uppercase tracking-[0.08em] text-[var(--ink)]"
              }`}
            >
              {item}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--border)]"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
