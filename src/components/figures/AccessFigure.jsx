/** Who can do what in an app. */
export default function AccessFigure({ rows }) {
  return (
    <dl className="space-y-4">
      {rows.map((row) => (
        <div key={row.who}>
          <dt className="text-lg font-semibold leading-tight">{row.who}</dt>
          <dd className="mt-0.5 leading-snug">{row.can}</dd>
        </div>
      ))}
    </dl>
  );
}
