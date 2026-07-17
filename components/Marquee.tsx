"use client";

export default function Marquee({
  items,
  className = ""
}: {
  items: string[];
  className?: string;
}) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className="inline-flex w-max animate-marquee">
        {row.map((t, i) => (
          <span
            key={i}
            className="mx-8 inline-flex items-center gap-8 font-serif text-3xl italic md:text-5xl"
          >
            {t}
            <span className="not-italic text-clay">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
