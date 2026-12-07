import { useState } from "react";
import { createReservation } from "../api/api";
import { EVENT_TYPES } from "../config";
import { useNotify } from "../context/NotificationContext";
import { formatDate, todayISO } from "../utils/format";

function Reservations() {
  const notify = useNotify();
  const [booking, setBooking] = useState(null);
  const [form, setForm] = useState({
    name: "", phone: "", date: "", time: "", partySize: 2, eventType: "none",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const result = await createReservation(form);
    setBooking(result);
    notify("Reservation received!");
  }

  if (booking) {
    return (
      <div>
        <h1>Thank you, {booking.name}!</h1>
        <p>Table for {booking.partySize} on {formatDate(booking.date)} at {booking.time}.</p>
        <p>Status: {booking.status}</p>
        {booking.status === "pending" && <p>We will confirm your event soon.</p>}
        <button onClick={() => setBooking(null)}>Make another booking</button>
      </div>
    );
  }

  return (
    <div>
      <h1>Book a table</h1>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
        <input name="date" type="date" min={todayISO()} value={form.date} onChange={handleChange} required />
        <input name="time" type="time" value={form.time} onChange={handleChange} required />
        <input name="partySize" type="number" min="1" max="12" value={form.partySize} onChange={handleChange} required />
        <select name="eventType" value={form.eventType} onChange={handleChange}>
          {EVENT_TYPES.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
        <button type="submit">Book</button>
      </form>
    </div>
  );
}

export default Reservations;