/** Who can do what in an app. */
export default function AccessFigure({ rows }) {
  return (
    <dl className="space-y-4">
      {rows.map((row) => (
        <div key={row.who}>
          <dt className="font-display text-xl font-bold leading-tight text-accent">{row.who}</dt>
          <dd className="mt-0.5 leading-snug">{row.can}</dd>
        </div>
      ))}
    </dl>
  );
}
