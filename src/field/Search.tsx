"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { destination, guides } from "./guides";
export function Surprise() {
  const router = useRouter();
  return (
    <button
      className="random"
      onClick={() => {
        const options = guides.filter(
          (g) => !location.pathname.endsWith(g.slug),
        );
        router.push(
          "/guide/" + options[Math.floor(Math.random() * options.length)].slug,
        );
      }}
    >
      <span aria-hidden>⚄</span> Surprise me
    </button>
  );
}
export function Search() {
  const [q, query] = useState(""),
    [list, show] = useState<string[]>([]),
    [active, select] = useState(-1),
    [open, toggle] = useState(false);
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
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden
      >
        <circle cx="10" cy="10" r="7" />
        <path d="m15 15 6 6" />
      </svg>
      <input
        name="topic"
        maxLength={125}
        required
        role="combobox"
        aria-label="Search Wikipedia or guides"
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
      <button aria-label="Search" className="go">
        Search <span>→</span>
      </button>
      <ul
        role="listbox"
        aria-label="Suggestions"
        id="suggestions"
        hidden={!visible}
      >
        {items.map((s, i) => (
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
            {s}
            <small>{local.includes(s) ? "Guide" : "Wikipedia"}</small>
          </li>
        ))}
      </ul>
    </form>
  );
}
