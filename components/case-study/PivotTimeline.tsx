interface PivotStep {
  label: string;
  title: string;
  brief: string;
  accent?: boolean;
}

interface PivotTimelineProps {
  steps: PivotStep[];
}

function dotClass(accent?: boolean) {
  return `block h-2.5 w-2.5 shrink-0 rounded-full ${
    accent ? "bg-sage-500" : "bg-neutral-400"
  }`;
}

export default function PivotTimeline({ steps }: PivotTimelineProps) {
  return (
    <div className="my-8">
      {/* Mobile: vertical stack with left rail */}
      <ol className="space-y-6 sm:hidden">
        {steps.map((step, i) => (
          <li key={`${i}-${step.label}`} className="flex gap-4">
            <div className="flex flex-col items-center">
              <span aria-hidden="true" className={dotClass(step.accent)} />
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="mt-1 w-px flex-1 bg-neutral-300"
                />
              )}
            </div>
            <div className="flex-1 pb-2">
              <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                {step.label}
              </p>
              <p className="mt-1 text-base font-medium text-neutral-900">
                {step.title}
              </p>
              <p className="mt-1 text-sm text-neutral-600">{step.brief}</p>
            </div>
          </li>
        ))}
      </ol>

      {/* Desktop: horizontal columns, connector between dots */}
      <ol className="hidden sm:flex sm:items-start">
        {steps.map((step, i) => (
          <li key={`${i}-${step.label}`} className="flex-1">
            <p className="mb-3 pr-4 text-xs font-medium uppercase tracking-wider text-neutral-500">
              {step.label}
            </p>
            <div className="flex items-center">
              <span aria-hidden="true" className={dotClass(step.accent)} />
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-neutral-300"
                />
              )}
            </div>
            <p className="mt-3 pr-4 text-base font-medium text-neutral-900">
              {step.title}
            </p>
            <p className="mt-1 pr-4 text-sm text-neutral-600">{step.brief}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
