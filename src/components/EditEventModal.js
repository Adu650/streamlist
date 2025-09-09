import React, { useEffect, useState } from "react";

const fieldStyle = { display: "grid", gap: 6 };

export default function EditEventModal({ open, initial, onSave, onClose }) {
  const [form, setForm] = useState(initial || {});

  useEffect(() => {
    if (open) setForm(initial || {});
  }, [open, initial]);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((s) => ({ ...s, [name]: type === "checkbox" ? checked : value }));
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.title?.trim()) return;
    onSave(form);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.45)",
        display: "grid",
        placeItems: "center",
        zIndex: 1000,
        padding: 16,
      }}
      onClick={onClose}
    >
      <form
        className="panel"
        style={{ width: "min(680px, 100%)", display: "grid", gap: 12 }}
        onClick={(e) => e.stopPropagation()}
        onSubmit={submit}
      >
        <h3 style={{ margin: 0 }}>Edit Event</h3>

        <div className="row">
          <div style={fieldStyle}>
            <label>Title</label>
            <input
              className="input"
              name="title"
              value={form.title || ""}
              onChange={handleChange}
              required
            />
          </div>

          <div style={fieldStyle}>
            <label>Poster Image URL</label>
            <input
              className="input"
              name="imageUrl"
              placeholder="https://…/poster.jpg"
              value={form.imageUrl || ""}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="row">
          <div style={fieldStyle}>
            <label>Date</label>
            <input
              className="input"
              type="date"
              name="date"
              value={form.date || ""}
              onChange={handleChange}
            />
          </div>

          <div style={fieldStyle}>
            <label>Time</label>
            <input
              className="input"
              type="time"
              name="time"
              value={form.time || ""}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="row">
          <div style={fieldStyle}>
            <label>Location</label>
            <input
              className="input"
              name="location"
              placeholder="Home, Theater, Online…"
              value={form.location || ""}
              onChange={handleChange}
            />
          </div>

          <div style={fieldStyle}>
            <label>Notes</label>
            <input
              className="input"
              name="notes"
              placeholder="Snacks? Who's invited?"
              value={form.notes || ""}
              onChange={handleChange}
            />
          </div>
        </div>

        <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <input
            type="checkbox"
            name="done"
            checked={!!form.done}
            onChange={handleChange}
          />
          Mark as done
        </label>

        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <button type="button" className="btn ghost" onClick={onClose}>
            Cancel
          </button>
          <button className="btn" type="submit">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
