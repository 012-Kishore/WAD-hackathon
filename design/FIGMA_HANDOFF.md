# BudgetFlow — Figma & Developer Handoff Guide

**Owner:** Gagan (UI/UX Designer)  
**Branch:** `uiux-gagan`  
**Shared Repository:** `https://github.com/012-Kishore/WAD-hackathon`  
**Figma File:** [Budget Planning Web App — Design System & UI/UX](https://www.figma.com/design/l5Q6hQy6KN2wgCrMx1JbMp) (`file_key: l5Q6hQy6KN2wgCrMx1JbMp`)

> **Figma Status Note:** The live Figma design file ([`l5Q6hQy6KN2wgCrMx1JbMp`](https://www.figma.com/design/l5Q6hQy6KN2wgCrMx1JbMp)) is populated across 3 Starter-plan pages with 23 Color variables, 6 Spacing variables, 5 Radius variables, 9 Text styles, 4 Effect styles, the Component Library (`Button`, `StatusBadge`, `InputField`, `KPICard`, `AlertBanner`), 12 screen wireframes, all 12 high-fidelity desktop (`1440px`) screens, and Tablet (`768px`) & Mobile (`390px`) responsive screens. Note: post-fix re-screenshots and a final fill-cleanup pass on Page 02 hit Figma's Starter-plan MCP call limit, so review Page 02 (`02 — Responsive (Tablet & Mobile)`) visually in Figma before final sign-off.

---

## 1. Handoff Package Index (`design/`)

| File | Purpose | Primary Consumer |
|---|---|---|
| [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) | Color palette, WCAG contrast, typography (`Inter`), spacing, radii, breakpoints, INR (`₹`) rules | Sahil (Frontend) |
| [tokens.css](./tokens.css) | Ready-to-copy CSS custom properties (`:root`) + `.tabular-nums` helper | Sahil (Frontend) |
| [COMPONENT_SPECS.md](./COMPONENT_SPECS.md) | Sidebar/Topbar/Mobile nav, buttons, inputs, KPI cards, charts, tables, alerts, loading/empty/error states | Sahil (Frontend) |
| [SCREENS_AND_FLOWS.md](./SCREENS_AND_FLOWS.md) | Navigation flow, wireframes, desktop/tablet/mobile layouts for all 12 screens | Sahil, Kishore, Furqan |
| [FIGMA_HANDOFF.md](./FIGMA_HANDOFF.md) | Figma link, frame structure, API data expectations, and team coordination items | Entire Team |

---

## 2. Live Figma Page & Frame Structure (Starter Plan: 3 Pages)

File: `https://www.figma.com/design/l5Q6hQy6KN2wgCrMx1JbMp`

1. **`00 — Design System & Wireframes`** (`0:1`)
   - `01 — Design System & Tokens` (`3:56`): Color swatches, Inter typography scale, 4px spacing/radius grid, breakpoints
   - `02 — Component Library` (`3:150`): `Button` (4 variants), `StatusBadge` (3 variants), `InputField` (3 variants), `KPICard`, `AlertBanner`
   - `03 — Wireframes (All 12 Screens)` (`3:193`): 12-screen low-fidelity flow grid
2. **`01 — High-Fidelity Desktop (1440px)`** (`3:4`)
   - Screens `01`–`03`: Landing (`3:430`), Login (`3:485`), Registration (`3:510`)
   - Screens `04`–`07`: Main Financial Dashboard (`4:2`), Budget Management (`4:160`), Expense Tracking (`4:271`), Income Tracking (`4:346`)
   - Screens `08`–`12`: Savings Goals (`5:2`), Analytics & Reports (`5:91`), Transaction History (`5:157`), Notifications (`5:211`), User Profile & Settings (`5:272`)
3. **`02 — Responsive (Tablet & Mobile)`** (`3:5`)
   - Tablet (`768px`): Dashboard (`6:2`), Budget Management (`6:78`)
   - Mobile (`390px`): Landing (`6:101`), Login (`6:114`), Dashboard with bottom 5-tab bar (`6:129`), Expense List (`6:155`)

---

## 3. Data & API Expectations per Screen (For Kishore & Furqan)

To avoid frontend/backend integration mismatches, the UI assumes the following data contracts (confirm and adjust against Kishore's final REST API docs):

1. **Auth (`/login`, `/register`):**
   - Registration requires `name`, `email`, `password` (optional `monthlyBudgetTarget`).
   - Login returns authenticated user profile (`id`, `name`, `email`) + auth token/session.
2. **Dashboard (`/dashboard`):**
   - Summary endpoint for selected `month` (`YYYY-MM`): `totalBalance`, `totalIncome`, `totalExpenses`, `monthlyBudgetLimit`, `monthlyBudgetUsed`, `savingsTotalSaved`, `savingsTotalTarget`, `expenseByCategory[]`, `monthlyTrends[]` (6–12 months), `recentTransactions[]`, `budgetAlerts[]`.
3. **Budgets (`/budgets`):**
   - `category`, `limitAmount` (Number, INR), `spentAmount` (computed), `month` (`YYYY-MM`), `alertThresholdPercent` (default `80`).
4. **Expenses (`/expenses`) & Income (`/income`):**
   - `title`, `amount` (Number > 0, 2-decimal precision), `category`, `date` (ISO 8601 `YYYY-MM-DD`), `paymentMethod`, `notes`, `userId` (enforced server-side).
5. **Savings Goals (`/savings-goals`):**
   - `title`, `targetAmount`, `currentAmount`, `targetDate` (ISO 8601), `status` (`active` | `completed`), plus contribution action (`amount`, `date`, `note`).
6. **Transaction History (`/transactions`):**
   - Unified/merged paginated list supporting query filters: `type`, `category`, `startDate`, `endDate`, `search`, `minAmount`, `maxAmount`, `page`, `limit`, `sort`.
7. **Notifications (`/notifications`):**
   - `id`, `type` (`budget_warning` | `budget_exceeded` | `goal_milestone` | `system`), `title`, `message`, `isRead`, `createdAt` (ISO 8601), plus `markRead` & `markAllRead`.
8. **Settings (`/settings`):**
   - Update profile (`name`), update password (`currentPassword`, `newPassword`), notification preferences, default monthly budget cap.

---

## 4. Open Decisions to Confirm with Kishore & Furqan (Before Coding Integration)

1. **Categories:** Will the backend enforce a fixed enum of expense/income categories, or allow user-created custom categories? *(Current UI supports preset categories with colored badges; adding custom categories is a small modal extension if approved.)*
2. **Forgot Password / Delete Account:** Should `/login` include a live Forgot Password flow and `/settings` include Delete Account, or should those be omitted if out of hackathon MVP scope? *(Rule 18: do not leave nonfunctional buttons.)*
3. **CSV Export:** Confirm whether `/analytics` and `/transactions` export CSV on the frontend from fetched data or via a backend export endpoint.
4. **Currency & Rounding:** Confirm server-side storage uses numeric INR values rounded to 2 decimal places (`paise` accuracy) and Indian locale formatting (`en-IN`) is applied purely in UI presentation.

---

## 5. Implementation Notes for Sahil (Frontend)

- Copy `design/tokens.css` variables into your React app's `src/styles/tokens.css` (do not cross-import outside `src/`).
- Implement one shared `<AppShell />` layout wrapper containing `<Sidebar />`, `<Topbar />`, and `<MobileBottomNav />` so all 9 authenticated screens remain visually identical.
- Format every `₹` amount through a single helper `formatINR(amount)` using `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })`.
- Always implement **loading skeletons**, **empty states**, **inline form errors**, and **API retry banners** as specified in [COMPONENT_SPECS.md](./COMPONENT_SPECS.md).
