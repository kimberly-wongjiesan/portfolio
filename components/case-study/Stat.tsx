interface StatProps {
  value: string;
  label: string;
}

export default function Stat({ value, label }: StatProps) {
  return (
    <div className="flex flex-col">
      <span className="text-5xl font-medium leading-none tracking-tight tabular-nums text-foreground md:text-7xl">
        {value}
      </span>
      <span className="mt-3 text-sm text-foreground-meta">{label}</span>
    </div>
  );
}
