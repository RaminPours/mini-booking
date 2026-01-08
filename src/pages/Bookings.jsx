import { Link } from "react-router-dom";
import { loadBookings } from "../services/bookingStorage.js";

export default function Bookings() {
  const bookings = loadBookings();

  return (
    <div>
      <h2>Afspraken</h2>

      {bookings.length === 0 ? (
        <p>Nog geen afspraken? <Link to="/new">Maak hier een afspraak!</Link></p>
      ) : (
        <ul style={{ paddingLeft: 18 }}>
          {bookings.map((b) => (
            <li key={b.id} style={{ marginBottom: 6 }}>
              <Link to={`/bookings/${b.id}`}>
                {b.date} {b.startTime} — {b.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
