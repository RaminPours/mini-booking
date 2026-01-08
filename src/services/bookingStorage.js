const KEY = "mini_booking_appointments_v1";

export function loadBookings() {
  try {
    const saveBookings = localStorage.getItem(KEY);
    return saveBookings ? JSON.parse(saveBookings) : [];
  } catch {
    return [];
  }
}

// opslaat de afspraken in localStorage
export function saveBookings(bookings) {
  localStorage.setItem(KEY, JSON.stringify(bookings));
}

// voegt een nieuwe afspraak toe
export function addBooking(booking) {
  const bookings = loadBookings();
  const next = [...bookings, booking];
  saveBookings(next);
  return next;
}

// haalt een afspraak op basis van id
export function getBookingById(id) {
  const bookings = loadBookings();
  return bookings.find((b) => b.id === id) ?? null;
}

// verwijdert een afspraak op basis van id
export function deleteBooking(id) {
  const bookings = loadBookings();
  const next = bookings.filter((b) => b.id !== id);
  saveBookings(next);
  return next;
}
