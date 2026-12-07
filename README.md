# Helios Dashboard

A dark-first fintech & SaaS workspace admin dashboard built with **React 19**, **Vite 8**, **Tailwind CSS v4**, **Recharts**, **Headless UI**, **Framer Motion**, and **Lucide React**.

---

## Tech Stack

| Layer | Technology | Notes |
| --- | --- | --- |
| Framework | React 19 (`react`, `react-dom`) | StrictMode, `React.lazy()` route splitting |
| Build Tool | Vite 8 (`@vitejs/plugin-react`) | Manual vendor chunking (`vendor-react`, `vendor-charts`, `vendor-motion`, `vendor-ui`, `vendor-misc`) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) | Pure standard Tailwind utilities + dynamic `@theme inline` `--color-primary-*` scale |
| Typography | `Plus Jakarta Sans` & `JetBrains Mono` | Loaded via Google Fonts in `index.html`; `tabular-nums` enabled globally |
| Routing | React Router v7 (`react-router-dom`) | Nested `DashboardLayout` with lazy-loaded views & fallback `404` catch-all |
| Data Viz | Recharts 3 | `AreaChartCard`, `BarChartCard`, `LineChartCard`, `PieChartCard`, `BubbleChartCard`, `ComposedChartCard` |
| Motion & Scroll | Framer Motion 12 + Lenis | `SplashLoader` boot transition, smooth drawer/sidebar animation, Lenis smooth wheel scroll |
| Icons & UI | Lucide React (`strokeWidth={1.5}`), Headless UI, `react-hot-toast` | Consistent icon stroke weight and accessible modal/dropdown primitives |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server (port 5173)
npm run dev

# Run ESLint across the repository
npm run lint

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## Project Structure

```text
src/
├── App.jsx                        # Boot SplashLoader + Lenis smooth scroll lifecycle
├── main.jsx                       # React root, BrowserRouter, ThemeProvider
├── index.css                      # Tailwind v4 setup, @theme tokens, CSS color palettes & spinner keyframes
├── routes/
│   └── routespath.jsx             # Declarative STANDALONE_ROUTES & DASHBOARD_ROUTES (React.lazy)
└── components/
    ├── context/
    │   └── themecontext.jsx       # Theme mode (dark/light), direction (LTR/RTL), dynamic primary color CSS vars
    ├── Layout/
    │   ├── dashboard.jsx          # Main shell (ambient radial canvas, Sidebar, Navbar, Outlet, Footer, RightBar)
    │   ├── sidebar.jsx            # Collapsible/hover navigation rail with pinned Workspace settings
    │   ├── navbar.jsx             # Sticky header, search shortcut (/), notifications, messages, profile menu
    │   ├── rightbar.jsx           # Theme customizer drawer (dark/light, LTR/RTL, sticky navbar, 12 color presets + hex picker)
    │   ├── footer.jsx             # Sticky glass footer
    │   ├── menudata.jsx           # Sidebar navigation tree
    │   └── stylehelpers.jsx       # Shared layout class builders
    ├── ui/                        # Reusable UI primitives
    │   ├── accordion.jsx
    │   ├── alerts.jsx
    │   ├── avatars.jsx
    │   ├── badges.jsx
    │   ├── brandlogo.jsx          # Helios light/dark/compact PNG brand logo
    │   ├── breadcrumbs.jsx
    │   ├── buttons.jsx
    │   ├── card.jsx               # Unified ambient frosted-glass Card component
    │   ├── charts.jsx             # Responsive Recharts card wrappers
    │   ├── dropdowns.jsx
    │   ├── innercard.jsx          # Nested card surfaces (default, glass, flat, ambient, gradient, etc.)
    │   ├── input.jsx
    │   ├── modals.jsx             # Headless UI Dialog + drawer modes
    │   ├── pageheader.jsx         # Shared dashboard PageHeader + Breadcrumbs
    │   ├── pageloader.jsx         # First-load SplashLoader & lazy RouteSpinner
    │   ├── pagination.jsx
    │   ├── progressbars.jsx
    │   ├── searchinput.jsx        # Shared frosted-pill SearchInput with clear button
    │   ├── spinner.jsx
    │   └── table.jsx              # Sortable, striped, responsive Table component
    ├── pages/
    │   ├── dashboard/             # 10 workspace pages (overview, analytics, billing, invoices, security, etc.)
    │   ├── auth/                  # AuthShell + login, register, forgotPassword, resetpassword, verifyemail
    │   └── errors/                # 404 & 500 error pages
    ├── uielements/                # 15 interactive UI showcase pages
    └── mokdata/                   # Page-aligned JSON datasets (*Data.json)
```

---

## Architecture & Design Conventions

### 1. Theme & Dynamic `primary` Palette
- `ThemeProvider` (`src/components/context/themecontext.jsx`) manages `theme` (`"dark"` by default), `direction` (`"ltr"` / `"rtl"`), and `primaryColor`.
- Selecting a preset or custom hex color in the **Theme customizer** right sidebar (`src/components/Layout/rightbar.jsx`) updates `--primary-color`, `--primary-rgb`, and `--primary-50` through `--primary-950` on `document.documentElement`.
- `Card` (`src/components/ui/card.jsx`), `DashboardLayout` (`src/components/Layout/dashboard.jsx`), `Sidebar`, `Navbar`, `Footer`, and `SplashLoader` all consume Tailwind `primary-*` tokens so changing the accent color updates the entire shell and frosted-glass surfaces together.

### 2. Adding a New Page or Route
1. Create your page component under `src/components/pages/dashboard/` (or `uielements/`).
2. Use `PageHeader` (`src/components/ui/pageheader.jsx`) for consistent title, subtitle, and breadcrumb alignment, and `SearchInput` (`src/components/ui/searchinput.jsx`) for table/list filtering.
3. Add a `lazy(() => import(...))` entry and register `{ path, Component }` in `DASHBOARD_ROUTES` inside `src/routes/routespath.jsx`.
4. Add its navigation entry in `src/components/Layout/menudata.jsx`.

### 3. Styling Guidelines
- Use **standard Tailwind CSS utility classes**; avoid arbitrary `[...]` values, custom CSS wrapper classes, and static inline `style={{...}}` attributes.
- Use `lucide-react` icons consistently with `strokeWidth={1.5}`.
- Keep scrollable overlay containers (such as sidebars and drawers) tagged with `data-lenis-prevent` so Lenis does not capture wheel or touch events inside them.

---

## Routes Overview

- **Dashboards & Operations**: `/`, `/overview`, `/analytics`, `/security`, `/invoices`, `/billing`, `/verification`, `/service-status`, `/support-ticket`, `/approvals`, `/settings`, `/tables`, `/charts`
- **UI Elements Showcase (`/ui-elements/*`)**: `accordion`, `alerts`, `avatars`, `badges`, `breadcrumbs`, `buttons`, `card`, `dropdowns`, `input`, `modals`, `pagination`, `progressbars`, `spinner`
- **Auth & System Pages**: `/login`, `/register`, `/forgot-password`, `/reset-password`, `/verify-email`, `/404`, `/500`
