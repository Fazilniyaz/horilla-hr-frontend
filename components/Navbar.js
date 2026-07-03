"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { NOTIFICATIONS } from "@/data/misc";

export default function Navbar({ onToggleSidebar, breadcrumb }) {
  const router = useRouter();
  const [checkedIn, setCheckedIn] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <nav className="oh-navbar" style={{ width: "-webkit-fill-available" }}>
      <div className="oh-wrapper oh-navbar__wrapper">
        <div className="oh-navbar__toggle-container">
          <a
            href="#"
            className="oh-navbar__toggle-link oh-link__unstyled"
            onClick={(e) => {
              e.preventDefault();
              onToggleSidebar?.();
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/ohr/images/ui/menu.svg"
              width="24"
              height="24"
              className="oh-navbar__toggle-menu"
              alt="menu"
            />
          </a>
          {breadcrumb && (
            <nav aria-label="breadcrumb" className="ms-2">
              <ol className="oh-breadcrumb" style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", gap: "6px", alignItems: "center", color: "hsl(0,0%,45%)" }}>
                <li>Dashboard</li>
                <li>/</li>
                <li style={{ color: "hsl(8,77%,56%)", fontWeight: 600 }}>{breadcrumb}</li>
              </ol>
            </nav>
          )}
        </div>

        <div className="oh-navbar__systray">
          {/* Check in / out */}
          <button
            className={
              "oh-btn mr-2 " + (checkedIn ? "oh-btn--warning-outline" : "oh-btn--success-outline")
            }
            onClick={() => setCheckedIn((v) => !v)}
          >
            <ion-icon
              class={"oh-navbar__clock-icon mr-2 " + (checkedIn ? "text-warning" : "text-success")}
              name={checkedIn ? "exit-outline" : "enter-outline"}
            />
            <span className="hr-Check-In-out-text">{checkedIn ? "Check-Out" : "Check-In"}</span>
          </button>

          {/* Settings */}
          <div className="oh-navbar__action-icons" title="Settings">
            <a href="#" className="oh-navbar__action-icons-link">
              <ion-icon name="settings-outline" class="oh-navbar__icon" />
            </a>
          </div>

          {/* Notifications */}
          <div className="oh-dropdown" style={{ position: "relative" }}>
            <div
              className="oh-navbar__action-icons"
              title="Notifications"
              style={{ cursor: "pointer", position: "relative" }}
              onClick={() => setNotifOpen((v) => !v)}
            >
              <ion-icon name="notifications-outline" class="oh-navbar__icon" />
              <span
                style={{
                  position: "absolute",
                  top: "2px",
                  right: "2px",
                  background: "hsl(8,77%,56%)",
                  color: "#fff",
                  borderRadius: "50%",
                  fontSize: "9px",
                  minWidth: "15px",
                  height: "15px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {NOTIFICATIONS.length}
              </span>
            </div>
            {notifOpen && (
              <div
                className="oh-dropdown__menu oh-dropdown__menu--right"
                style={{ display: "block", minWidth: "300px" }}
              >
                <div style={{ padding: "10px 14px", fontWeight: 600, borderBottom: "1px solid #eee" }}>
                  Notifications
                </div>
                <ul className="oh-dropdown__items">
                  {NOTIFICATIONS.map((n) => (
                    <li className="oh-dropdown__item" key={n.id}>
                      <a href="#" className="oh-dropdown__link" style={{ display: "block" }}>
                        <div style={{ fontSize: "13px" }}>{n.text}</div>
                        <small className="text-muted">{n.time}</small>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Language */}
          <div className="oh-navbar__action-icons" title="Language">
            <a href="#" className="oh-navbar__action-icons-link">
              <ion-icon name="language-outline" class="oh-navbar__icon" />
            </a>
          </div>

          {/* Profile dropdown */}
          <div className="oh-dropdown" id="mainNavProfile" style={{ position: "relative" }}>
            <div
              className="oh-navbar__user-info"
              onClick={() => setProfileOpen((v) => !v)}
              style={{ cursor: "pointer" }}
            >
              <div className="oh-navbar__user-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/ohr/images/ui/default_avatar.jpg"
                  className="oh-navbar__user-image"
                  alt="user"
                />
              </div>
              <span className="oh-navbar__user-name">Adam</span>
            </div>
            {profileOpen && (
              <div
                className="oh-dropdown__menu oh-dropdown__menu--right"
                style={{ display: "block" }}
              >
                <ul className="oh-dropdown__items">
                  <li className="oh-dropdown__item">
                    <a href="#" className="oh-dropdown__link">My Profile</a>
                  </li>
                  <li className="oh-dropdown__item">
                    <a href="#" className="oh-dropdown__link">Change Username</a>
                  </li>
                  <li className="oh-dropdown__item">
                    <a href="#" className="oh-dropdown__link">Change Password</a>
                  </li>
                </ul>
                <hr />
                <ul className="oh-dropdown__items">
                  <li className="oh-dropdown__item">
                    <a
                      href="#"
                      className="oh-dropdown__link"
                      onClick={(e) => {
                        e.preventDefault();
                        router.push("/login");
                      }}
                    >
                      Logout
                    </a>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
