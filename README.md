# Horilla HR — Frontend Replica (Static Demo)

A **dummy, front-end-only** replica of the [Horilla HRMS](https://www.horilla.com/) UI,
built with **Next.js (App Router) + React**. No backend — every screen is driven by
static data in `/data`. It reuses Horilla's own compiled design system
(`oh-*` CSS classes) so the look and layout match the original.

## Run it

```bash
cd horilla-hr-frontend
npm install
npm run dev
```

Open the printed URL (e.g. http://localhost:3000). If port 3000 is busy,
Next picks the next free port (e.g. 3001).

## Login

Go to **`/login`**. Credentials are pre-filled as a demo — there is no auth,
so just click **Secure Sign-in** to land on the dashboard. "Logout" (profile
menu, top-right) returns you to the login screen.

## What's included

| Route | Screen |
|-------|--------|
| `/login` | Sign-in page (redirects to dashboard) |
| `/` | Dashboard — stat tiles, gender/department donut charts, weekly attendance bars, announcements, birthdays |
| `/employees` | Employee directory (searchable table) |
| `/attendance/list` | Attendance records |
| `/leave/requests` | Leave requests |
| `/leave/types` | Leave types |
| `/payroll/payslips` | Payslips |
| `/recruitment/candidates` | Candidates list |
| `/recruitment/pipeline` | Recruitment pipeline (kanban) |
| *every other sidebar link* | Styled placeholder screen (so navigation never 404s) |

The **sidebar** mirrors Horilla's real module structure (Recruitment,
Onboarding, Employee, Attendance, Leave, Payroll, Performance, Offboarding,
Assets, Help Desk, Project, Configuration), and the **navbar** has the
check-in/out toggle, settings, notifications, language, and profile dropdown.

## Structure

```
app/
  layout.js              # loads Horilla CSS + ionicons
  login/page.js          # sign-in
  (app)/
    layout.js            # sidebar + navbar shell
    page.js              # dashboard
    employees/…          # module pages with static data
    [...slug]/page.js    # generic placeholder for other routes
components/               # Sidebar, Navbar, AppShell, ListView, Charts
data/                    # all static/dummy data
public/ohr/              # Horilla's style.min.css, bootstrap, icons (copied)
```

## Notes

- Design system CSS (`public/ohr/css/style.min.css`) is copied verbatim from
  the Horilla project — that's what makes it look identical.
- Icons are the `ion-icon` web components (loaded from the ionicons CDN) plus
  Horilla's own SVG/PNG icons in `public/ohr/images/ui`.
- Charts are dependency-free inline SVG (no chart library needed).
