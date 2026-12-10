# BudgetFlow — UI/UX Design System

**Owner:** Gagan (UI/UX Designer)  
**Branch:** `uiux-gagan`  
**Figma Design File:** [Budget Planning Web App — Design System & UI/UX](https://www.figma.com/design/l5Q6hQy6KN2wgCrMx1JbMp)  
**Currency Standard:** Indian Rupee (`₹`, INR) with Indian numbering format (`en-IN`, 2 decimals, e.g., `₹1,45,250.00`)  
**API Date Standard:** ISO 8601 (`YYYY-MM-DD` / `YYYY-MM-DDTHH:mm:ss.sssZ`) — displayed as `DD MMM YYYY` in UI

---

## 1. Design Strategy & Aesthetic Direction

- **Brand Identity:** **BudgetFlow** — a modern, commercial-grade personal finance & budget planning web application.
- **Visual Language:** High-clarity slate surfaces (`#F8FAFC` canvas + `#FFFFFF` cards), crisp `1px` borders (`#E2E8F0`) over heavy drop shadows, deep emerald/teal primary brand (`#0F766E`) representing financial stability, and strict semantic color-coding for income (`#059669`), expenses (`#DC2626`), and budget threshold warnings (`#D97706`).
- **Financial Readability:** All monetary figures (`₹`), percentages, and dates in cards/tables use `font-variant-numeric: tabular-nums` so columns and KPI deltas align cleanly.

---

## 2. Color Palette & Accessibility Contrast

### 2.1 Brand & Accent
| Token | Hex | Usage | Contrast vs `#FFFFFF` |
|---|---|---|---|
| `--color-brand-primary` | `#0F766E` | Primary buttons, active nav, brand mark | **5.48:1 (AA Pass)** |
| `--color-brand-primary-hover` | `#0D625B` | Primary button hover state | **6.92:1 (AA Pass)** |
| `--color-brand-primary-soft` | `#F0FDFA` | Selected highlights, promo tint | — |
| `--color-brand-accent` | `#4F46E5` | Savings goals, secondary chart series | **6.29:1 (AA Pass)** |
| `--color-brand-accent-soft` | `#EEF2FF` | Goal icon badges, info pill BG | — |

### 2.2 Neutrals & Surfaces
| Token | Hex | Usage | Contrast vs `#FFFFFF` |
|---|---|---|---|
| `--color-bg-canvas` | `#F8FAFC` | App shell background | — |
| `--color-bg-surface` | `#FFFFFF` | Cards, modals, tables, inputs | — |
| `--color-bg-subtle` | `#F1F5F9` | Table headers, secondary buttons, skeleton base | — |
| `--color-bg-sidebar` | `#0F172A` | Desktop sidebar surface (high-contrast dark rail) | — |
| `--color-border-default` | `#E2E8F0` | Card borders, dividers, input borders | — |
| `--color-border-strong` | `#CBD5E1` | Hover borders, disabled controls | — |
| `--color-text-primary` | `#0F172A` | Headings, KPI values, primary labels | **17.85:1 (AAA)** |
| `--color-text-secondary` | `#475569` | Descriptions, table subtext, axis labels | **7.57:1 (AAA)** |
| `--color-text-muted` | `#64748B` | Captions, placeholders, timestamps | **4.76:1 (AA)** |

### 2.3 Semantic Financial Status
| Token | Text / Icon | Soft BG | Border | Usage |
|---|---|---|---|---|
| **Income / Healthy** | `#059669` | `#ECFDF5` | `#A7F3D0` | Income amounts, `+₹` badges, `<80%` budget bar |
| **Expense / Exceeded** | `#DC2626` | `#FEF2F2` | `#FECACA` | Expense amounts, `-₹` badges, `>=100%` budget alert |
| **Warning / Approaching** | `#D97706` | `#FFFBEB` | `#FDE68A` | `80%–99%` budget utilization alert |
| **Info / Savings** | `#2563EB` | `#EFF6FF` | `#BFDBFE` | Savings deposits, system notices |

### 2.4 Data Visualization Series
1. `#0F766E` — Housing & Utilities
2. `#4F46E5` — Food & Dining
3. `#0EA5E9` — Transport & Fuel
4. `#F59E0B` — Shopping & Lifestyle
5. `#EC4899` — Health & Education
6. `#64748B` — Miscellaneous / Other

---

## 3. Typography Specifications

**Primary Font:** `Inter` (Google Fonts: weights `400`, `500`, `600`, `700`).  
**Monospace / Reference IDs:** `JetBrains Mono` (fallback `monospace`).

| Style Name | Size / Line Height | Weight | Tracking | Usage |
|---|---|---|---|---|
| `Display / Hero` | `36px / 44px` | `700 Bold` | `-0.02em` | Landing hero headline, big balance callout |
| `Heading / H1` | `28px / 36px` | `700 Bold` | `-0.015em` | Page titles, KPI primary figures |
| `Heading / H2` | `22px / 30px` | `600 Semi Bold` | `-0.01em` | Section headers, modal titles |
| `Heading / H3` | `18px / 26px` | `600 Semi Bold` | `0em` | Card titles, chart headers |
| `Body / Large` | `16px / 24px` | `400 Regular` | `0em` | Auth/landing subtitles, empty state copy |
| `Body / Regular` | `14px / 22px` | `400 Regular` | `0em` | Table cells, form labels, descriptions |
| `Body / Medium` | `14px / 22px` | `500 Medium` | `0em` | Buttons, nav links, field labels |
| `Caption / Regular` | `12px / 16px` | `400 Regular` | `0.01em` | Timestamps, helper text, chart axis ticks |
| `Caption / Semibold` | `12px / 16px` | `600 Semi Bold` | `0.02em` | Badges, uppercase table headers, delta pills |

---

## 4. Spacing, Radii, Elevation & Responsive Grid

- **Base Unit:** `4px` (`4, 8, 12, 16, 20, 24, 32, 40, 48px`).
- **Card Padding:** `24px` desktop (`16px` mobile).
- **Grid Gaps:** `24px` between major dashboard sections; `16px` between KPI cards and form rows.
- **Border Radii:** `6px` (badges/inputs small), `10px` (buttons/inputs), `14px` (cards/containers), `20px` (modals/hero cards), `9999px` (pills/avatars/progress bars).
- **Elevation:** Cards rely on `1px solid #E2E8F0` + `--shadow-xs`; dropdowns use `--shadow-md`; modals use `--shadow-lg`.

### Responsive Breakpoints & Shell Rules
| Breakpoint | Viewport Width | Grid Columns | Navigation Pattern | Outer Padding |
|---|---|---|---|---|
| **Desktop** | `>= 1200px` (Figma frame: `1440px`) | 12 columns (`24px` gutter) | Fixed left sidebar (`260px`) + `64px` topbar | `32px` |
| **Tablet** | `768px – 1199px` (Figma frame: `768px`) | 8 columns (`16px` gutter) | Collapsible icon rail (`76px`) or slide-over drawer + `64px` topbar | `24px` |
| **Mobile** | `< 768px` (Figma frame: `390px`) | 4 columns (`12px` gutter) | Sticky top header (`56px`) + fixed bottom 5-tab bar (`64px`) + "More" drawer | `16px` |

---

## 5. INR (`₹`) Formatting & Precision Rules (Shared with Backend/Frontend)

1. Always format display amounts using `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2, maximumFractionDigits: 2 })` → e.g., `₹1,25,000.00`.
2. Compact notation allowed **only** on dense chart axes (e.g., `₹25k`, `₹1.5L`) with exact `₹` values in hover tooltips.
3. Income rows show `+₹...` in `#059669`; Expense rows show `-₹...` in `#DC2626`.
4. All financial math (totals, percentages, budget remaining) rounds consistently to 2 decimal places (`paise` precision).
