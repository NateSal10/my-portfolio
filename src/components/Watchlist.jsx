/** The Windows events a monitoring project watches, and the thresholds that raise an alert. */
export default function Watchlist({ watchlist, className = 'mt-5 max-w-[34rem]' }) {
  return (
    <div className={className}>
      <table className="w-full border-collapse text-left text-[0.9375rem]">
        <caption className="pb-2 text-left font-medium">{watchlist.caption}</caption>
        <thead>
          <tr className="border-b border-control">
            <th scope="col" className="w-32 py-2 pr-4 font-medium text-muted">Event ID</th>
            <th scope="col" className="py-2 font-medium text-muted">What it records</th>
          </tr>
        </thead>
        <tbody>
          {watchlist.events.map((event) => (
            <tr key={event.id} className="border-b border-line">
              <th scope="row" className="py-2 pr-4 align-top font-mono text-sm font-medium tabular-nums">{event.id}</th>
              <td className="py-2">{event.meaning}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="mt-3 space-y-1 text-[0.9375rem]">
        {watchlist.alerts.map((alert) => <li key={alert}>{alert}</li>)}
      </ul>
    </div>
  );
}
