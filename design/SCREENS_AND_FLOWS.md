# BudgetFlow — Wireframes, High-Fidelity Screen Specs & Responsive Layouts

**Owner:** Gagan (UI/UX Designer)  
**Scope:** All 12 required screens across Desktop (`1440px`), Tablet (`768px`), and Mobile (`390px`)  
**Currency:** `₹` (INR) formatted in Indian numbering (`₹1,25,000.00`)

---

## Navigation & User Flow Map

```text
[1. Landing Page (/)]
   ├── "Get Started" ──▶ [3. Registration (/register)] ──▶ [4. Main Dashboard (/dashboard)]
   └── "Sign In"     ──▶ [2. Login (/login)]           ──▶ [4. Main Dashboard (/dashboard)]

Authenticated Shell (Sidebar + Topbar + Mobile Bottom Bar):
   ├── [4. Dashboard (/dashboard)]
   ├── [5. Budget Management (/budgets)]
   ├── [6. Expense Tracking (/expenses)]
   ├── [7. Income Tracking (/income)]
   ├── [8. Savings Goals (/savings-goals)]
   ├── [9. Analytics & Reports (/analytics)]
   ├── [10. Transaction History (/transactions)]
   ├── [11. Notifications (/notifications)]
   └── [12. User Profile & Settings (/settings)]
```

---

## Screen 1: Landing Page (`/`)
- **Purpose:** Convert visitors with clear value proposition and preview of the INR budget dashboard.
- **Wireframe Structure:**
  1. **Top Navbar (`72px`):** Brand logo left; anchor links (`Features`, `How It Works`, `Security`) center; `Sign In` (Ghost) + `Get Started Free` (Primary `#0F766E`) right.
  2. **Hero Section (2-column split on desktop):**
     - Left: Eyebrow pill `"Built for Smart Personal Finance in ₹"`, H1 `"Master Your Monthly Budget, Expenses & Savings"`, concise subcopy, Primary CTA `"Start Planning Free"` + Secondary `"Sign In"`, trust line `"Real-time budget alerts • Goal tracking • INR ready"`.
     - Right: Elevated dashboard preview mockup card showing sample `Total Balance ₹2,48,500.00`, mini donut chart, and `Monthly Budget 68% Used` bar.
  3. **Features Grid (3×2 cards):** Income & Expense Tracking, Smart Category Budgets, Savings Goal Milestones, Visual Spending Analytics, Automated Budget Alerts, Unified Transaction Ledger.
  4. **How It Works (3-step horizontal strip):** `1. Set Monthly Budgets` -> `2. Log Income & Expenses` -> `3. Track Goals & Insights`.
  5. **Footer:** Brand mark, quick links, team/project attribution (`BudgetFlow — WAD Hackathon`).
- **Responsive:**
  - *Tablet:* Hero stacks vertically (`text-center`), features grid becomes 2 columns.
  - *Mobile:* Single column, navbar collapses to logo + hamburger/Sign In CTA, hero preview scales to `100%` width.

---

## Screen 2: Login Page (`/login`)
- **Purpose:** Secure user sign-in with clear validation and error recovery.
- **Wireframe & Layout (Split Screen Desktop / Centered Card Mobile):**
  - **Left Brand Panel (`45%` width on desktop, `#0F172A`):** Logo, fintech tagline, 1 summary stat card (`"Stay on top of every rupee"`), subtle teal radial accent. Hidden on `< 960px`.
  - **Right Form Panel (`55%` width, `#FFFFFF`):** Centered card (`max-width: 420px`).
    - Header: `"Welcome back"` + `"Sign in to manage your budgets and expenses"`.
    - Fields:
      - `Email Address` (required, email validation)
      - `Password` (required, show/hide eye toggle)
      - Inline row: `Remember me` checkbox (left) + `Forgot password?` link/helper (right — ensure functional modal/notice or remove if unsupported by backend; confirm with Kishore).
    - Submit: Full-width `lg` Primary button `"Sign In"` (shows loading spinner on submit).
    - Inline Form Error Banner (`#FEF2F2`): e.g., `"Invalid email or password. Please try again."`
    - Footer link: `"Don't have an account? Create one"` -> `/register`.

---

