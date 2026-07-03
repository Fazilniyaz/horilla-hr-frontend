"use client";

import ListView, { StatusBadge, ProfileCell } from "@/components/ListView";
import { EMPLOYEES } from "@/data/employees";

const columns = [
  { key: "name", label: "Employee", width: "220px", render: (r) => <ProfileCell name={r.name} sub={r.badge} /> },
  { key: "email", label: "Email", width: "220px" },
  { key: "phone", label: "Phone", width: "150px" },
  { key: "department", label: "Department", width: "140px" },
  { key: "job", label: "Job Position", width: "160px" },
  { key: "shift", label: "Shift", width: "130px" },
  { key: "worktype", label: "Work Type", width: "150px" },
  { key: "status", label: "Status", width: "110px", align: "center", render: (r) => <StatusBadge status={r.status} /> },
];

export default function EmployeesPage() {
  return (
    <ListView
      title="Employees"
      columns={columns}
      rows={EMPLOYEES}
      createLabel="Create"
      searchKeys={["name", "email", "department", "job", "badge"]}
    />
  );
}
