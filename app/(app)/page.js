"use client";

import { DonutChart, BarChart } from "@/components/Charts";
import {
  DASH_TILES,
  GENDER_CHART,
  DEPT_CHART,
  ATTENDANCE_CHART,
} from "@/data/misc";

// card-dashboard only ships success/warning/danger/neutral variants
const TILE_VARIANT = { success: "success", warning: "warning", danger: "danger", info: "neutral" };

function Card({ title, children }) {
  return (
    <div className="oh-card-dashboard mb-4" style={{ padding: "18px" }}>
      <div className="oh-card-dashboard__header">
        <span className="oh-card-dashboard__title">{title}</span>
      </div>
      <div className="oh-card-dashboard__body" style={{ paddingTop: "10px" }}>
        {children}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="oh-wrapper">
      <div className="oh-dashboard row" style={{ paddingBottom: "3.5rem" }}>
        <div className="oh-dashboard__left col-12 col-lg-9">
          {/* Tiles */}
          <div className="oh-dashboard__cards row">
            {DASH_TILES.map((t) => (
              <div className="col-12 col-sm-6 col-lg-4 mb-3" key={t.title}>
                <div className={`oh-card-dashboard oh-card-dashboard--${TILE_VARIANT[t.type]} tile`}>
                  <div className="oh-card-dashboard__header">
                    <span className="oh-card-dashboard__title">{t.title}</span>
                  </div>
                  <div className="oh-card-dashboard__body">
                    <div className="oh-card-dashboard__counts">
                      <span className="oh-card-dashboard__count" style={{ fontSize: "34px", fontWeight: 700 }}>
                        {t.count}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="row">
            <div className="col-12 col-lg-6">
              <Card title="Gender Distribution">
                <DonutChart {...GENDER_CHART} />
              </Card>
            </div>
            <div className="col-12 col-lg-6">
              <Card title="Employees by Department">
                <DonutChart {...DEPT_CHART} />
              </Card>
            </div>
          </div>

          <Card title="Weekly Attendance Overview">
            <BarChart
              labels={ATTENDANCE_CHART.labels}
              series={[
                { name: "Present", data: ATTENDANCE_CHART.present, color: "#e54f38" },
                { name: "Absent", data: ATTENDANCE_CHART.absent, color: "#f4c749" },
              ]}
            />
          </Card>
        </div>

        {/* Right rail */}
        <div className="oh-dashboard__right col-12 col-lg-3">
          <Card title="Announcements">
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {[
                "Company town hall on July 10th",
                "New leave policy effective August 1",
                "Q3 performance reviews begin next week",
                "Office closed on Independence Day",
                "Welcome our 12 new hires this month!",
              ].map((a, i) => (
                <li
                  key={i}
                  style={{
                    padding: "10px 12px",
                    marginBottom: "10px",
                    borderRadius: "12px",
                    background: "hsl(24deg 100% 58% / 12%)",
                    fontSize: "13px",
                    color: "#4b5563",
                  }}
                >
                  {a}
                </li>
              ))}
            </ul>
          </Card>

          <Card title="Birthdays This Month">
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {[
                ["Emma Watson", "Jul 19"],
                ["Noah Davis", "Jul 30"],
                ["Mia Taylor", "Jul 21"],
              ].map(([n, d]) => (
                <li key={n} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", fontSize: "13px", borderBottom: "1px solid #f1f1f1" }}>
                  <span>{n}</span>
                  <strong style={{ color: "hsl(8,77%,56%)" }}>{d}</strong>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