## Screen 3: Registration Page (`/register`)
- **Purpose:** Account creation with password strength feedback.
- **Wireframe & Layout (Matches Login Split Screen):**
  - Fields inside `max-width: 440px` form:
    - `Full Name` (min 2 chars)
    - `Email Address` (valid email format)
    - `Monthly Income Target (Optional, ₹)` or keep minimal (`Full Name`, `Email`, `Password`, `Confirm Password`) — confirm with Kishore/Furqan schema!
    - `Password` (min 8 chars + visual 4-segment strength meter: Weak / Fair / Good / Strong)
    - `Confirm Password` (live match validation)
    - `Terms` checkbox (`"I agree to the Terms & Privacy Policy"`)
  - Primary CTA: `"Create Account"` -> routes to `/dashboard` (with empty-state onboarding prompt if user has 0 records).
  - Footer link: `"Already have an account? Sign In"` -> `/login`.

---

## Screen 4: Main Financial Dashboard (`/dashboard`)
- **Purpose:** Centralized executive overview of financial health in `₹`.
- **Required Visual Elements Checklist (All 9 included):**
  1. **Total Balance**
  2. **Total Income**
  3. **Total Expenses**
  4. **Monthly Budget**
  5. **Savings Progress**
  6. **Expense Distribution**
  7. **Monthly Spending Trends**
  8. **Recent Transactions**
  9. **Budget Alerts**

- **Desktop (`1440px`) Layout:**
  - **Header Row:** `"Financial Overview"` + Month Selector (`December 2026`) + `+ Add Income` (Secondary) + `+ Add Expense` (Primary).
  - **Row 1 — Budget Alerts Banner (conditional when >=80%):** Dismissible warning/danger strip (`"Alert: Food & Dining is at 88% (₹10,560 / ₹12,000)"` + `"View Alerts"`).
  - **Row 2 — 4 KPI Cards (4-column equal grid):**
    1. `Total Balance`: `₹2,48,500.00` (Teal wallet badge, `+₹18,400 net this month`)
    2. `Total Income`: `₹95,000.00` (Emerald arrow-up badge, `+5.5% vs Nov`)
    3. `Total Expenses`: `₹48,320.00` (Red arrow-down badge, `-3.2% vs Nov`)
    4. `Monthly Budget`: `₹65,000.00` cap — `"₹48,320 spent (74.3%)"` + inline progress bar (`₹16,680 left`)
  - **Row 3 — Charts Split (8 cols + 4 cols):**
    - Left (`66%`): **Monthly Spending Trends** card (Income vs Expenses 6-month area/bar chart + timeframe toggle `6M | 12M`).
    - Right (`34%`): **Expense Distribution** card (Donut chart with `₹48,320` center total + top 5 category legend rows).
  - **Row 4 — Bottom Split (5 cols + 7 cols):**
    - Left (`42%`): **Savings Progress** card (Overall goal completion bar + top 3 active savings goals with `₹` saved / target + `"Manage Goals"` link) + **Budget Alerts Summary** widget if multiple alerts exist.
    - Right (`58%`): **Recent Transactions** card (Latest 6 transactions showing icon, title, category pill, date, and `+₹` / `-₹` amount + `"View All"` link -> `/transactions`).
- **Responsive:**
  - *Tablet (`768px`):* KPI grid becomes 2×2; charts stack (`100%` width each); Savings & Recent Transactions stack vertically.
  - *Mobile (`390px`):* KPI cards stack 1-per-row (or 2×2 compact cards); charts full width with horizontal legend below donut; Recent Transactions uses compact mobile list items.

---

## Screen 5: Budget Management (`/budgets`)
- **Purpose:** Create, edit, delete, and monitor overall & category-wise monthly budgets.
- **Desktop Layout:**
  - **Header:** `"Budget Management"` + Month Filter + `+ Create Budget` Primary button.
  - **Top Summary Strip (3 cards):** `Total Budgeted (₹65,000.00)`, `Total Spent (₹48,320.00)`, `Remaining Budget (₹16,680.00)` with overall progress bar.
  - **Category Budget Cards Grid (3 columns desktop / 2 tablet / 1 mobile):**
    - Each card displays: Category Icon + Name (e.g., `Food & Dining`), Status Badge (`On Track` / `Near Limit` / `Over Budget`), `₹10,560 / ₹12,000`, Progress Bar, `"₹1,440 remaining"` (or `"₹850 over limit"` in red), and Edit / Delete icon buttons.
  - **Create / Edit Budget Modal (`480px`):**
    - Category Select (`Food & Dining`, `Rent & Housing`, `Transport`, `Utilities`, `Shopping`, `Health`, `Entertainment`, `Other`)
    - Monthly Limit (`₹` input, `> 0`)
    - Month / Period (`YYYY-MM`)
    - Alert Threshold (`80%` default slider/select)
    - Validation: Prevent duplicate budget for same category + month (or offer to update existing).

