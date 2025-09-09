import React, { useState } from "react";
import useSessionStorage from "../hooks/useSessionStorage";

const SEARCH_KEY = "searchResults";
const EVENTS_KEY = "events";

const readEvents = () => {
  try { return JSON.parse(localStorage.getItem(EVENTS_KEY)) || []; } catch { return []; }
};
const writeEvents = (list) => {
  try { localStorage.setItem(EVENTS_KEY, JSON.stringify(list)); } catch {}
};

function SearchPage() {
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useSessionStorage(SEARCH_KEY, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=7181d79738cace7fc1fa9dd23fec3e2e&query=${encodeURIComponent(query)}`
      );
      const data = await response.json();
      setSearchResults(data.results || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleAddToEvents = (movie) => {
    const newEvent = {
      id: String(movie.id),
      title: movie.title || "(Untitled)",
      imageUrl: movie.poster_path ? `https://image.tmdb.org/t/p/w300${movie.poster_path}` : "",
      date: movie.release_date || "",
      time: "",
      location: "",
      notes: "Imported from TMDB",
      done: false,
      createdAt: Date.now(),
    };

    const existing = readEvents();
    const already = existing.some((e) => e.id === newEvent.id);
    const next = already ? existing : [newEvent, ...existing];
    writeEvents(next);

    alert(already ? `${newEvent.title} is already in Events.` : `${newEvent.title} added to Events!`);
  };

  const handleClearResults = () => {
    setSearchResults([]);
    sessionStorage.removeItem(SEARCH_KEY);
  };

  return (
    <section className="grid" style={{ gap: 16 }}>
      {/* Search Form */}
      <form className="panel grid" onSubmit={handleSearch}>
        <h3 style={{ margin: 0 }}>Search Movies</h3>
        <div className="row">
          <input
            className="input"
            type="text"
            placeholder="Search for a movie..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn" type="submit">Search</button>
            {searchResults.length > 0 && (
              <button className="btn ghost" type="button" onClick={handleClearResults}>
                ❌ Clear Results
              </button>
            )}
          </div>
        </div>
        <p className="muted" style={{ margin: 0 }}>
          Results persist until you close this browser tab.
        </p>
      </form>

      {/* Results Header */}
      <div className="panel" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3 style={{ margin: 0 }}>Results</h3>
        <div className="muted">{searchResults.length} found</div>
      </div>

      {/* Results Grid */}
      {searchResults.length === 0 ? (
        <div className="panel center muted">No results yet. Try searching!</div>
      ) : (
        <div className="grid cards">
          {searchResults.map((movie) => (
            <article key={movie.id} className="panel" style={{ display: "grid", gap: 10 }}>
              {movie.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                  alt={movie.title}
                  style={{ width: "100%", height: 160, objectFit: "cover", borderRadius: 12, border: "1px solid var(--border)" }}
                />
              ) : (
                <div
                  style={{
                    height: 160, borderRadius: 12, border: "1px dashed var(--border)",
                    display: "grid", placeItems: "center", fontSize: 24, color: "var(--muted)"
                  }}
                >
                  No Poster
                </div>
              )}

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h3 style={{ margin: 0 }}>{movie.title}</h3>
                {movie.release_date && <span className="badge">{movie.release_date.slice(0, 4)}</span>}
              </div>

              <button className="btn" onClick={() => handleAddToEvents(movie)}>
                ➕ Add to Events
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default SearchPage;
