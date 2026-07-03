"use client";

// Dependency-free SVG charts styled to match Horilla's dashboard cards.

export function DonutChart({ labels, data, colors, size = 220 }) {
  const total = data.reduce((a, b) => a + b, 0) || 1;
  const radius = size / 2 - 20;
  const cx = size / 2;
  const cy = size / 2;
  const circ = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "24px", flexWrap: "wrap", justifyContent: "center" }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <g transform={`rotate(-90 ${cx} ${cy})`}>
          {data.map((v, i) => {
            const len = (v / total) * circ;
            const seg = (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={radius}
                fill="none"
                stroke={colors[i % colors.length]}
                strokeWidth={34}
                strokeDasharray={`${len} ${circ - len}`}
                strokeDashoffset={-offset}
              />
            );
            offset += len;
            return seg;
          })}
        </g>
        <text x={cx} y={cy - 4} textAnchor="middle" fontSize="26" fontWeight="700" fill="#1c1c1c">
          {total}
        </text>
        <text x={cx} y={cy + 18} textAnchor="middle" fontSize="12" fill="#8a8a8a">
          Total
        </text>
      </svg>
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {labels.map((l, i) => (
          <li key={l} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px", fontSize: "13px" }}>
            <span style={{ width: 12, height: 12, borderRadius: 3, background: colors[i % colors.length], display: "inline-block" }} />
            <span style={{ color: "#4b5563" }}>{l}</span>
            <strong style={{ marginLeft: "auto", color: "#1c1c1c" }}>{data[i]}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BarChart({ labels, series, height = 260 }) {
  // series: [{ name, data:[], color }]
  const max = Math.max(...series.flatMap((s) => s.data), 1);
  const chartH = height - 40;

  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: "18px", height, padding: "10px 8px" }}>
        {labels.map((lab, i) => (
          <div key={lab} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", height: "100%", justifyContent: "flex-end" }}>
            <div style={{ display: "flex", gap: "4px", alignItems: "flex-end", height: chartH }}>
              {series.map((s) => (
                <div
                  key={s.name}
                  title={`${s.name}: ${s.data[i]}`}
                  style={{
                    width: 16,
                    height: `${(s.data[i] / max) * chartH}px`,
                    background: s.color,
                    borderRadius: "4px 4px 0 0",
                    transition: "height .3s",
                  }}
                />
              ))}
            </div>
            <span style={{ fontSize: "12px", color: "#8a8a8a", marginTop: "6px" }}>{lab}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: "18px", justifyContent: "center", marginTop: "6px" }}>
        {series.map((s) => (
          <span key={s.name} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "#4b5563" }}>
            <span style={{ width: 12, height: 12, borderRadius: 3, background: s.color }} />
            {s.name}
          </span>
        ))}
      </div>
    </div>
  );
}
