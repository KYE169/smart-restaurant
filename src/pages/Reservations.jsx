import { useEffect, useState } from "react";
import { createReservation, getReservations, cancelReservation, getMenu } from "../api/api";
import { EVENT_TYPES } from "../config";
import { useNotify } from "../context/NotificationContext";
import { formatDate, todayISO } from "../utils/format";

const emptyForm = { date: "", time: "", guests: 2, type: "regular", dish: "" };

function Reservations() {
  const notify = useNotify();
  const [form, setForm] = useState(emptyForm);
  const [bookings, setBookings] = useState([]);
  const [mains, setMains] = useState([]);
  const isEvent = form.type !== "regular";

  function showError(err) {
    notify(err.message, "error");
  }

  function loadBookings() {
    getReservations().then(setBookings).catch(showError);
  }

  useEffect(() => {
    getMenu().then((menu) => setMains(menu.filter((m) => m.category === "mains"))).catch(showError);
    loadBookings();
    const timer = setInterval(loadBookings, 5000);
    return () => clearInterval(timer);
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const result = await createReservation({
        date: form.date,
        time: form.time,
        guests: Number(form.guests),
        type: form.type,
        notes: isEvent ? `Menu: ${form.dish}` : "",
      });
      notify(`Booking #${result.id} is ${result.status}`);
      setForm(emptyForm);
      loadBookings();
    } catch (err) {
      showError(err);
    }
  }

  function handleCancel(id) {
    cancelReservation(id).then(loadBookings).catch(showError);
  }

  return (
    <div>
      <h1>Book a table</h1>
      <p>Open Tuesday to Sunday, bookings from 11:00 to 21:00.</p>
      <form onSubmit={handleSubmit}>
        <input name="date" type="date" min={todayISO()} value={form.date} onChange={handleChange} required />
        <input name="time" type="time" value={form.time} onChange={handleChange} required />
        <input name="guests" type="number" min="1" max="12" value={form.guests} onChange={handleChange} required />
        <select name="type" value={form.type} onChange={handleChange}>
          {EVENT_TYPES.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
        {isEvent && (
          <select name="dish" value={form.dish} onChange={handleChange} required>
            <option value="">Choose the event menu</option>
            {mains.map((m) => (
              <option key={m.id} value={m.name}>{m.name}</option>
            ))}
          </select>
        )}
        <button type="submit">Book</button>
      </form>

      <h2>My bookings</h2>
      {bookings.length === 0 && <p>No bookings yet.</p>}
      <ul>
        {bookings.map((b) => (
          <li key={b.id}>
            {formatDate(b.date)} at {b.time.slice(0, 5)}, {b.guests} guests ({b.type}) {b.notes}: {b.status}{" "}
            {b.status !== "cancelled" && <button onClick={() => handleCancel(b.id)}>Cancel</button>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Reservations;