"use client";

import ListView, { StatusBadge } from "@/components/ListView";
import { LEAVE_TYPES } from "@/data/misc";

const columns = [
  {
    key: "name",
    label: "Leave Type",
    width: "220px",
    render: (r) => (
      <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span style={{ width: 12, height: 12, borderRadius: "50%", background: r.color }} />
        <strong>{r.name}</strong>
      </span>
    ),
  },
  { key: "days", label: "Total Days", width: "140px", align: "center" },
  { key: "carryforward", label: "Carry Forward", width: "150px", align: "center" },
  { key: "paid", label: "Payment", width: "130px", align: "center", render: (r) => <StatusBadge status={r.paid === "Paid" ? "Approved" : "Rejected"} /> },
];

export default function LeaveTypesPage() {
  return (
    <ListView
      title="Leave Types"
      columns={columns}
      rows={LEAVE_TYPES}
      createLabel="Create"
      searchKeys={["name", "paid"]}
    />
  );
}
