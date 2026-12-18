const colors = [
  "text-pink",
  "text-lavender",
  "text-sky",
  "text-mint",
  "text-butter",
  "text-peach",
];

export function LightStrip({
  count = 18,
  className = "",
}: {
  count?: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-between gap-2 ${className}`}
    >
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className={`bulb inline-block size-2.5 rounded-full bg-current ${colors[i % colors.length]}`}
          style={{ animationDelay: `${(i % 6) * 0.35}s` }}
        />
      ))}
    </div>
  );
}
