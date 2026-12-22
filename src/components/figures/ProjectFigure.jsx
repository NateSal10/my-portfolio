import ProjectArt from './ProjectArt';

/** Horizontal bars on one shared scale; every value is printed beside its label. */
function BarsFigure({ rows, max }) {
  return (
    <ul className="space-y-5">
      {rows.map((row, index) => (
        <li key={row.label} className="leading-snug">
          <span className="flex items-baseline justify-between gap-3">
            <span>{row.label} <span className="text-muted">({row.note.toLowerCase()})</span></span>
            <span className="text-lg font-semibold tabular-nums">{row.value}</span>
          </span>
          <span aria-hidden="true" className={`mt-1.5 block h-3 ${index === 0 ? 'bg-accent' : 'bg-control'}`} style={{ width: `${(row.value / max) * 100}%` }} />
        </li>
      ))}
    </ul>
  );
}

/** Repeated events inside a time window, and the alert they raise. */
function ThresholdFigure({ eventId, count, windowLabel, resultLabel }) {
  return (
    <div>
      <p className="flex flex-wrap gap-x-5 leading-tight">
        {Array.from({ length: count }, (_, index) => (
          <span key={index} className={`code text-3xl md:text-4xl ${index === count - 1 ? 'text-accent' : 'text-muted'}`}>{eventId}</span>
        ))}
      </p>
      <p className="mt-3">{windowLabel}</p>
      <p className="mt-1 text-3xl font-semibold tracking-[-0.02em]">{resultLabel}</p>
    </div>
  );
}

/** ATT&CK IDs with what was observed. */
function TechniquesFigure({ rows }) {
  return (
    <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-3">
      {rows.map((row) => (
        <div key={row.code}>
          <dt className="code text-3xl leading-none">{row.code}</dt>
          <dd className="mt-2 font-semibold">{row.observed}</dd>
          <dd className="text-base leading-snug">{row.technique}</dd>
        </div>
      ))}
    </dl>
  );
}

function ListFigure({ items }) {
  return (
    <ul className="space-y-1.5 text-lg font-medium leading-snug">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

const FIGURES = {
  bars: BarsFigure,
  list: ListFigure,
  techniques: TechniquesFigure,
  threshold: ThresholdFigure,
};

const CAPTIONS = {
  'compliance-copilot': 'How one regulation moves through the workflow. The number of requirements is illustrative.',
  'zero-day-response': 'Three of the techniques we saw, by MITRE ATT&CK ID.',
  pentest: 'CVSS score of each finding, out of 10.',
  'homesphere-erm': 'The heatmap in the live tool.',
  'trading-simulator': 'Practice mode, with the session overlays on.',
  'security-plus-portal': 'Saving an exam and coming back to it. The number of questions is illustrative.',
  'student-data-system': 'The security controls in the app.',
  'windows-monitoring': 'The brute-force rule.',
};

/** The picture under a case study title: a chart from the project's data, or a capture of it. */
export default function ProjectFigure({ project, className = '' }) {
  const { figure, id } = project;
  const Figure = FIGURES[figure?.type];
  let content = null;
  if (!figure) content = <div className="aspect-video rounded-sm bg-sheet"><ProjectArt project={project} /></div>;
  else if (figure?.type === 'image') {
    content = <img src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} className="h-auto w-full" />;
  } else if (Figure) content = <div className="bg-sheet p-6 md:p-10"><Figure {...figure} /></div>;
  if (!content) return null;
  const width = figure?.type === 'image' ? 'max-w-[60rem]' : figure ? 'max-w-[52rem]' : 'max-w-[44rem]';
  return (
    <figure className={`${width} ${className}`}>
      {content}
      {CAPTIONS[id] && <figcaption className="mt-2 text-base text-muted">{CAPTIONS[id]}</figcaption>}
    </figure>
  );
}
