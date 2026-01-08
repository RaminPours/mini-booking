import { Link } from "react-router-dom";
import { generateSlots } from "../utils/slots.js";
import { loadBookings } from "../services/bookingStorage.js";


export default function Home() {
  const slots = generateSlots({ startHour: 9, endHour: 17, stepMinutes: 30 });
  const bookings = loadBookings();
  
  return (
    <div>
      
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <Link to="/new">+ Nieuwe afspraak</Link>
        <Link to="/bookings">Bekijk afspraken</Link>
      </div>

      <hr style={{ margin: "46px 0" }} />

      <h2>Tijdsloten (09:00–17:00)</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 7}}>
      {slots.map((t) => (
       <span key={t}>-{t}</span>
        ))}
      </div>

      <hr style={{ margin: "46px 0" }} />

      <h2>Huidige afspraken </h2>
      {bookings.length === 0 ? (
        <p>Nog geen afspraken.</p>
      ) : (
        <ul>
          {bookings.map((b) => (
            <li key={b.id}>
              {b.starttime} {b.date} ➡ {b.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
