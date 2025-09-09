import React from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import EventList from "../components/EventList";

const EVENTS_KEY = "events";

const Completed = () => {
  const [events, setEvents] = useLocalStorage(EVENTS_KEY, []);
  const completed = events.filter((e) => e.done);

  const toggle = (id) => {
    setEvents((list) => list.map((e) => (e.id === id ? { ...e, done: !e.done } : e)));
  };
  const removeOne = (id) => setEvents((list) => list.filter((e) => e.id !== id));

  return (
    <section className="grid" style={{ gap: 16 }}>
      <div className="panel" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3 style={{ margin: 0 }}>Completed</h3>
        <div className="muted">{completed.length} done</div>
      </div>

      <EventList items={completed} onToggle={toggle} onRemove={removeOne} />
    </section>
  );
};

export default Completed;
