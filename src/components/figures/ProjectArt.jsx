import AccessFigure from './AccessFigure';
import GapTree from './GapTree';
import RiskGrid from './RiskGrid';

/*
  The picture on each project tile. Each one is drawn from that project's own data
  or is a capture of the real tool. The tile's text says the same thing in words,
  so the pictures are hidden from screen readers.
*/

function Techniques({ rows }) {
  return (
    <div className="flex h-full flex-col justify-center gap-3 px-6">
      {rows.map((row) => (
        <p key={row.code} className="leading-none">
          <span className="code block text-[1.625rem] text-accent">{row.code}</span>
          <span className="mt-1 block text-base">{row.observed}</span>
        </p>
      ))}
    </div>
  );
}

function Scores({ rows, max }) {
  return (
    <div className="flex h-full flex-col justify-center gap-3.5 px-6">
      {rows.map((row, index) => (
        <div key={row.label} className="text-base leading-none">
          <div className="flex justify-between gap-3">
            <span>{row.label}</span>
            <span className="font-bold tabular-nums">{row.value}</span>
          </div>
          <div className={`mt-1.5 h-2 ${index === 0 ? 'bg-accent' : 'bg-control'}`} style={{ width: `${(row.value / max) * 100}%` }} />
        </div>
      ))}
    </div>
  );
}

function Controls({ items }) {
  return (
    <div className="flex h-full flex-col justify-center gap-1.5 px-6 font-display text-lg font-semibold leading-snug">
      {items.map((item) => <p key={item}>{item}</p>)}
    </div>
  );
}

function Threshold({ eventId, count, resultLabel }) {
  return (
    <div className="flex h-full flex-col justify-center px-6">
      <div className="flex justify-between leading-none">
        {Array.from({ length: count }, (_, index) => (
          <span key={index} className={`code text-[clamp(1.125rem,1.7vw,1.375rem)] ${index === count - 1 ? 'text-accent' : 'text-muted'}`}>{eventId}</span>
        ))}
      </div>
      <p className="mt-4 font-display text-2xl font-bold text-accent">{resultLabel}</p>
    </div>
  );
}

const ART = {
  'compliance-copilot': () => <GapTree />,
  'zero-day-response': ({ figure }) => <Techniques {...figure} />,
  pentest: ({ figure }) => <Scores {...figure} />,
  'homesphere-erm': () => <RiskGrid className="mx-auto h-full py-4" />,
  'trading-simulator': () => (
    <img src="/screenshots/practice-chart.png" alt="" width="1408" height="720" loading="lazy" className="h-full w-full object-cover object-right" />
  ),
  'security-plus-portal': ({ figure }) => <div className="flex h-full items-center px-6"><AccessFigure rows={figure.rows} /></div>,
  'student-data-system': ({ figure }) => <Controls {...figure} />,
  'windows-monitoring': ({ figure }) => <Threshold {...figure} />,
};

export default function ProjectArt({ project }) {
  const Art = ART[project.id];
  // A new project can go live before its picture is drawn.
  return Art ? <Art figure={project.figure} /> : null;
}
