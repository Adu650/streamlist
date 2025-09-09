import React from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import EventForm from "../components/EventForm";
import EventList from "../components/EventList";

const EVENTS_KEY = "events";

const Events = () => {
  const [events, setEvents] = useLocalStorage(EVENTS_KEY, []);

  const addEvent = (item) => setEvents((list) => [item, ...list]);

  const toggle = (id) => {
    setEvents((list) => list.map((e) => (e.id === id ? { ...e, done: !e.done } : e)));
  };

  const removeOne = (id) => setEvents((list) => list.filter((e) => e.id !== id));

  const editEvent = (id, updates) => {
    setEvents((list) =>
      list.map((e) => (e.id === id ? { ...e, ...updates, id: e.id } : e))
    );
  };

  const clearAll = () => {
    if (window.confirm("Remove all events? This cannot be undone.")) setEvents([]);
  };

  return (
    <section className="grid" style={{ gap: 16 }}>
      <EventForm onAdd={addEvent} />
      <div className="panel" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3 style={{ margin: 0 }}>All Events</h3>
        <div className="muted">{events.length} total</div>
      </div>
      <EventList items={events} onToggle={toggle} onRemove={removeOne} onEdit={editEvent} />

      {events.length > 0 && (
        <div>
          <button className="btn warn" onClick={clearAll}>Clear All</button>
        </div>
      )}
    </section>
  );
};

export default Events;
