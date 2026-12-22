/*
  What the compliance workflow does with one regulation: requirements that are already
  covered stop there, and a gap becomes work in Azure DevOps. The number of branches is
  illustrative; the steps and the work item types are the real ones.
*/
const REQUIREMENTS = 6;
const GAP = 3;
const WORK = ['Epic', 'User story', 'Remediation task'];

const LAYOUTS = {
  wide: { w: 760, h: 224, x0: 30, fan: 150, reqX: 300, gapX: 440, outX: 570, font: 16 },
  narrow: { w: 344, h: 224, x0: 16, fan: 16, reqX: 76, gapX: 134, outX: 176, font: 15 },
};

function Tree({ layout, className }) {
  const { w, h, x0, fan, reqX, gapX, outX, font } = LAYOUTS[layout];
  const mid = h / 2;
  const top = 34;
  const step = (h - 2 * top) / (REQUIREMENTS - 1);
  const reqY = (index) => top + index * step;
  const gapY = reqY(GAP);
  const outY = (index) => gapY + (index - 1) * 52;
  const curve = (ax, ay, bx, by) => `M${ax} ${ay}C${(ax + bx) / 2} ${ay} ${(ax + bx) / 2} ${by} ${bx} ${by}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} fontSize={font} fontFamily="inherit" role="img" aria-label="A regulation splits into requirements; the one with a control gap becomes an epic, a user story and a remediation task">
      {Array.from({ length: REQUIREMENTS }, (_, index) => (
        <g key={index} fill="none" stroke={index === GAP ? 'var(--accent)' : 'var(--control)'} strokeWidth={index === GAP ? 3 : 1.5}>
          <path d={curve(fan, mid, reqX, reqY(index))} />
          {index !== GAP && <circle cx={reqX + 4} cy={reqY(index)} r="4" fill="var(--control)" stroke="none" />}
        </g>
      ))}
      <g fill="none" stroke="var(--accent)" strokeWidth="3">
        <path d={`M${reqX} ${gapY}H${gapX}`} />
        {WORK.map((label, index) => <path key={label} d={curve(gapX, gapY, outX, outY(index))} />)}
      </g>
      <circle cx={gapX} cy={gapY} r="8" fill="var(--accent)" />
      {layout === 'wide' && (
        <>
          <text x={x0} y={mid - 3} fill="var(--ink)" fontWeight="600">EU</text>
          <text x={x0} y={mid + 17} fill="var(--ink)" fontWeight="600">regulation</text>
          <text x={reqX + 18} y={reqY(0) + 5} fill="var(--muted)">Covered</text>
          <text x={gapX - 22} y={gapY - 18} fill="var(--accent)" fontWeight="700" textAnchor="end">Control gap</text>
        </>
      )}
      {layout === 'narrow' && <text x={gapX} y={gapY + 30} fill="var(--accent)" fontWeight="700" textAnchor="end">Gap</text>}
      {WORK.map((label, index) => (
        <text key={label} x={outX + 10} y={outY(index) + 6} fill="var(--ink)" fontWeight="600">{label}</text>
      ))}
    </svg>
  );
}

export default function GapTree() {
  return (
    <>
      <Tree layout="narrow" className="h-full w-full sm:hidden" />
      <Tree layout="wide" className="hidden h-full w-full sm:block" />
    </>
  );
}
