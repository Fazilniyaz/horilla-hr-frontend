"use client";

import ListView, { StatusBadge, ProfileCell } from "@/components/ListView";
import { ATTENDANCE } from "@/data/misc";

const columns = [
  { key: "name", label: "Employee", width: "200px", render: (r) => <ProfileCell name={r.name} sub={r.badge} /> },
  { key: "date", label: "Date", width: "120px" },
  { key: "day", label: "Day", width: "100px" },
  { key: "checkIn", label: "Check-In", width: "100px", align: "center" },
  { key: "checkOut", label: "Check-Out", width: "100px", align: "center" },
  { key: "shift", label: "Shift", width: "130px" },
  { key: "worked", label: "Worked Hours", width: "120px", align: "center" },
  { key: "ot", label: "Overtime", width: "100px", align: "center" },
  { key: "status", label: "Status", width: "120px", align: "center", render: (r) => <StatusBadge status={r.status} /> },
];

export default function AttendanceListPage() {
  return (
    <ListView
      title="Attendances"
      columns={columns}
      rows={ATTENDANCE}
      createLabel="Create"
      searchKeys={["name", "badge", "date", "shift"]}
    />
  );
}
