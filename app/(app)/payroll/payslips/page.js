"use client";

import ListView, { StatusBadge, ProfileCell } from "@/components/ListView";
import { PAYSLIPS } from "@/data/misc";

const money = (n) => "$" + n.toLocaleString();

const columns = [
  { key: "name", label: "Employee", width: "200px", render: (r) => <ProfileCell name={r.name} sub={r.badge} /> },
  { key: "period", label: "Pay Period", width: "150px" },
  { key: "gross", label: "Gross Pay", width: "130px", align: "right", render: (r) => money(r.gross) },
  { key: "deductions", label: "Deductions", width: "130px", align: "right", render: (r) => money(r.deductions) },
  { key: "net", label: "Net Pay", width: "130px", align: "right", render: (r) => <strong>{money(r.net)}</strong> },
  { key: "status", label: "Status", width: "130px", align: "center", render: (r) => <StatusBadge status={r.status} /> },
];

export default function PayslipsPage() {
  return (
    <ListView
      title="Payslips"
      columns={columns}
      rows={PAYSLIPS}
      createLabel="Generate Payslip"
      searchKeys={["name", "badge", "period", "status"]}
    />
  );
}
