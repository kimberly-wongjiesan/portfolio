interface FunnelMetric {
  value: number;
  label: string;
}

interface FunnelImprovementProps {
  before: FunnelMetric;
  after: FunnelMetric;
  metric: string;
  delta: string;
}

interface FunnelRowProps {
  value: number;
  label: string;
  fillClass: string;
}

function FunnelRow({ value, label, fillClass }: FunnelRowProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
      <span className="text-sm text-neutral-500 sm:w-28 sm:shrink-0">
        {label}
      </span>
      <div className="flex flex-1 items-center gap-3">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-neutral-100">
          <div
            className={`h-full rounded-full ${fillClass}`}
            style={{ width: `${clamped}%` }}
          />
        </div>
        <span className="w-12 shrink-0 text-right text-base font-medium tabular-nums text-neutral-900">
          {value}%
        </span>
      </div>
    </div>
  );
}

export default function FunnelImprovement({
  before,
  after,
  metric,
  delta,
}: FunnelImprovementProps) {
  return (
    <div className="my-8 rounded-lg border border-neutral-200 bg-white p-6">
      <div className="space-y-4">
        <FunnelRow
          value={before.value}
          label={before.label}
          fillClass="bg-neutral-300"
        />
        <FunnelRow
          value={after.value}
          label={after.label}
          fillClass="bg-sage-500"
        />
      </div>
      <div className="mt-5 flex items-center justify-between gap-4 border-t border-neutral-200 pt-4">
        <span className="text-sm text-neutral-600">{metric}</span>
        <span className="rounded-full bg-sage-50 px-2.5 py-0.5 text-xs font-medium tabular-nums text-sage-700">
          {delta}
        </span>
      </div>
    </div>
  );
}
