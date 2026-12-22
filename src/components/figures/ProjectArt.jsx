/*
  The preview for each project. All share one 480 by 270 frame and one way of drawing:
  thin grey lines, small labels, and amber on the single thing that matters.
  Each shows how that project works, from its own data. Where a count or spacing is only
  there to make the drawing read, the case study caption says so.
*/
const INK = 'var(--ink)';
const GREY = 'var(--control)';
const SOFT = 'var(--muted)';
const AMBER = 'var(--accent)';

function Frame({ label, children }) {
  return (
    <svg viewBox="0 0 480 270" role="img" aria-label={label} className="block h-full w-full" fontSize="15" fontFamily="inherit" fill="none" strokeLinecap="round">
      {children}
    </svg>
  );
}

function Label({ x, y, anchor = 'middle', color = SOFT, strong = false, children }) {
  return <text x={x} y={y} textAnchor={anchor} fill={color} fontWeight={strong ? 600 : 400}>{children}</text>;
}

const curve = (ax, ay, bx, by) => `M${ax} ${ay}C${(ax + bx) / 2} ${ay} ${(ax + bx) / 2} ${by} ${bx} ${by}`;

/** One regulation splits into requirements; the uncovered one becomes work. */
function Compliance() {
  const rows = [48, 76, 104, 132, 160, 188];
  const gap = rows[3];
  const work = [['Epic', gap - 50], ['User story', gap], ['Task', gap + 50]];
  return (
    <Frame label="A regulation splits into requirements. The one with a control gap becomes an epic, a user story and a task.">
      {rows.map((y) => y !== gap && (
        <g key={y}>
          <path d={curve(44, 118, 184, y)} stroke={GREY} strokeWidth="1.5" />
          <circle cx="184" cy={y} r="4" fill={GREY} />
        </g>
      ))}
      <path d={`${curve(44, 118, 184, gap)}H270`} stroke={AMBER} strokeWidth="2.5" />
      {work.map(([name, y]) => (
        <g key={name}>
          <path d={curve(270, gap, 356, y)} stroke={AMBER} strokeWidth="2.5" />
          <Label x="368" y={y + 5} anchor="start" color={INK}>{name}</Label>
        </g>
      ))}
      <circle cx="44" cy="118" r="6" fill={INK} />
      <circle cx="270" cy={gap} r="7" fill={AMBER} />
      <Label x="270" y={gap - 18} color={AMBER} strong>Gap</Label>
      <Label x="44" y="236" anchor="start">Regulation</Label>
      <Label x="184" y="236">Requirements</Label>
      <Label x="436" y="236" anchor="end">Azure DevOps</Label>
    </Frame>
  );
}

/** The attack path the team rebuilt, one step up at a time. */
function Incident() {
  const steps = ['Initial access', 'Lateral movement', 'Privilege escalation', 'Exfiltration'];
  const at = (index) => ({ x: 48 + index * 98, y: 196 - index * 44 });
  return (
    <Frame label="The attack path: initial access, lateral movement, privilege escalation, exfiltration.">
      {steps.slice(1).map((name, index) => {
        const from = at(index);
        const to = at(index + 1);
        return <path key={name} d={`M${from.x} ${from.y}H${to.x}V${to.y}`} stroke={GREY} strokeWidth="1.5" />;
      })}
      <path d={`M${at(3).x} ${at(3).y}H432`} stroke={AMBER} strokeWidth="2.5" />
      {steps.map((name, index) => {
        const { x, y } = at(index);
        const last = index === steps.length - 1;
        return (
          <g key={name}>
            <circle cx={x} cy={y} r={last ? 7 : 5} fill={last ? AMBER : INK} />
            <Label x={index === 0 ? x - 4 : x + 11} y={y + 25} anchor="start" color={last ? AMBER : INK} strong={last}>{name}</Label>
          </g>
        );
      })}
    </Frame>
  );
}

/** CVSS score of each finding, out of 10. */
function Findings({ figure }) {
  return (
    <Frame label={figure.rows.map((row) => `${row.label} ${row.value}`).join(', ')}>
      {figure.rows.map((row, index) => {
        const y = 62 + index * 50;
        return (
          <g key={row.label}>
            <Label x="44" y={y} anchor="start" color={INK}>{row.label}</Label>
            <Label x="436" y={y} anchor="end" color={index === 0 ? AMBER : INK} strong>{row.value}</Label>
            <path d={`M44 ${y + 14}H436`} stroke="var(--line)" strokeWidth="4" strokeLinecap="butt" />
            <path d={`M44 ${y + 14}H${44 + (392 * row.value) / figure.max}`} stroke={index === 0 ? AMBER : GREY} strokeWidth="4" strokeLinecap="butt" />
          </g>
        );
      })}
    </Frame>
  );
}

// Risk counts read off the live HomeSphere tool, critical impact at the top, remote
// likelihood on the left. They add up to its 15 risks; 11 fall outside the appetite line.
const RISKS = [
  [0, 1, 0, 0, 0],
  [1, 5, 0, 0, 0],
  [0, 1, 4, 0, 0],
  [0, 0, 2, 1, 0],
  [0, 0, 0, 0, 0],
];
const APPETITE = [1, 1, 2, 3, 5]; // first column of each row outside the line

