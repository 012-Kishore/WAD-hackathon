# BudgetFlow — Component Library & UI Specifications

**Owner:** Gagan (UI/UX Designer)  
**Target Implementation:** React.js + CSS3 (Sahil)  
**Iconography:** Lucide React (`20px` default in buttons/nav, `16px` inline, `24px` KPI headers, `1.75px` stroke width)  
**Charts:** Recharts or Chart.js (responsive SVG/Canvas containers)

---

## 1. Navigation & App Shell

### 1.1 Desktop Sidebar (`width: 260px`, fixed left, `#0F172A`)
- **Top Brand Header (`64px` height):** BudgetFlow logo mark (`32x32` `#0F766E` rounded square + white wallet/trend icon) + `"BudgetFlow"` (`18px SemiBold`, `#FFFFFF`).
- **Primary Navigation Items (`44px` height, `12px 14px` padding, `10px` radius, `4px` vertical gap):**
  1. `Dashboard` (`/dashboard`) — `LayoutDashboard` icon
  2. `Budgets` (`/budgets`) — `PieChart` icon
  3. `Expenses` (`/expenses`) — `ArrowDownCircle` icon
  4. `Income` (`/income`) — `ArrowUpCircle` icon
  5. `Savings Goals` (`/savings-goals`) — `Target` icon
  6. `Analytics` (`/analytics`) — `BarChart3` icon
  7. `Transactions` (`/transactions`) — `ReceiptText` icon
- **Bottom Utility Section (pinned above user card):**
  8. `Notifications` (`/notifications`) — `Bell` icon + unread count badge pill (`#DC2626` BG, `#FFFFFF` text)
  9. `Settings` (`/settings`) — `Settings` icon
- **User Footer Card:** Avatar initials circle (`36px`, `#0F766E`), User Name (`14px Medium #FFFFFF`), Email (`12px #94A3B8`), Logout icon button (`LogOut`).
- **States:**
  - *Default:* Text `#CBD5E1`, transparent BG
  - *Hover:* BG `#1E293B`, text `#FFFFFF`
  - *Active:* BG `#0F766E`, text `#FFFFFF`, left `3px` indicator pill `#5EEAD4`

### 1.2 Topbar (`height: 64px`, `#FFFFFF`, `1px solid #E2E8F0` bottom border)
- **Left:** Mobile/Tablet hamburger toggle (`< 1200px`) + Current Page Title (`Heading / H2`) + Breadcrumb/Subtitle.
- **Right:**
  - Global Month/Period Selector pill (`December 2026`, calendar icon)
  - Quick Action `+ Add Transaction` Primary Button (`#0F766E`)
  - Notification Bell button with red unread dot -> opens dropdown preview or routes to `/notifications`
  - Profile Avatar dropdown -> `/settings` / Logout

### 1.3 Tablet (`768px – 1199px`) & Mobile (`< 768px`) Navigation
- **Tablet:** Collapsible `76px` icon rail (tooltips on hover) with expand toggle; overlays as `260px` drawer when opened.
- **Mobile Bottom Tab Bar (`height: 64px`, fixed bottom, `#FFFFFF`, top border `#E2E8F0`):**
  1. `Home` (`/dashboard`)
  2. `Expenses` (`/expenses`)
  3. `+ Add` (center elevated `44px` circular `#0F766E` quick-log button -> opens Expense/Income modal)
  4. `Budgets` (`/budgets`)
  5. `More` (opens slide-up sheet/drawer with `Income`, `Savings Goals`, `Analytics`, `Transactions`, `Notifications`, `Settings`, `Logout`)

---

## 2. Buttons

| Variant | Background | Text | Border | Hover | Usage |
|---|---|---|---|---|---|
| **Primary** | `#0F766E` | `#FFFFFF` | None | `#0D625B` | Primary CTAs (`Save Budget`, `Add Expense`, `Sign In`) |
| **Secondary** | `#FFFFFF` | `#0F172A` | `1px solid #CBD5E1` | `#F8FAFC` | Cancel, Export CSV, Filter toggle |
| **Subtle / Ghost** | `transparent` | `#475569` | None | `#F1F5F9` | Table row actions, icon buttons, back links |
| **Destructive** | `#DC2626` | `#FFFFFF` | None | `#B91C1C` | Delete confirmation modal (`Delete Expense`) |
| **Destructive Outline** | `#FFFFFF` | `#DC2626` | `1px solid #FECACA` | `#FEF2F2` | Secondary delete triggers |

- **Sizes:**
  - `sm`: height `34px`, padding `0 12px`, `13px Medium`, radius `8px`
  - `md` (default): height `40px`, padding `0 16px`, `14px Medium`, radius `10px`
  - `lg`: height `48px`, padding `0 20px`, `15px SemiBold`, radius `10px` (Landing CTA & Auth submit)
- **Required States:** `Default`, `Hover`, `Focus` (`--shadow-focus`), `Disabled` (`opacity: 0.55; cursor: not-allowed`), `Loading` (inline spinner + `"Saving..."` disabled state).

---

## 3. Form Inputs, Selects & Validation

