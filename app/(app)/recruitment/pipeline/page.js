"use client";

import { CANDIDATES, PIPELINE_STAGES } from "@/data/misc";

const STAGE_COLOR = {
  Applied: "#94a3b8",
  Test: "#f59e0b",
  Interview: "#0ea5e9",
  Hired: "#22c55e",
};

export default function PipelinePage() {
  return (
    <div className="oh-wrapper">
      <section className="oh-main__topbar">
        <div className="oh-main__titlebar oh-main__titlebar--left">
          <div className="oh-main__titlebar-title fw-bold mb-0 text-dark">
            Recruitment Pipeline
          </div>
        </div>
        <div className="oh-main__titlebar oh-main__titlebar--right">
          <button className="oh-btn oh-btn--secondary" onClick={(e) => e.preventDefault()}>
            <ion-icon name="add-outline" class="mr-1" />
            Create Recruitment
          </button>
        </div>
      </section>

      <div style={{ display: "flex", gap: "16px", overflowX: "auto", paddingBottom: "20px", marginTop: "16px" }}>
        {PIPELINE_STAGES.map((stage) => {
          const cards = CANDIDATES.filter((c) => c.stage === stage);
          return (
            <div
              key={stage}
              style={{
                minWidth: "290px",
                flex: "1 0 290px",
                background: "#f7f7f8",
                borderRadius: "14px",
                padding: "12px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px", paddingBottom: "8px", borderBottom: `2px solid ${STAGE_COLOR[stage]}` }}>
                <span style={{ fontWeight: 700, color: "#1c1c1c" }}>{stage}</span>
                <span style={{ background: STAGE_COLOR[stage] + "22", color: STAGE_COLOR[stage], borderRadius: "20px", padding: "2px 10px", fontSize: "12px", fontWeight: 600 }}>
                  {cards.length}
                </span>
              </div>
              {cards.map((c) => (
                <div
                  key={c.id}
                  style={{
                    background: "#fff",
                    borderRadius: "12px",
                    padding: "12px",
                    marginBottom: "10px",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(c.name)}&background=e54f38&color=fff`}
                      alt={c.name}
                      style={{ width: 36, height: 36, borderRadius: "50%" }}
                    />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "14px" }}>{c.name}</div>
                      <div style={{ fontSize: "12px", color: "#8a8a8a" }}>{c.job}</div>
                    </div>
                  </div>
                  <div style={{ marginTop: "8px", fontSize: "12px", color: "#f4c749" }}>
                    {"★".repeat(c.rating)}
                    <span style={{ color: "#d1d5db" }}>{"★".repeat(5 - c.rating)}</span>
                  </div>
                </div>
              ))}
              {cards.length === 0 && (
                <p style={{ textAlign: "center", color: "#b0b0b0", fontSize: "13px", padding: "20px 0" }}>
                  No candidates
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
