import React, { useState } from "react";
import { todayISO } from "../utils/format";

const empty = {
  title: "",
  imageUrl: "",
  date: todayISO(),
  time: "",
  location: "",
  notes: "",
};

const EventForm = ({ onAdd }) => {
  const [form, setForm] = useState(empty);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const newEvent = {
      id: crypto.randomUUID(),
      ...form,
      done: false,
      createdAt: Date.now(),
    };
    onAdd(newEvent);
    setForm(empty);
  };

  return (
    <form className="panel grid" onSubmit={submit}>
      <h3 style={{ margin: 0 }}>Add Event / Movie</h3>
      <div className="row">
        <div>
          <label>Movie / Event Title</label>
          <input
            className="input"
            name="title"
            placeholder="e.g., Dune: Part Two"
            value={form.title}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Poster Image URL (optional)</label>
          <input
            className="input"
            name="imageUrl"
            placeholder="https://…/poster.jpg"
            value={form.imageUrl}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="row">
        <div>
          <label>Date</label>
          <input
            className="input"
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Time</label>
          <input
            className="input"
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="row">
        <div>
          <label>Location (optional)</label>
          <input
            className="input"
            name="location"
            placeholder="Home, Theater, Online…"
            value={form.location}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Notes</label>
          <input
            className="input"
            name="notes"
            placeholder="Snacks? Who's invited?"
            value={form.notes}
            onChange={handleChange}
          />
        </div>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <button className="btn" type="submit">Add</button>
      </div>
    </form>
  );
};

export default EventForm;
