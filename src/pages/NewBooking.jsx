import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateSlots } from "../utils/slots.js";
import { addBooking, loadBookings } from "../services/bookingStorage.js";

function isConflict(existing, next) {
  // Zelfde datum + zelfde startTime is conflict (simpel begin)
  return existing.some((b) => b.date === next.date && b.startTime === next.startTime);
}

export default function NewBooking() {
  const navigate = useNavigate();
  const slots = useMemo(() => generateSlots({ startHour: 9, endHour: 17, stepMinutes: 30 }), []);

  const [title, setTitle] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10)); // YYYY-MM-DD
  const [startTime, setStartTime] = useState(slots[0]);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const trimmed = title.trim();
    if (!trimmed) {
      setError("Titel is verplicht.");
      return;
    }

    const booking = {
      id: crypto.randomUUID(),
      title: trimmed,
      date,
      startTime,
      endTime: "", // later
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    const existing = loadBookings();
    if (isConflict(existing, booking)) {
      setError("Dit tijdslot is al bezet. Kies een ander tijdstip.");
      return;
    }

    addBooking(booking);
    navigate(`/bookings/${booking.id}`);
  }

  return (
    <div>
      <h2>Nieuwe afspraak maken</h2>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 14, maxWidth: 320 }}>
        <label>
          <strong>Titel</strong>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ width: "100%", padding: 8, marginTop: 6 }}
            placeholder="Bijv. Intakegesprek"
          />
        </label>

        <label>
          <strong>Datum</strong>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{ width: "100%", padding: 8, marginTop: 6 }}
          />
        </label>

        <label>
          <strong>Tijdsblok</strong>
          <select
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            style={{ width: "100%", padding: 8, marginTop: 6 }}
          >
            {slots.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>

        <label>
          <strong>Notities</strong>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            style={{ width: "100%", padding: 8, marginTop: 6, minHeight: 90 }}
            placeholder="Bijv. klant wil 30 min, voorkeur ochtend"
          />
        </label>

        {error && (
          <p style={{ color: "crimson", margin: 0 }}>
            {error}
          </p>
        )}

        <button type="submit" style={{ padding: "10px 12px", cursor: "pointer", background: "#fff" }}>
          Opslaan
        </button>
      </form>
    </div>
  );
}
