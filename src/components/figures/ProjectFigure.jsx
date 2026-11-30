import { ArrowDown } from 'lucide-react';

function FlowFigure({ steps }) {
  return (
    <ol>
      {steps.map((step, index) => (
        <li key={step} className="flex flex-col items-center">
          <span className="w-full rounded border border-control bg-paper px-3 py-2 text-center text-[0.9375rem] leading-snug">
            {step}
          </span>
          {index < steps.length - 1 && <ArrowDown size={16} aria-hidden="true" className="my-1 text-muted" />}
        </li>
      ))}
    </ol>
  );
}

/** Horizontal bars on one shared scale; every value is printed beside its label. */
function BarsFigure({ rows, max }) {
  return (
    <ul className="space-y-3">
      {rows.map((row) => (
        <li key={row.label} className="text-[0.9375rem] leading-snug">
          <span className="flex items-baseline justify-between gap-3">
            <span>{row.label}{row.note && <span className="text-muted"> ({row.note})</span>}</span>
            <span className="font-bold">{row.value}</span>
          </span>
          <span aria-hidden="true" className="mt-1.5 block h-2.5 border-l border-control">
            <span className="block h-full rounded-r bg-accent" style={{ width: `${(row.value / max) * 100}%` }} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Repeated events inside a time window, and the alert they raise. */
function ThresholdFigure({ eventId, count, windowLabel, resultLabel, resultNote }) {
  return (
    <div className="flex flex-col items-center text-center text-[0.9375rem] leading-snug">
      <ol aria-label={windowLabel} className="grid w-full gap-1.5" style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}>
        {Array.from({ length: count }, (_, index) => (
          <li key={index} className="rounded border border-control bg-paper py-2 font-mono text-sm tabular-nums">
            {eventId}
          </li>
        ))}
      </ol>
      <p className="mt-2 w-full border-t-2 border-control pt-2">{windowLabel}</p>
      <ArrowDown size={16} aria-hidden="true" className="my-2 text-muted" />
      <p className="text-lg font-bold">{resultLabel}</p>
      <p className="mt-1 text-muted">{resultNote}</p>
    </div>
  );
}

/** ATT&CK IDs with what was observed; stacked so it fits a narrow column. */
function TechniquesFigure({ rows }) {
  return (
    <dl className="text-[0.9375rem] leading-snug">
      {rows.map((row) => (
        <div key={row.code} className="border-t border-line py-3 first:border-t-0 first:pt-0 last:pb-0">
          <dt className="flex flex-wrap items-baseline gap-x-3">
            <span className="font-mono text-sm font-medium">{row.code}</span>
            <span className="font-bold">{row.observed}</span>
          </dt>
          <dd className="mt-1 text-muted">{row.technique}</dd>
        </div>
      ))}
    </dl>
  );
}

function ListFigure({ items }) {
  return (
    <ul className="text-[0.9375rem] leading-snug">
      {items.map((item) => (
        <li key={item} className="border-t border-line py-2.5 first:border-t-0 first:pt-0 last:pb-0">{item}</li>
      ))}
    </ul>
  );
}

function ImageFigure({ src, alt, width, height }) {
  return <img src={src} alt={alt} width={width} height={height} loading="lazy" className="h-auto w-full rounded" />;
}

const FIGURES = {
  flow: FlowFigure,
  bars: BarsFigure,
  threshold: ThresholdFigure,
  techniques: TechniquesFigure,
  list: ListFigure,
  image: ImageFigure,
};

/** A project's diagram, chart or capture, drawn from the project data. */
export default function ProjectFigure({ figure, className = '' }) {
  const Figure = FIGURES[figure?.type];
  if (!Figure) return null;
  return (
    <figure className={className}>
      <div className={`rounded border border-line bg-wash ${figure.type === 'image' ? 'p-1.5' : 'p-4'}`}>
        <Figure {...figure} />
      </div>
      <figcaption className="mt-2 text-sm text-muted">{figure.caption}</figcaption>
    </figure>
  );
}
