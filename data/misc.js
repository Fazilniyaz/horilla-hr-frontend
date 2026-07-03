// Dashboard tiles + chart datasets + module tables (all static/dummy)

export const DASH_TILES = [
  { title: "New Joining Today", count: 3, type: "success" },
  { title: "Expected Joining This Week", count: 8, type: "warning" },
  { title: "Total Strength", count: 148, type: "info" },
  { title: "Announcements", count: 5, type: "danger" },
  { title: "Online Employees", count: 92, type: "success" },
  { title: "Hired This Month", count: 12, type: "info" },
];

export const GENDER_CHART = {
  labels: ["Male", "Female", "Other"],
  data: [78, 66, 4],
  colors: ["#f97316", "#facc15", "#22c55e"],
};

export const DEPT_CHART = {
  labels: ["Sales", "HR", "Finance", "Marketing", "IT", "Operations"],
  data: [28, 14, 18, 22, 44, 22],
  colors: ["#e54f38", "#f4c749", "#049", "#22c55e", "#0ea5e9", "#8b5cf6"],
};

export const ATTENDANCE_CHART = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  present: [140, 138, 145, 142, 136, 60],
  absent: [8, 10, 3, 6, 12, 88],
};

export const ATTENDANCE = [
  { id: 1, name: "Adam Luis", badge: "PEP01", date: "2026-07-03", day: "Friday", checkIn: "09:02", checkOut: "18:10", shift: "Regular Shift", worked: "08:40", ot: "00:20", status: "Validated" },
  { id: 2, name: "Sophia Turner", badge: "PEP02", date: "2026-07-03", day: "Friday", checkIn: "08:55", checkOut: "17:58", shift: "Regular Shift", worked: "08:35", ot: "00:00", status: "Validated" },
  { id: 3, name: "Liam Johnson", badge: "PEP03", date: "2026-07-03", day: "Friday", checkIn: "22:05", checkOut: "06:12", shift: "Night Shift", worked: "07:50", ot: "00:00", status: "Pending" },
  { id: 4, name: "Emma Watson", badge: "PEP04", date: "2026-07-03", day: "Friday", checkIn: "09:20", checkOut: "18:30", shift: "Regular Shift", worked: "08:40", ot: "00:30", status: "Validated" },
  { id: 5, name: "Noah Davis", badge: "PEP05", date: "2026-07-03", day: "Friday", checkIn: "09:10", checkOut: "18:00", shift: "Regular Shift", worked: "08:20", ot: "00:00", status: "Pending" },
  { id: 6, name: "Olivia Brown", badge: "PEP06", date: "2026-07-03", day: "Friday", checkIn: "08:48", checkOut: "17:45", shift: "Regular Shift", worked: "08:32", ot: "00:00", status: "Validated" },
];

export const LEAVE_REQUESTS = [
  { id: 1, name: "Adam Luis", type: "Casual Leave", from: "2026-07-08", to: "2026-07-09", days: 2, status: "Requested" },
  { id: 2, name: "Emma Watson", type: "Sick Leave", from: "2026-07-01", to: "2026-07-02", days: 2, status: "Approved" },
  { id: 3, name: "Noah Davis", type: "Paid Leave", from: "2026-07-14", to: "2026-07-18", days: 5, status: "Requested" },
  { id: 4, name: "Mia Taylor", type: "Casual Leave", from: "2026-06-28", to: "2026-06-28", days: 1, status: "Rejected" },
  { id: 5, name: "James Wilson", type: "Sick Leave", from: "2026-07-03", to: "2026-07-04", days: 2, status: "Approved" },
];

export const LEAVE_TYPES = [
  { id: 1, name: "Casual Leave", days: 12, carryforward: "Yes", paid: "Paid", color: "#f97316" },
  { id: 2, name: "Sick Leave", days: 10, carryforward: "No", paid: "Paid", color: "#22c55e" },
  { id: 3, name: "Paid Leave", days: 18, carryforward: "Yes", paid: "Paid", color: "#0ea5e9" },
  { id: 4, name: "Loss of Pay", days: 0, carryforward: "No", paid: "Unpaid", color: "#ef4444" },
];

export const PAYSLIPS = [
  { id: 1, name: "Adam Luis", badge: "PEP01", period: "June 2026", gross: 8500, deductions: 1200, net: 7300, status: "Paid" },
  { id: 2, name: "Sophia Turner", badge: "PEP02", period: "June 2026", gross: 7800, deductions: 1050, net: 6750, status: "Paid" },
  { id: 3, name: "Liam Johnson", badge: "PEP03", period: "June 2026", gross: 6200, deductions: 820, net: 5380, status: "Confirmed" },
  { id: 4, name: "Emma Watson", badge: "PEP04", period: "June 2026", gross: 5900, deductions: 700, net: 5200, status: "Draft" },
  { id: 5, name: "Noah Davis", badge: "PEP05", period: "June 2026", gross: 7100, deductions: 950, net: 6150, status: "Paid" },
  { id: 6, name: "Olivia Brown", badge: "PEP06", period: "June 2026", gross: 6600, deductions: 880, net: 5720, status: "Confirmed" },
];

export const CANDIDATES = [
  { id: 1, name: "Daniel Cooper", email: "daniel.cooper@example.com", job: "Software Engineer", stage: "Interview", recruitment: "IT Hiring 2026", rating: 4 },
  { id: 2, name: "Grace Hall", email: "grace.hall@example.com", job: "UI/UX Designer", stage: "Applied", recruitment: "Design Hiring", rating: 3 },
  { id: 3, name: "Henry Clark", email: "henry.clark@example.com", job: "Accountant", stage: "Hired", recruitment: "Finance Hiring", rating: 5 },
  { id: 4, name: "Chloe Lewis", email: "chloe.lewis@example.com", job: "Sales Executive", stage: "Test", recruitment: "Sales Hiring 2026", rating: 4 },
  { id: 5, name: "Jack Walker", email: "jack.walker@example.com", job: "DevOps Engineer", stage: "Interview", recruitment: "IT Hiring 2026", rating: 3 },
  { id: 6, name: "Lily Young", email: "lily.young@example.com", job: "Content Strategist", stage: "Applied", recruitment: "Marketing Hiring", rating: 2 },
];

export const PIPELINE_STAGES = ["Applied", "Test", "Interview", "Hired"];

export const NOTIFICATIONS = [
  { id: 1, text: "Emma Watson requested Sick Leave", time: "5 minutes ago" },
  { id: 2, text: "Payslip for June 2026 is ready", time: "1 hour ago" },
  { id: 3, text: "New candidate applied for Software Engineer", time: "2 hours ago" },
  { id: 4, text: "Adam Luis checked in", time: "Today, 09:02 AM" },
];
