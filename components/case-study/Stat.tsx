interface StatProps {
  value: string;
  label: string;
  /**
   * `lg` (default) for inline single-stat callouts inside MDX bodies.
   * `md` for the hero 3-up row — bigger, semibold, with subtle sage hover.
   */
  size?: "lg" | "md";
}

const sizeConfig = {
  lg: { sizeClass: "text-5xl md:text-7xl", weightClass: "font-medium" },
  md: { sizeClass: "text-5xl md:text-6xl", weightClass: "font-semibold" },
} as const;

export default function Stat({ value, label, size = "lg" }: StatProps) {
  const { sizeClass, weightClass } = sizeConfig[size];
  const isHero = size === "md";

  return (
    <div className={isHero ? "group flex flex-col" : "flex flex-col"}>
      <span
        className={`${sizeClass} ${weightClass} leading-none tracking-tight tabular-nums text-foreground${
          isHero ? " transition-colors group-hover:text-sage-700" : ""
        }`}
      >
        {value}
      </span>
      <span className="mt-2 text-sm text-neutral-500">{label}</span>
    </div>
  );
}
