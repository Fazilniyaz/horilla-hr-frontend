"use client";

import { usePathname } from "next/navigation";
import { SIDEBAR, CONFIG_SUBMENU } from "@/data/sidebar";

function labelFor(pathname) {
  for (const m of SIDEBAR) {
    const match = m.submenu.find((s) => s.redirect === pathname);
    if (match) return { section: m.menu, page: match.menu };
    const seg = m.submenu[0]?.redirect.split("/")[1];
    if (seg && pathname.startsWith("/" + seg)) return { section: m.menu, page: m.menu + " Dashboard" };
  }
  const cfg = CONFIG_SUBMENU.find((s) => s.redirect === pathname);
  if (cfg) return { section: "Configuration", page: cfg.menu };
  return { section: "", page: "Page" };
}

export default function PlaceholderPage() {
  const pathname = usePathname();
  const { section, page } = labelFor(pathname);

  return (
    <div className="oh-wrapper">
      <section className="oh-main__topbar">
        <div className="oh-main__titlebar oh-main__titlebar--left">
          <div className="oh-main__titlebar-title fw-bold mb-0 text-dark">{page}</div>
        </div>
        <div className="oh-main__titlebar oh-main__titlebar--right">
          <button className="oh-btn oh-btn--secondary" onClick={(e) => e.preventDefault()}>
            <ion-icon name="add-outline" class="mr-1" />
            Create
          </button>
        </div>
      </section>

      <div
        className="oh-empty"
        style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "80px 0", textAlign: "center" }}
      >
        <div
          style={{
            width: 90,
            height: 90,
            borderRadius: "50%",
            background: "hsl(8deg 77% 56% / 12%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "18px",
          }}
        >
          <ion-icon name="construct-outline" style={{ fontSize: "42px", color: "hsl(8,77%,56%)" }} />
        </div>
        <h1 className="oh-empty__title" style={{ marginBottom: "6px" }}>
          {section ? `${section} — ${page}` : page}
        </h1>
        <p className="oh-empty__subtitle" style={{ maxWidth: "420px", color: "#8a8a8a" }}>
          This is a static demo screen. The layout, sidebar and navigation match
          Horilla HRMS — hook up real data to bring this module to life.
        </p>
      </div>
    </div>
  );
}
