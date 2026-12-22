/** The Windows events a monitoring project watches, and the thresholds that raise an alert. */
export default function Watchlist({ watchlist }) {
  return (
    <div className="max-w-[40rem]">
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">{watchlist.caption}</caption>
        <thead>
          <tr className="border-b border-control">
            <th scope="col" className="w-36 py-2 pr-4 font-semibold text-muted">Event ID</th>
            <th scope="col" className="py-2 font-semibold text-muted">What it records</th>
          </tr>
        </thead>
        <tbody>
          {watchlist.events.map((event) => (
            <tr key={event.id} className="border-b border-line">
              <th scope="row" className="py-2 pr-4 align-top code text-lg leading-snug">{event.id}</th>
              <td className="py-2">{event.meaning}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="mt-4 space-y-1">
        {watchlist.alerts.map((alert) => <li key={alert}>{alert}</li>)}
      </ul>
    </div>
  );
}