---

## Screen 6: Expense Tracking (`/expenses`)
- **Purpose:** Log, filter, edit, and delete expense entries.
- **Desktop Layout:**
  - **Header:** `"Expense Tracking"` + `+ Add Expense` Primary button.
  - **Summary Strip (3 KPI cards):** `This Month Expenses`, `Average Daily Spend`, `Highest Expense Category`.
  - **Filter Toolbar:** Search by title/notes, Category filter, Date Range (`From` – `To`), Payment Mode (`UPI`, `Card`, `Cash`, `NetBanking`), `Reset Filters`.
  - **Expense Table:** Columns: `Date`, `Title & Notes`, `Category` (colored dot pill), `Payment Mode`, `Amount (-₹...)`, `Actions (Edit / Delete)`.
  - **Add / Edit Expense Modal (`520px`):**
    - Title/Description (required), Amount (`₹`, `> 0`), Category (required), Date (ISO `YYYY-MM-DD`, required), Payment Mode, Optional Notes.
    - Inline warning if adding this expense pushes the category budget >= 80% or >= 100%.

---

## Screen 7: Income Tracking (`/income`)
- **Purpose:** Record and categorize income streams (Salary, Freelance, Investments, Bonus, Other).
- **Desktop Layout:**
  - **Header:** `"Income Tracking"` + `+ Add Income` Primary button.
  - **Summary Strip (3 KPI cards):** `This Month Income`, `Total YTD Income`, `Primary Income Source`.
  - **Visual Breakdown + Table:** Optional compact horizontal bar showing Income by Source (`Salary 78%`, `Freelance 16%`, `Dividends 6%`) above the Income Table.
  - **Filter Toolbar:** Search, Source Filter, Date Range, Sort (`Newest`, `Highest Amount`).
  - **Income Table:** `Date`, `Source Title`, `Category Pill` (`Salary`, `Freelance`, `Business`, `Investment`, `Other`), `Received Via`, `Amount (+₹...)`, `Actions (Edit / Delete)`.
  - **Add / Edit Income Modal (`500px`):** Title/Source, Amount (`₹`, `> 0`), Category, Date (`YYYY-MM-DD`), Account/Method, Notes.

---

## Screen 8: Savings Goals (`/savings-goals`)
- **Purpose:** Set target amounts & deadlines, contribute funds, and track progress visually.
- **Desktop Layout:**
  - **Header:** `"Savings Goals"` + `+ New Goal` Primary button.
  - **Top Overview Strip:** `Total Saved Across Goals (₹1,35,000.00)`, `Active Goals (4)`, `Completed Goals (1)`.
  - **Goals Card Grid (2 or 3 columns):**
    - Each Goal Card includes:
      - Icon + Goal Name (e.g., `"Emergency Fund"`, `"Laptop Upgrade"`, `"Goa Trip"`) + Priority/Status Pill (`Active` / `Completed` / `Behind Schedule`)
      - Target Date (`Target: 31 Mar 2027`)
      - Large `₹` Progress: `"₹85,000.00 / ₹1,50,000.00"` (`56.7%`)
      - Progress bar (`#4F46E5` or `#059669` at 100%)
      - Suggested monthly savings helper (`"Save ₹16,250/mo to hit target on time"`)
      - Actions: `+ Add Funds` (Primary soft button), `Edit`, `Delete`.
  - **Modals:**
    - `Create / Edit Goal Modal`: Goal Name, Target Amount (`₹`), Initial/Current Saved (`₹`), Target Date (`YYYY-MM-DD`), Category/Icon.
    - `Add Contribution Modal`: Amount to add (`₹`), Date, Optional Note -> updates progress bar immediately.

---

