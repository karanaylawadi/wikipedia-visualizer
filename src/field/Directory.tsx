"use client";
import { useState } from "react";
import { Cards } from "./Cards";
import { guides } from "./guides";

export default function Directory() {
  const categories = ["All", ...new Set(guides.map((g) => g.category))];
  const [selected, setSelected] = useState("All");

  const filteredIds = guides
    .map((g, index) => ({ g, index }))
    .filter(({ g }) => selected === "All" || g.category === selected)
    .map(({ index }) => index);

  return (
    <section aria-label="Visual guides directory">
      <div className="filter-bar">
        <div
          className="filter-pills"
          role="group"
          aria-label="Filter visual guides by topic"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className="filter-pill"
              aria-pressed={selected === category}
              onClick={() => setSelected(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <p className="filter-count" aria-live="polite">
          {selected === "All"
            ? `Showing all ${filteredIds.length} guides`
            : `Showing ${filteredIds.length} ${selected.toLowerCase()} ${
                filteredIds.length === 1 ? "guide" : "guides"
              }`}
        </p>
      </div>
      <Cards ids={filteredIds} />
    </section>
  );
}
