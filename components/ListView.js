"use client";

import { useMemo, useState } from "react";

/**
 * Reusable list page that mirrors Horilla's `oh-main__topbar` + `oh-sticky-table`.
 * props:
 *  - title: string
 *  - columns: [{ key, label, render?(row), width?, align? }]
 *  - rows: array of objects
 *  - createLabel: string (button text)
 *  - searchKeys: array of keys to search across
 */
export default function ListView({ title, columns, rows, createLabel = "Create", searchKeys }) {
  const [query, setQuery] = useState("");
  const [searchShow, setSearchShow] = useState(false);

  const keys = searchKeys || columns.map((c) => c.key);

  const filtered = useMemo(() => {
    if (!query.trim()) return rows;
    const q = query.toLowerCase();
    return rows.filter((r) =>
      keys.some((k) => String(r[k] ?? "").toLowerCase().includes(q))
    );
  }, [query, rows, keys]);

  return (
    <div className="oh-wrapper">
      <section className="oh-main__topbar">
        <div className="oh-main__titlebar oh-main__titlebar--left">
          <div className="oh-main__titlebar-title fw-bold mb-0 text-dark">
            {title}
            <span className="oh-title-count ms-2 text-muted" style={{ fontSize: "14px", fontWeight: 400 }}>
              ({filtered.length})
            </span>
          </div>
          <div style={{ display: "ruby" }}>
            <a
              className="oh-main__titlebar-search-toggle"
              role="button"
              aria-label="Toggle Search"
              onClick={() => setSearchShow((v) => !v)}
            >
              <ion-icon name="search-outline" class="oh-main__titlebar-serach-icon" />
            </a>
          </div>
        </div>

        <div className="oh-main__titlebar oh-main__titlebar--right">
          <div
            className={"oh-input-group oh-input__search-group" + (searchShow ? " oh-input__search-group--show" : "")}
          >
            <ion-icon name="search-outline" class="oh-input-group__icon oh-input-group__icon--left" />
            <input
              type="text"
              className="oh-input oh-input__icon"
              aria-label="Search Input"
              placeholder="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="oh-main__titlebar-button-container">
            <button className="oh-btn" onClick={(e) => e.preventDefault()}>
              <ion-icon name="filter" class="mr-1" />
              Filter
            </button>
            <button className="oh-btn oh-btn--secondary ml-2" onClick={(e) => e.preventDefault()}>
              <ion-icon name="add-outline" class="mr-1" />
              {createLabel}
            </button>
          </div>
        </div>
      </section>

      <div className="oh-sticky-table mt-3">
        <div className="oh-sticky-table__table oh-table--sortable">
          <div className="oh-sticky-table__thead">
            <div className="oh-sticky-table__tr">
              {columns.map((c, i) => (
                <div
                  key={c.key}
                  className={i === 0 ? "oh-sticky-table__sd" : "oh-sticky-table__th"}
                  style={{ width: c.width, textAlign: c.align }}
                >
                  {c.label}
                </div>
              ))}
            </div>
          </div>
          <div className="oh-sticky-table__tbody">
            {filtered.length === 0 && (
              <div className="oh-empty" style={{ padding: "40px 0", width: "100%" }}>
                <h1 className="oh-empty__title">No Records found.</h1>
                <p className="oh-empty__subtitle">No records available at the moment.</p>
              </div>
            )}
            {filtered.map((row, ri) => (
              <div className="oh-sticky-table__tr" key={row.id ?? ri}>
                {columns.map((c, i) => (
                  <div
                    key={c.key}
                    className={i === 0 ? "oh-sticky-table__sd" : "oh-sticky-table__td"}
                    style={{ width: c.width, textAlign: c.align }}
                  >
                    {c.render ? c.render(row) : row[c.key]}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Small badge helper for status columns (inline-styled pills).
const STATUS_COLORS = {
  Active: "#22c55e",
  Validated: "#22c55e",
  Approved: "#22c55e",
  Paid: "#22c55e",
  Hired: "#22c55e",
  Online: "#22c55e",
  Requested: "#f59e0b",
  Pending: "#f59e0b",
  Test: "#f59e0b",
  Confirmed: "#0ea5e9",
  Interview: "#0ea5e9",
  Draft: "#94a3b8",
  Applied: "#94a3b8",
  Inactive: "#ef4444",
  Rejected: "#ef4444",
};

export function StatusBadge({ status }) {
  const color = STATUS_COLORS[status] || "#94a3b8";
  return (
    <span
      style={{
        display: "inline-block",
        padding: "3px 12px",
        borderRadius: "20px",
        fontSize: "12px",
        fontWeight: 600,
        color,
        background: color + "22",
        border: `1px solid ${color}55`,
        whiteSpace: "nowrap",
      }}
    >
      {status}
    </span>
  );
}

// Profile cell (avatar + name) used in the first sticky column.
export function ProfileCell({ name, sub }) {
  const initials = name.split(" ").map((w) => w[0]).slice(0, 2).join("");
  return (
    <div className="oh-profile oh-profile--md">
      <div className="oh-profile__avatar mr-1">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=e54f38&color=fff`}
          className="oh-profile__image"
          alt={name}
        />
      </div>
      <span className="oh-profile__name oh-text--dark">
        {name}
        {sub && <small className="d-block text-muted">{sub}</small>}
      </span>
    </div>
  );
}
