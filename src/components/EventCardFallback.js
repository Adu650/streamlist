import React from "react";

const initialsFromTitle = (title = "") =>
  title
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((t) => t[0]?.toUpperCase())
    .join("");

const EventCardFallback = ({ title }) => {
  return (
    <div
      style={{
        background: "#0b1020",
        border: "1px dashed #1f2937",
        borderRadius: 12,
        height: 160,
        display: "grid",
        placeItems: "center",
        fontSize: 42,
        fontWeight: 800,
        color: "#7c3aed",
      }}
      aria-label="No poster available"
      title="No poster"
    >
      {initialsFromTitle(title)}
    </div>
  );
};

export default EventCardFallback;
