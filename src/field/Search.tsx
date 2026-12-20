"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { destination, guides } from "./guides";

export function Surprise() {
  const router = useRouter();
  return (
    <button
      type="button"
      className="random"
      aria-label="Open a random visual guide"
      onClick={() => {
        const options = guides.filter(
          (g) => !location.pathname.endsWith(g.slug),
        );
        const pool = options.length > 0 ? options : guides;
        router.push(
          "/guide/" + pool[Math.floor(Math.random() * pool.length)].slug,
        );
      }}
    >
      <span aria-hidden="true">⚄</span> Surprise me
    </button>
  );
}

// The results layout stays mounted across query-only navigations.
export function ResultsSearch() {
  const params = useSearchParams();
  const q = (params.get("topic") ?? "").trim().slice(0, 125);
  return <Search key={q} initialQuery={q} />;
}

export function Search({ initialQuery = "" }: { initialQuery?: string }) {
  const [q, query] = useState(initialQuery);
  const [list, show] = useState<string[]>([]);
  const [active, select] = useState(-1);
  const [open, toggle] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      if (!q.trim()) return;
      try {
        const res = await fetch(
          "/api/autocomplete?q=" + encodeURIComponent(q.trim()),
          { signal: controller.signal },
        );
        const rows: { title: string }[] = await res.json();
        if (!controller.signal.aborted) show(rows.map((v) => v.title));
      } catch {
        /* A direct lookup is still available. */
      }
    }, 180);
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [q]);

  const local = q.trim()
    ? guides
        .filter((g) =>
          (g.title + " " + g.topic)
            .toLowerCase()
            .includes(q.trim().toLowerCase()),
        )
        .map((g) => g.title)
    : [];
  const items = [...new Set([...local, ...list])].slice(0, 7);
  const visible = open && items.length > 0;

  return (
    <form
      className="search-form"
      role="search"
      action="/results"
      onSubmit={(e) => {
        e.preventDefault();
        const term = (visible && items[active]) || q.trim();
        if (term) {
          toggle(false);
          router.push(destination(term));
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="7" />
        <path d="m15 15 6 6" />
      </svg>
      <input
        name="topic"
        maxLength={125}
        required
        role="combobox"
        aria-label="Search Wikipedia or visual guides"
        aria-expanded={visible}
        aria-controls="suggestions"
        aria-autocomplete="list"
        aria-activedescendant={
          visible && items[active] ? "item" + active : undefined
        }
        placeholder="Search any topic…"
        autoComplete="off"
        value={q}
        onFocus={() => toggle(true)}
        onChange={(e) => {
          query(e.target.value);
          select(-1);
          show([]);
          toggle(true);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            toggle(false);
            select(-1);
          }
          if (items.length && ["ArrowDown", "ArrowUp"].includes(e.key)) {
            e.preventDefault();
            toggle(true);
            select(
              e.key === "ArrowDown"
                ? (active + 1) % items.length
                : active <= 0
                  ? items.length - 1
                  : active - 1,
            );
          }
        }}
      />
      <button type="submit" aria-label="Search" className="go">
        Search <span aria-hidden="true">→</span>
      </button>
      <ul
        className="search-suggestions"
        role="listbox"
        aria-label="Suggestions"
        id="suggestions"
        hidden={!visible}
      >
        {items.map((s, i) => {
          const isGuide = local.includes(s);
          return (
            <li
              key={s}
              id={"item" + i}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                toggle(false);
                router.push(destination(s));
              }}
            >
              <span>{s}</span>
              <span
                className={
                  "suggestion-badge " +
                  (isGuide
                    ? "suggestion-badge--guide"
                    : "suggestion-badge--wiki")
                }
              >
                {isGuide ? "Guide" : "Wikipedia"}
              </span>
            </li>
          );
        })}
      </ul>
    </form>
  );
}
