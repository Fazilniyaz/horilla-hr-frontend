"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SIDEBAR, CONFIG_SUBMENU } from "@/data/sidebar";

export default function Sidebar() {
  const pathname = usePathname();

  // Which section a route belongs to (first path segment maps to an app).
  const activeApp = (() => {
    for (const m of SIDEBAR) {
      if (m.submenu.some((s) => s.redirect === pathname)) return m.app;
      const seg = m.submenu[0]?.redirect.split("/")[1];
      if (seg && pathname.startsWith("/" + seg)) return m.app;
    }
    if (pathname.startsWith("/configuration")) return "config";
    return null;
  })();

  const [open, setOpen] = useState(activeApp);

  const toggle = (app) => setOpen((cur) => (cur === app ? null : app));

  return (
    <div
      className="oh-sidebar"
      style={{ position: "sticky", top: 0, height: "100vh", overflowX: "hidden" }}
    >
      <div className="oh-sidebar__company" style={{ padding: "14px" }}>
        <span className="mr-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://ui-avatars.com/api/?name=H&background=e54f38&color=fff"
            alt="Company"
            style={{ width: "34px", borderRadius: "3px" }}
          />
        </span>
        <div className="oh-sidebar__company-details">
          <span className="oh-sidebar__company-title" style={{ fontSize: "13px" }}>
            Horilla Corp.
          </span>
          <a href="#" className="oh-sidebar__company-link" style={{ fontSize: "10px" }}>
            My Company
          </a>
        </div>
      </div>

      <div className="oh-sidebar__menu">
        <ul className="oh-sidebar__menu-items">
          {/* Dashboard */}
          <li className="oh-sidebar__menu-item">
            <Link
              href="/"
              className={
                "oh-sidebar__menu-link" +
                (pathname === "/" ? " oh-sidebar__menu-link--active" : "")
              }
            >
              <div className="oh-sidebar__menu-icon">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/ohr/images/ui/dashboard.svg" alt="Dashboard" width="24" height="24" />
              </div>
              <span>Dashboard</span>
            </Link>
          </li>

          {SIDEBAR.map((m) => {
            const isOpen = open === m.app;
            return (
              <li className="oh-sidebar__menu-item" key={m.app}>
                <a
                  className={
                    "oh-sidebar__menu-link" +
                    (isOpen ? " oh-sidebar__menu-link--active" : "")
                  }
                  style={{ cursor: "pointer" }}
                  onClick={() => toggle(m.app)}
                >
                  <div className="oh-sidebar__menu-icon">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/ohr/images/ui/${m.img}`}
                      alt={m.menu}
                      style={{ filter: "brightness(0) invert(1)" }}
                      width="24"
                      height="24"
                    />
                  </div>
                  <span>{m.menu}</span>
                </a>
                <div
                  className="oh-sidebar__submenu"
                  style={{ display: isOpen ? "block" : "none" }}
                >
                  <ul className="oh-sidebar__submenu-items">
                    {m.submenu.map((s) => (
                      <li className="oh-sidebar__submenu-item" key={s.redirect}>
                        <Link
                          href={s.redirect}
                          className={
                            "oh-sidebar__submenu-link" +
                            (pathname === s.redirect ? " highlight-selected" : "")
                          }
                        >
                          {s.menu}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}

          {/* Configuration */}
          <li className="oh-sidebar__menu-item">
            <a
              className={
                "oh-sidebar__menu-link" +
                (open === "config" ? " oh-sidebar__menu-link--active" : "")
              }
              style={{ cursor: "pointer" }}
              onClick={() => toggle("config")}
            >
              <div className="oh-sidebar__menu-icon">
                <svg fill="#ffffff" height="20" width="24" viewBox="0 0 482.568 482.568">
                  <path d="M116.993,203.218c13.4-1.8,26.8,2.8,36.3,12.3l24,24l22.7-22.6l-32.8-32.7c-5.1-5.1-5.1-13.4,0-18.5s13.4-5.1,18.5,0 l32.8,32.8l22.7-22.6l-24.1-24.1c-9.5-9.5-14.1-23-12.3-36.3c4-30.4-5.7-62.2-29-85.6c-23.8-23.8-56.4-33.4-87.3-28.8 c-4.9,0.7-6.9,6.8-3.4,10.3l30.9,30.9c14.7,14.7,14.7,38.5,0,53.1l-19,19c-14.7,14.7-38.5,14.7-53.1,0l-31-30.9 c-3.5-3.5-9.5-1.5-10.3,3.4c-4.6,30.9,5,63.5,28.8,87.3C54.793,197.518,86.593,207.218,116.993,203.218z" />
                  <path d="M309.193,243.918l-22.7,22.6l134.8,134.8c5.1,5.1,5.1,13.4,0,18.5s-13.4,5.1-18.5,0l-134.8-134.8l-22.7,22.6l138.9,138.9 c17.6,17.6,46.1,17.5,63.7-0.1s17.6-46.1,0.1-63.7L309.193,243.918z" />
                  <path d="M361.293,153.918h59.9l59.9-119.7l-29.9-29.9l-119.8,59.8v59.9l-162.8,162.3l-29.3-29.2l-118,118 c-24.6,24.6-24.6,64.4,0,89s64.4,24.6,89,0l118-118l-29.9-29.9L361.293,153.918z" />
                </svg>
              </div>
              <span>Configuration</span>
            </a>
            <div
              className="oh-sidebar__submenu"
              style={{ display: open === "config" ? "block" : "none" }}
            >
              <ul className="oh-sidebar__submenu-items">
                {CONFIG_SUBMENU.map((s) => (
                  <li className="oh-sidebar__submenu-item" key={s.redirect}>
                    <Link
                      href={s.redirect}
                      className={
                        "oh-sidebar__submenu-link" +
                        (pathname === s.redirect ? " highlight-selected" : "")
                      }
                    >
                      {s.menu}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
