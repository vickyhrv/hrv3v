import { LocalTime } from '@hrv/core/ui'
import { hubs } from '../content'

export function HubTable() {
  return (
    <table className="hub-table">
      <caption className="sr-only">HRV Pharma hubs and local time</caption>
      <thead>
        <tr>
          <th scope="col">Hub</th>
          <th scope="col">Role</th>
          <th scope="col">Coordinates</th>
          <th scope="col">Local time</th>
        </tr>
      </thead>
      <tbody>
        {hubs.map((o) => (
          <tr key={o.city}>
            <th scope="row">{o.city}</th>
            <td>{o.role}</td>
            <td className="mono">{o.coords}</td>
            <td className="mono time">
              <LocalTime tz={o.tz} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
