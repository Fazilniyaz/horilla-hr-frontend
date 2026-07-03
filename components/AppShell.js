"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { SIDEBAR } from "@/data/sidebar";

// Derive a human breadcrumb label for the current route.
function useBreadcrumb() {
  const pathname = usePathname();
  if (pathname === "/") return "Dashboard";
  for (const m of SIDEBAR) {
    const match = m.submenu.find((s) => s.redirect === pathname);
    if (match) return `${m.menu} / ${match.menu}`;
    const seg = m.submenu[0]?.redirect.split("/")[1];
    if (seg && pathname.startsWith("/" + seg)) return m.menu;
  }
  return "";
}

export default function AppShell({ children }) {
  const [closed, setClosed] = useState(false);
  const breadcrumb = useBreadcrumb();

  return (
    <div className={"oh-wrapper-main" + (closed ? " oh-wrapper-main--closed toggle-clicked" : "")}>
      <div id="sidebar">
        <Sidebar />
      </div>
      <div id="main">
        <Navbar onToggleSidebar={() => setClosed((v) => !v)} breadcrumb={breadcrumb} />
        <div id="main-section">
          <div id="main-section-data" style={{ display: "block" }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
