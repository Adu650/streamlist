import React from "react";
import EventCardFallback from "./EventCardFallback";
import { clamp } from "../utils/format";
import EditEventModal from "./EditEventModal";

const Poster = ({ title, imageUrl }) => {
  const [ok, setOk] = React.useState(Boolean(imageUrl));
  React.useEffect(() => setOk(Boolean(imageUrl)), [imageUrl]);
  return ok ? (
    <img
      src={imageUrl}
      alt={`${title} poster`}
      onError={() => setOk(false)}
      style={{
        width: "100%",
        height: 160,
        objectFit: "cover",
        borderRadius: 12,
        border: "1px solid var(--border)",
      }}
    />
  ) : (
    <EventCardFallback title={title} />
  );
};

const EventList = ({ items, onToggle, onRemove, onEdit, readonly = false }) => {
  const [editing, setEditing] = React.useState(null); // holds the event being edited

  if (!items?.length) {
    return <div className="panel center muted">No items yet.</div>;
  }

  const openEdit = (ev) => setEditing(ev);
  const closeEdit = () => setEditing(null);

  const handleSave = (updated) => {
    // call parent to persist; we pass only changed fields + id
    onEdit?.(updated.id, updated);
    closeEdit();
  };

  return (
    <>
      <div className="grid cards">
        {items.map((ev) => (
          <article key={ev.id} className="panel" style={{ display: "grid", gap: 10 }}>
            <Poster title={ev.title} imageUrl={ev.imageUrl} />
            <div style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "space-between" }}>
              <h3 style={{ margin: 0 }}>{clamp(ev.title, 64)}</h3>
              <span className="badge">{ev.done ? "Done" : "Planned"}</span>
            </div>
            <div className="muted" style={{ fontSize: 14 }}>
              {ev.date || "Date TBA"} {ev.time ? `• ${ev.time}` : ""} {ev.location ? `• ${ev.location}` : ""}
            </div>
            {ev.notes ? <div style={{ fontSize: 14 }}>{clamp(ev.notes, 120)}</div> : null}

            {!readonly && (
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <button className="btn" onClick={() => openEdit(ev)}>Edit</button>
                <button className="btn ghost" onClick={() => onToggle?.(ev.id)}>
                  {ev.done ? "Mark Not Done" : "Mark Done"}
                </button>
                <button className="btn warn" onClick={() => onRemove?.(ev.id)}>Remove</button>
              </div>
            )}
          </article>
        ))}
      </div>

      {/* Modal lives here to avoid clipping inside cards */}
      {editing && (
        <EditEventModal
          open={!!editing}
          initial={editing}
          onSave={handleSave}
          onClose={closeEdit}
        />
      )}
    </>
  );
};

export default EventList;
