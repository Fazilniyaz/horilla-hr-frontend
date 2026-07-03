"use client";

import ListView, { StatusBadge, ProfileCell } from "@/components/ListView";
import { LEAVE_REQUESTS } from "@/data/misc";

const columns = [
  { key: "name", label: "Employee", width: "200px", render: (r) => <ProfileCell name={r.name} /> },
  { key: "type", label: "Leave Type", width: "160px" },
  { key: "from", label: "From", width: "130px" },
  { key: "to", label: "To", width: "130px" },
  { key: "days", label: "Requested Days", width: "140px", align: "center" },
  { key: "status", label: "Status", width: "130px", align: "center", render: (r) => <StatusBadge status={r.status} /> },
];

export default function LeaveRequestsPage() {
  return (
    <ListView
      title="Leave Requests"
      columns={columns}
      rows={LEAVE_REQUESTS}
      createLabel="Create"
      searchKeys={["name", "type", "status"]}
    />
  );
}
