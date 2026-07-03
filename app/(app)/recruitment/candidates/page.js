"use client";

import ListView, { StatusBadge, ProfileCell } from "@/components/ListView";
import { CANDIDATES } from "@/data/misc";

const Stars = ({ n }) => (
  <span style={{ color: "#f4c749", letterSpacing: "1px" }}>
    {"★".repeat(n)}
    <span style={{ color: "#d1d5db" }}>{"★".repeat(5 - n)}</span>
  </span>
);

const columns = [
  { key: "name", label: "Candidate", width: "200px", render: (r) => <ProfileCell name={r.name} sub={r.email} /> },
  { key: "job", label: "Job Position", width: "170px" },
  { key: "recruitment", label: "Recruitment", width: "170px" },
  { key: "stage", label: "Stage", width: "130px", align: "center", render: (r) => <StatusBadge status={r.stage} /> },
  { key: "rating", label: "Rating", width: "130px", align: "center", render: (r) => <Stars n={r.rating} /> },
];

export default function CandidatesPage() {
  return (
    <ListView
      title="Candidates"
      columns={columns}
      rows={CANDIDATES}
      createLabel="Create"
      searchKeys={["name", "email", "job", "recruitment", "stage"]}
    />
  );
}
