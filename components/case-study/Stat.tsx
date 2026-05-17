interface StatProps {
  value: string;
  label: string;
  /**
   * `lg` (default) for inline single-stat callouts inside MDX bodies.
   * `md` for compact stats laid out in a row (e.g. the hero 3-up grid).
   */
  size?: "lg" | "md";
}

const sizeClasses: Record<NonNullable<StatProps["size"]>, string> = {
  lg: "text-5xl md:text-7xl",
  md: "text-3xl sm:text-4xl md:text-5xl",
};

export default function Stat({ value, label, size = "lg" }: StatProps) {
  return (
    <div className="flex flex-col">
      <span
        className={`${sizeClasses[size]} font-medium leading-none tracking-tight tabular-nums text-foreground`}
      >
        {value}
      </span>
      <span className="mt-3 text-sm text-foreground-meta">{label}</span>
    </div>
  );
}
