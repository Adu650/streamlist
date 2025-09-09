import React from "react";
import { Link } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";
import EventList from "../components/EventList";
import { todayISO } from "../utils/format";

const parseDate = (d) => (d ? new Date(d) : null);
const isFutureOrToday = (d) => {
  if (!d) return false;
  const today = new Date(todayISO());
  const when = new Date(d);
  return when >= today;
};

const Home = () => {
  const [events] = useLocalStorage("events", []);

  // Upcoming = not done AND date today or in future
  const upcoming = [...events]
    .filter((e) => !e.done && isFutureOrToday(e.date))
    .sort((a, b) => {
      const da = parseDate(a.date)?.getTime() ?? Infinity;
      const db = parseDate(b.date)?.getTime() ?? Infinity;
      return da - db;
    })
    .slice(0, 6);

  return (
    <section className="grid" style={{ gap: 16 }}>
      {/* Hero */}
      <div
        className="panel"
        style={{
          padding: 28,
          background:
            "linear-gradient(135deg, rgba(124,58,237,0.15), rgba(14,21,48,0.6))",
          border: "1px solid var(--border)",
        }}
      >
        <h1 style={{ margin: "0 0 6px 0", fontSize: 32, lineHeight: 1.2 }}>
          Plan it. Watch it. Celebrate it.
        </h1>
        <p className="muted" style={{ marginTop: 0, maxWidth: 700 }}>
          StreamList helps you organize movie nights and watch parties. Add movies or events,
          track what’s completed, and search titles—everything saved right in your browser.
        </p>
        <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
          <Link to="/events" className="btn">Create Event</Link>
          <Link to="/search" className="btn ghost">Search Movies</Link>
        </div>
      </div>

      {/* Upcoming Events */}
      <div
        className="panel"
        style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
      >
        <h3 style={{ margin: 0 }}>Upcoming Events</h3>
        <div className="muted">
          {upcoming.length > 0 ? `${upcoming.length} upcoming` : "None scheduled"}
        </div>
      </div>

      {upcoming.length > 0 ? (
        <EventList items={upcoming} readonly />
      ) : (
        <div className="panel center muted">
          No upcoming events yet.
          <Link to="/events" className="btn" style={{ marginLeft: 6 }}>
            Add one →
          </Link>
        </div>
      )}

      {/* Quick Links */}
      <div className="grid cards">
        <article className="panel" style={{ display: "grid", gap: 8 }}>
          <h3 style={{ margin: 0 }}>Events</h3>
          <p className="muted" style={{ margin: 0 }}>
            Add and manage all your planned movies and watch parties.
          </p>
          <Link to="/events" className="btn" style={{ marginTop: 6 }}>
            Go to Events →
          </Link>
        </article>

        <article className="panel" style={{ display: "grid", gap: 8 }}>
          <h3 style={{ margin: 0 }}>Completed</h3>
          <p className="muted" style={{ margin: 0 }}>
            See what you’ve watched—only items marked as <em>Done</em>.
          </p>
          <Link to="/completed" className="btn" style={{ marginTop: 6 }}>
            View Completed →
          </Link>
        </article>

        <article className="panel" style={{ display: "grid", gap: 8 }}>
          <h3 style={{ margin: 0 }}>Search</h3>
          <p className="muted" style={{ margin: 0 }}>
            Find movies via TMDB and add them to your Events in one click.
          </p>
          <Link to="/search" className="btn" style={{ marginTop: 6 }}>
            Search Movies →
          </Link>
        </article>

        <article className="panel" style={{ display: "grid", gap: 8 }}>
          <h3 style={{ margin: 0 }}>About</h3>
          <p className="muted" style={{ margin: 0 }}>
            Learn more about the app and how your data is stored locally.
          </p>
          <Link to="/about" className="btn" style={{ marginTop: 6 }}>
            Read About →
          </Link>
        </article>
      </div>
    </section>
  );
};

export default Home;
