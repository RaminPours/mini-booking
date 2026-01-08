import { Link, useParams, useNavigate } from "react-router-dom";
import { getBookingById, deleteBooking } from "../services/bookingStorage.js";


export default function BookingDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const booking = getBookingById(id);

  if (!booking) {
    return (
      <div>
        <p>Afspraak niet gevonden.</p>
        <Link to="/bookings">Terug naar afspraken</Link>
      </div>
    );
  }

  function handleDelete() {
    const confirmed = window.confirm(
      "Weet je zeker dat je deze afspraak wilt verwijderen?"
    );

    if (!confirmed) return;

    deleteBooking(booking.id);
    navigate("/bookings");
  }

  return (
    <div>
      <h2>Afspraak</h2>

      <div
        style={{
          border: "2px solid #ddd",
          borderRadius: 12,
          padding: 12,
          maxWidth: 520,
        }}
      >
        <p style={{ margin: "0 0 16px" }}>
          <b>Titel:</b> {booking.title}
        </p>
        <p style={{ margin: "0 0 16px" }}>
          <b>Datum:</b> {booking.date}
        </p>
        <p style={{ margin: "0 0 16px" }}>
          <b>Tijd:</b> {booking.startTime}
        </p>
        {booking.notes && (
          <p style={{ margin: 0 }}>
            <b>Notities:</b> {booking.notes}
          </p>
        )}
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
        <Link to="/bookings">← Terug</Link>

        <button
          onClick={handleDelete}
          style={{
            background: "",
            color: "black",
            padding: "8px 14px",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          Afspraak verwijderen
        </button>
      </div>
    </div>
  );
}