- **Text / Number / Currency Input:**
  - Height: `42px`, radius `10px`, BG `#FFFFFF`, border `1px solid #CBD5E1`, padding `0 14px`, font `14px Regular #0F172A`.
  - **Currency Prefix Variant:** Left fixed addon box `₹` (`#F1F5F9` BG, `#475569` text, `tabular-nums` input).
  - **Label:** `13px Medium #0F172A`, `6px` above input, optional red `*` for required fields.
  - **Focus State:** Border `#0F766E`, box-shadow `0 0 0 3px rgba(15, 118, 110, 0.18)`.
  - **Error State:** Border `#DC2626`, helper text below (`12px #DC2626`, `AlertCircle` `14px` icon).
- **Select / Category Dropdown:** Same `42px` height, right `ChevronDown` icon, category color dot + label inside options.
- **Date Picker:** Native/custom ISO `YYYY-MM-DD` value, formatted display, `Calendar` icon right-aligned.
- **Search Input:** `38px` height, `Search` icon left, clear `×` button when non-empty.
- **Toggle Switch (Settings):** `44x24px` pill, `#CBD5E1` off, `#0F766E` on, `20px` white thumb.

---

## 4. Cards & Data Visualizations

### 4.1 KPI Summary Card
- **Container:** `#FFFFFF`, `1px solid #E2E8F0`, radius `14px`, padding `20px`, `--shadow-xs`.
- **Top Row:** Label (`13px Medium #64748B`) + `36x36px` soft-tinted icon badge (e.g., `#ECFDF5` for Income, `#FEF2F2` for Expense).
- **Middle:** Primary `₹` value (`26px Bold #0F172A`, `tabular-nums`).
- **Bottom:** Delta badge (`+8.4% vs last month` in `#059669` or `#DC2626`) + short context note (`Updated today`).

### 4.2 Progress Bar Card (Monthly Budget & Savings Goals)
- **Track:** Height `10px` (or `8px` compact), radius `9999px`, BG `#E2E8F0`.
- **Fill Color Rules:**
  - Budgets: `< 80%` -> `#0F766E`; `80% – 99%` -> `#D97706`; `>= 100%` -> `#DC2626`.
  - Savings Goals: `#4F46E5` (or `#059669` when `100%` completed).
- **Labels:** Left `"₹32,400 spent of ₹40,000"` (`13px Medium`); Right `"81%"` bold pill.

### 4.3 Chart Specifications
1. **Expense Distribution (Donut Chart):**
   - Outer diameter `200px`, inner cutout `64%`, `2px` white gap between slices.
   - Center callout: `"Total Spent"` (`12px #64748B`) + `"₹48,320.00"` (`18px Bold #0F172A`).
   - Legend: Vertical list right-aligned on desktop (stacked below on mobile) showing color dot, category name, `₹` amount, and `%` share.
   - Tooltip: Dark `#0F172A` pill showing category, `₹` amount, and `%`.
2. **Monthly Spending Trends (Dual-Series Area / Grouped Bar Chart):**
   - Height `280px` desktop (`220px` mobile).
   - X-axis: Last 6 or 12 months (`Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`).
   - Y-axis: Compact `₹` labels (`₹0`, `₹25k`, `₹50k`, `₹75k`, `₹1L`), dashed horizontal gridlines `#E2E8F0`.
   - Series: Income (`#059669`) vs Expenses (`#DC2626`) or Planned Budget vs Actual Spend (`#0F766E` / `#4F46E5`).

---

## 5. Tables, Badges, Alerts & Feedback States

### 5.1 Financial Data Table
- Header row: `#F1F5F9` BG, `12px SemiBold #475569` uppercase (`0.04em` tracking), `44px` height.
- Body rows: `#FFFFFF`, `56px` height, `1px solid #E2E8F0` bottom divider, hover `#F8FAFC`.
- Columns: Date (`DD MMM YYYY`), Description & Category Badge, Payment Method / Account, Type (`Income` / `Expense`), Amount (`tabular-nums`, right-aligned, `+₹` green / `-₹` red), Actions (`Edit`, `Delete` icon buttons).
- Mobile (`< 768px`): Converts automatically into stacked **Transaction List Cards** (title + category on left; `₹` amount + date on right) to prevent horizontal table overflow.

### 5.2 Status Badges & Alert Banners
- **Category / Status Pill:** `24px` height, `0 10px` padding, `9999px` radius, `12px Medium`.
  - `On Track`: BG `#ECFDF5`, text `#059669`, border `#A7F3D0`
  - `Near Limit (80%+)`: BG `#FFFBEB`, text `#D97706`, border `#FDE68A`
  - `Over Budget`: BG `#FEF2F2`, text `#DC2626`, border `#FECACA`
- **Inline Budget Alert Banner:** Full-width card with `4px` left accent border (`#D97706` or `#DC2626`), icon, concise message (`"Food & Dining reached 88% of your ₹12,000 monthly budget"`), and `"Adjust Budget"` link.

### 5.3 Loading, Empty & Error States (Required Across All Screens)
- **Loading State:** Pulse-animated `#E2E8F0` / `#F1F5F9` skeleton placeholders matching the exact KPI card, chart box, or 5-row table geometry (no generic full-screen spinners).
- **Empty State:** Centered card (`max-width: 420px`) with soft `#F0FDFA` icon circle (`48px`), clear headline (`"No expenses logged for December"`), 1-line guidance, and primary CTA (`"+ Add First Expense"`).
- **Error State:** Soft `#FEF2F2` banner/card with `#DC2626` icon, user-friendly explanation (never raw stack traces), and `"Retry"` secondary button.
- **Toast Notifications:** Bottom-right desktop / top-center mobile (`360px` max width, `4s` auto-dismiss, success/error/warning variants).