function Risks() {
  const [left, top, w, h] = [100, 32, 60, 38];
  const X = (column) => left + column * w;
  const Y = (row) => top + row * h;
  return (
    <Frame label="15 risks on a five by five grid of impact and likelihood, 11 of them outside the risk appetite.">
      {RISKS.flatMap((row, y) => row.map((count, x) => {
        const outside = x >= APPETITE[y];
        return (
          <g key={`${x}-${y}`}>
            <rect x={X(x) + 1.5} y={Y(y) + 1.5} width={w - 3} height={h - 3} fill={count && outside ? AMBER : 'var(--wash)'} />
            {count > 0 && <Label x={X(x + 0.5)} y={Y(y + 0.5) + 5} color={outside ? 'var(--accent-ink)' : INK} strong>{count}</Label>}
          </g>
        );
      }))}
      <path d={`M${X(1)} ${Y(0)}V${Y(2)}H${X(2)}V${Y(3)}H${X(3)}V${Y(4)}H${X(5)}V${Y(0)}Z`} stroke={INK} strokeWidth="1.5" strokeDasharray="5 5" strokeLinecap="butt" />
      <Label x={X(2.5)} y={Y(5) + 25}>Likelihood</Label>
      <text transform={`translate(${left - 18} ${Y(2.5)}) rotate(-90)`} textAnchor="middle" fill={SOFT}>Impact</text>
    </Frame>
  );
}

/** The real practice chart, shown whole. */
function Chart() {
  return (
    <span className="flex h-full items-center justify-center p-[7%]">
      <img src="/screenshots/practice-chart.png" alt="" width="1408" height="720" loading="lazy" className="h-auto w-full" />
    </span>
  );
}

/** An exam saved partway and picked up again. */
function Exam() {
  const total = 24;
  const saved = 14;
  const x = (index) => 44 + index * (392 / (total - 1));
  return (
    <Frame label="An exam saved partway through and resumed from the same question.">
      {Array.from({ length: total }, (_, index) => (
        <path
          key={index}
          d={`M${x(index)} ${index === saved ? 92 : 112}V${index === saved ? 178 : 158}`}
          stroke={index === saved ? AMBER : index < saved ? INK : GREY}
          strokeOpacity={index > saved ? 0.55 : 1}
          strokeWidth={index === saved ? 3.5 : 2.5}
        />
      ))}
      <Label x="44" y="78" anchor="start">Start</Label>
      <Label x={x(saved)} y="78" color={AMBER} strong>Saved here</Label>
      <Label x="436" y="78" anchor="end">Finish</Label>
      <Label x={x(saved)} y="204" color={INK}>Resume any time</Label>
    </Frame>
  );
}

/** What a request passes before it reaches a student's record. */
function Gates() {
  const gates = [['Login', 118], ['Role', 206], ['Validation', 294]];
  return (
    <Frame label="A request passes login, role and validation checks before it reaches the record.">
      <path d="M44 135H400" stroke={GREY} strokeWidth="1.5" />
      <circle cx="44" cy="135" r="5" fill={INK} />
      <Label x="44" y="206" anchor="start">Request</Label>
      {gates.map(([name, x]) => (
        <g key={name}>
          <path d={`M${x} 88V123M${x} 147V182`} stroke={INK} strokeWidth="2.5" />
          <Label x={x} y="72" color={INK}>{name}</Label>
        </g>
      ))}
      <rect x="382" y="108" width="54" height="54" fill={AMBER} />
      <path d="M394 126H424M394 135H424M394 144H412" stroke="var(--accent-ink)" strokeWidth="2.5" />
      <Label x="436" y="206" anchor="end" color={AMBER} strong>Record</Label>
    </Frame>
  );
}

/** Five failed logons inside a minute raise the alert. */
function Logons({ figure }) {
  const times = [6, 17, 25, 38, 47];
  const x = (second) => 44 + (392 * second) / 60;
  return (
    <Frame label="Five failed logons inside 60 seconds raise a brute-force alert.">
      <path d="M44 176H436M44 170V182M436 170V182" stroke={GREY} strokeWidth="1.5" />
      <Label x="44" y="206" anchor="start">0 s</Label>
      <Label x="436" y="206" anchor="end">60 s</Label>
      {times.map((second, index) => {
        const last = index === times.length - 1;
        return (
          <g key={second}>
            <path d={`M${x(second)} 176V${last ? 98 : 134}`} stroke={last ? AMBER : INK} strokeWidth={last ? 3.5 : 2.5} />
            <Label x={x(second)} y={last ? 84 : 122} color={last ? AMBER : SOFT} strong={last}>{last ? 'Alert' : figure.eventId}</Label>
          </g>
        );
      })}
    </Frame>
  );
}

const ART = {
  'compliance-copilot': Compliance,
  'zero-day-response': Incident,
  pentest: Findings,
  'homesphere-erm': Risks,
  'trading-simulator': Chart,
  'security-plus-portal': Exam,
  'student-data-system': Gates,
  'windows-monitoring': Logons,
};

export default function ProjectArt({ project }) {
  const Art = ART[project.id];
  // A new project can go live before its picture is drawn.
  return Art ? <Art figure={project.figure} /> : null;
}
