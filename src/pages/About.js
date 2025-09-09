import React from "react";

const About = () => {
  return (
    <section className="panel">
      <h2 style={{ marginTop: 0 }}>About</h2>
      <p>
        StreamList is a lightweight organizer for movie nights and watch parties.
        Add items with optional poster URLs, track completion, and use the Search page
        for a local catalog demo. Storage is privacy-friendly and stays in your browser.
      </p>
      <p className="muted">Built with React, React Router, and browser storage.</p>
    </section>
  );
};

export default About;