## Screen 9: Analytics and Reports (`/analytics`)
- **Purpose:** Deep-dive visual reports on cash flow, savings rate, and category trends.
- **Desktop Layout:**
  - **Header:** `"Analytics & Reports"` + Period Selector (`This Month`, `Last 3 Months`, `Last 6 Months`, `This Year`, `Custom Range`) + `Export CSV` Secondary button (confirm export availability with Kishore).
  - **Row 1 — 4 Insight KPIs:** `Net Cash Flow (₹)`, `Savings Rate (%)`, `Budget Adherence (%)`, `Avg Monthly Expense (₹)`.
  - **Row 2 — Primary Charts (2 equal columns):**
    - Left: `Income vs. Expenses Trend` (Grouped Bar / Area Chart)
    - Right: `Category-Wise Spending Breakdown` (Donut + Horizontal Ranked Bars)
  - **Row 3 — Budget vs. Actual Comparison Table/Chart:** Category, Budgeted (`₹`), Actual (`₹`), Variance (`+₹` / `-₹`), Utilization `%`.
- **Responsive:** All charts stack 1-per-row on Tablet and Mobile with scrollable/cardized variance summary.

---

## Screen 10: Transaction History (`/transactions`)
- **Purpose:** Unified searchable ledger combining all Income, Expense, and Savings Contribution records.
- **Desktop Layout:**
  - **Header:** `"Transaction History"` + Search Bar + `Export CSV` + `+ Add Transaction`.
  - **Comprehensive Filter Bar:** Type Tabs (`All` | `Income` | `Expenses` | `Savings`), Category Multi/Single Select, Date From–To, Min–Max `₹` Amount, Sort dropdown.
  - **Ledger Table:** Checkbox (optional), `Date & Time`, `Description`, `Category`, `Type Badge` (`Income` / `Expense`), `Method`, `Amount` (`+₹` / `-₹`), `Actions (View / Edit / Delete)`.
  - **Pagination Footer:** `"Showing 1–15 of 142 transactions"` + Prev / Page Numbers / Next.
- **Mobile:** Segmented type tabs + search input + filter bottom sheet trigger + stacked mobile transaction cards.

---

## Screen 11: Notifications (`/notifications`)
- **Purpose:** Actionable financial alerts (budget thresholds, overspending, goal milestones, upcoming reminders).
- **Desktop Layout (`max-width: 920px` centered inside content shell):**
  - **Header:** `"Notifications"` + Unread counter pill (`"3 Unread"`) + `"Mark all as read"` Ghost button.
  - **Filter Tabs:** `All` | `Unread` | `Budget Alerts` | `Goal Milestones`.
  - **Notification Feed List:** Each item card shows:
    - Left: Status icon badge (`#D97706` Warning for 80% budget, `#DC2626` Danger for 100%+, `#059669` Success for goal milestone)
    - Center: Bold Title, concise body with exact `₹` values, relative + formatted timestamp (`"2 hours ago • 10 Dec 2026"`), contextual deep-link (`"View Budget"` / `"View Goal"`)
    - Right: Unread blue/teal dot + `"Mark read"` / Dismiss button.
  - **Empty State:** `"You're all caught up! No new budget alerts or notifications."`

---

## Screen 12: User Profile and Settings (`/settings`)
- **Purpose:** Manage profile details, password security, notification preferences, and budget defaults.
- **Desktop Layout (Left Vertical Sub-Nav `220px` + Right Settings Card Stack `max-width: 720px`):**
  - **Section 1 — Profile Information:** Avatar initials upload/preview, Full Name, Email Address (read-only or editable per backend auth rules), Phone (optional), `"Save Changes"` Primary button.
  - **Section 2 — Financial Preferences:** Display Currency (`INR ₹` locked/default), Default Monthly Budget Cap (`₹`), Budget Alert Threshold (`75% | 80% | 90%`).
  - **Section 3 — Notification Preferences (Toggles):**
    - Budget Warning Alerts (80% threshold)
    - Budget Exceeded Alerts (100% threshold)
    - Savings Goal Milestone Alerts
    - Weekly Summary Digest
  - **Section 4 — Security:** Current Password, New Password, Confirm New Password + `"Update Password"` button.
  - **Section 5 — Danger Zone (separated `#FEF2F2` border card):** `"Sign Out of All Sessions"` / `"Delete Account"` (with strict confirmation modal — confirm scope with Kishore).
- **Responsive:** Sub-navigation converts to horizontal scrollable tabs above cards on Tablet and Mobile.
