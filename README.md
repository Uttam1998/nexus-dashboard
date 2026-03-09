# Nexus Dashboard

A modern, production-ready SaaS analytics dashboard built with React, TypeScript, and Vite. Designed to give businesses a centralized command center for monitoring revenue, users, projects, and customers -- all in one place.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## What Is Nexus Dashboard?

Most growing businesses juggle data across spreadsheets, CRMs, analytics tools, and project boards. Teams waste hours switching between tools and manually pulling reports.

**Nexus Dashboard solves this** by consolidating key business data into a single, clean, real-time interface.

---

## Features

### Real-Time KPI Metrics

Four headline cards showing Total Revenue, Active Users, Conversion Rate, and Monthly Growth -- each with trend indicators and sparkline charts for instant insight.

### Revenue & Growth Analytics

- Revenue trends over time plotted against targets (area chart)
- User acquisition broken down by month (bar chart)
- Revenue distribution by source: subscriptions, one-time, add-ons, services

### Advanced Analytics Suite

- Traffic source breakdown (organic, direct, social, referral, email)
- Device usage statistics (desktop, mobile, tablet)
- Session duration distribution
- Multi-metric growth tracking over custom periods

### Customer Management

A full-featured customer table with:

- Sorting by any column
- Global search and column filters
- Pagination (10 / 25 / 50 per page)
- Status badges: **Active** (green), **Inactive** (gray), **Churned** (red)
- Plan type and lifetime revenue per customer

### Project Tracking

Visual project cards in a responsive grid showing:

- Progress bars with percentages
- Team member avatars
- Priority labels and status badges
- Due dates
- Filter tabs: All, Active, Completed, On Hold

### Automated Reports

A report center to view, generate, and download:

- Analytics, financial, performance, and audit reports
- Status tracking: Ready, Generating, Scheduled
- One-click download for completed reports

### Settings & Preferences

- **Profile**: Update name, email, bio, and avatar
- **Notifications**: Toggle email, push, SMS, weekly digest, and security alerts
- **Appearance**: Light/dark theme selector, display density, language

### Dark / Light Theme

Full dark mode with glassmorphism styling. Preference is persisted across sessions.

### Responsive Design

Works seamlessly on desktop, tablet, and mobile. The sidebar collapses to icons on tablets and becomes a slide-out drawer on phones.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite 7 |
| Language | TypeScript 5.9 |
| Styling | TailwindCSS 4 |
| Routing | React Router 7 |
| Server State | TanStack Query (React Query) |
| Client State | Zustand |
| Charts | Recharts |
| Tables | TanStack Table |
| HTTP Client | Axios |
| Icons | Lucide React |
| Animations | Framer Motion |
| Code Quality | ESLint + Prettier |

---

## Project Structure

```
src/
  app/              App entry, providers, router
  components/
    ui/             Card, Button, Badge, Input, Skeleton, Avatar, EmptyState
    charts/         ChartCard (Recharts wrapper)
    table/          DataTable (TanStack Table wrapper)
    layout/         Sidebar, Navbar, SearchInput, AvatarDropdown
  features/
    dashboard/      MetricCard, ActivityTimeline
  hooks/            useDebounce, useMediaQuery
  layouts/          RootLayout (sidebar + navbar shell)
  pages/            6 lazy-loaded page components
  services/
    mock/           Mock data (users, analytics, projects, reports, activities)
  store/            Zustand stores (theme, sidebar, user)
  types/            Shared TypeScript interfaces
  utils/            cn(), formatCurrency(), formatDate()
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm 9+

### Installation

```bash
git clone https://github.com/Uttam1998/nexus-dashboard.git
cd nexus-dashboard
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
npm run preview
```

---

## Pages Overview

| Page | Route | Description |
|---|---|---|
| Dashboard | `/` | KPI cards, revenue/growth charts, activity timeline, quick stats |
| Analytics | `/analytics` | Traffic sources, growth trends, device usage, session duration |
| Customers | `/customers` | Searchable, sortable, filterable customer table with status badges |
| Projects | `/projects` | Project cards with progress bars, team avatars, and filter tabs |
| Reports | `/reports` | Report list with generate, download, and schedule actions |
| Settings | `/settings` | Profile, notification, and appearance preferences |

---

## Performance

- **Lazy loading** -- All pages are code-split and loaded on demand
- **Data caching** -- TanStack Query caches API responses (5 min stale time)
- **Memoization** -- Expensive components use `React.memo` to avoid re-renders
- **Debounced search** -- 300ms debounce on all search inputs
- **Optimized bundle** -- Vite tree-shakes and chunk-splits automatically

---

## CI / CD

Every push to `main` triggers:

1. **GitHub Actions** -- TypeScript type-check + production build
2. **Vercel** -- Automatic deployment to production

Pull requests get unique preview URLs from Vercel before merging.

---

## Who Is This For?

- **SaaS founders** monitoring MRR, churn, and growth
- **Product managers** tracking project progress and team output
- **Customer success teams** watching account health and engagement
- **Operations leads** who need one view of business performance

---

## License

MIT
