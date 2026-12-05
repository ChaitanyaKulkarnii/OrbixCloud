# Obrix Cloud — Design System & UI Specification

> **Official Design System Guidelines for Obrix Cloud**  
> High-Performance Cloud VPS, Dedicated Hardware, Game & Bot Hosting.

---

## 1. Brand Philosophy & Identity

Obrix Cloud's aesthetic is built around **cyber-industrial minimalism**: a precision-engineered, ultra-dark visual language inspired by enterprise datacenter architecture, terminal diagnostics, and futuristic telemetry interfaces.

### Core Principles
- **Dark Void Canvas**: Deep true blacks (`#05070c`, `#050608`) rather than washed-out grays, giving glowing elements maximum contrast.
- **Electric Accent Contrast**: High-visibility Electric Blue (`#3B82F6`) and Light Sky Blue (`#60A5FA`) used with purpose for telemetry, live statuses, and primary CTAs.
- **Micro-Proportions & High Information Density**: Clean, compact typography, tight line heights, and refined padding that look modern, razor-sharp, and uncluttered.
- **Zero Faux Sci-Fi Slop**: Sleek glassmorphism, authentic fiber-optic telemetry lines, and real hardware specifications over gimmicky decorative clutter.

---

## 2. Color Palette & Design Tokens

### Primary Palette
| Token Name | Hex Code | Purpose & Application |
| :--- | :--- | :--- |
| **Primary (Electric Blue)** | `#3B82F6` | Primary action buttons, active states, glowing rings, high-priority badges |
| **Secondary (Light Blue)** | `#60A5FA` | Data comets, leader lines, metric values, secondary badges, hover states |
| **Accent Dark Blue** | `#2563EB` | Active gradient stops, button pressed states |
| **Success / Telemetry** | `#60A5FA` / `#34D399` | Server live indicator dots, uptime SLA verification |

### Surface & Background Tokens
| Token Name | Hex Code / Value | Purpose & Application |
| :--- | :--- | :--- |
| **Canvas Background** | `#05070c` | Deep void root body background |
| **Navbar Background** | `#050608` (98% alpha + 24px blur) | Sticky top navigation bar |
| **Card / Surface Default** | `#0b111a` | Datacenter cards, plan cards, feature grids |
| **Dropdown Surface** | `#090a0d` | Floating menus, modal dialogs |
| **Subtle Border** | `rgba(255, 255, 255, 0.08)` | Default element borders and divider lines |
| **Hover Border** | `rgba(255, 255, 255, 0.18)` | Interactive card and button hover borders |
| **Active Glow Border** | `rgba(59, 130, 246, 0.45)` | Selected plan cards, active datacenter hub |

---

## 3. Typography System

The universal font for the entire Obrix Cloud platform is **IBM Plex Sans**, selected for its technical precision, legibility in tabular metrics, and industrial elegance.

```css
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&display=swap');
```

### Base Font Scaling
- **Desktop Base Size**: `16px` (`html { font-size: 16px; }`) — standard clean browser root size, providing comfortable visibility for all main content.
- **Mobile Base Size**: `15px` (`@media (max-width: 640px) { html { font-size: 15px; } }`) — responsive calibration to prevent horizontal overflow on phone viewports.

### Type Scale & Hierarchy

| Element | Class / Selector | Size (Desktop) | Weight | Line Height | Tracking | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **H1 Hero Headline** | `h1` | `2.25rem – 3.25rem` | 800 (Extrabold) | `1.15` | `-0.03em` | Balanced, high-impact headline |
| **H2 Section Title** | `h2` | `1.5rem – 2.0rem` | 800 (Extrabold) | `1.2` | `-0.02em` | Section headers |
| **H3 Card Headline** | `h3` | `1.1rem – 1.25rem` | 700 (Bold) | `1.3` | `-0.01em` | Service names, location titles |
| **Base Body Text** | `body, p` | `16px` (`1.0rem`) | 400 (Regular) | `1.55` | `normal` | **Visible enough main content** |
| **Descriptions & Subtitles** | `p.text-muted-foreground` | `14px` (`0.875rem`) | 400 (Regular) | `1.55` | `normal` | **-2px reduced** (14px vs 16px) |
| **Small UI / Tables** | `.text-sm` | `14px` (`0.875rem`) | 500 (Medium) | `1.35` | `normal` | Plan specs, hardware rows |
| **Micro Badges / Tags** | `.text-xs` | `12px` (`0.75rem`) | 600 (Semibold) | `1.2` | `0.05em` | Status tags, currency units |
| **Header Nav Items** | `nav.header-nav .nav-link-item` | `12px` | 600 (Semibold) | `1.2` | `0.08em` | **-4px reduced** (12px vs 16px), uppercase |
| **Header Action Buttons** | `nav.header-nav .nav-action-btn` | `12px` | 700 (Bold) | `1.2` | `0.08em` | Discord & Login buttons |

---

## 4. Navigation & Header Specification

The Obrix Cloud header is designed to remain permanently pinned without competing for vertical viewport space.

```
+-----------------------------------------------------------------------------------------+
| [Logo] ObrixCloud    GAMES   HOSTING v   COMPANY v   LEGAL v   [₹ INR v]  [DISCORD] [LOGIN] |
+-----------------------------------------------------------------------------------------+
```

### Specs
- **Height**: `56px` (`h-14 lg:h-14`) on desktop; matching spacer `<div className="h-14 lg:h-14" aria-hidden />`.
- **Background**: Solid black `#050608` at 98% opacity with `24px` backdrop blur.
- **Border**: Bottom border `1px solid rgba(255, 255, 255, 0.08)`.
- **Shadow**: `0 12px 45px rgba(0, 0, 0, 0.95)`.
- **Dropdown Panels (`.nav-dropdown-panel`)**:
  - Container: Modern translucent frosted glass `bg-[#07090f]/75 backdrop-blur-2xl backdrop-saturate-150 rounded-2xl border-white/[0.12]` decoupled from the parent `<nav>` blur layer (`-z-10`) so true `backdrop-blur-2xl` frosted transparency renders cleanly over hero backgrounds while keeping zero extra header/footer strips or row/icon highlight boxes.
  - **Hosting Menu**: `540px–570px` architectural 2-column split (`divide-x divide-white/[0.06]`) grouping game/core compute (`Minecraft`, `VPS`, `RDP`) and apps/web (`Bots`, `Web`, `Free`) with live Minecraft currency pricing (zero badge pills).
  - **Company, Legal & Currency Menus**: Matching frosted glass panels (`w-76` / `w-56`) with inline hover `ArrowRight` indicators.
  - Item Interaction: Bare icons (`20px`) and titles (`14px`) gently nudge rightward (`translate-x-0.5`) and receive a subtle low-intensity white glow (`drop-shadow(0 0 2px rgba(255,255,255,0.06))` / `text-shadow: 0 0 4px rgba(255,255,255,0.05)`) on hover/active.
  - Item Description: `12px` (`text-xs`) regular (`text-zinc-500`, brightening to `text-zinc-300` on hover).

---

## 5. 3D Network Globe Specification

The global network visualization represents Obrix Cloud's low-latency edge datacenters.

### Visual Architecture
- **Batched Dot Cloud**: 6,485 land points sampled from real Earth landmass coordinates (`globe-dots.json`), grouped into 6 precomputed luminance buckets for high-FPS batched rendering without heavy GPU/canvas `shadowBlur`.
- **Clean Obsidian Rim**: Subtle 1px hairline atmosphere edge (`rgba(96, 165, 250, 0.16)`) with zero excessive neon bloom, paused automatically via `IntersectionObserver` when scrolled off-screen.
- **Interactive Hub & Coordinate Dock**: Segmented city selector (`Mumbai`, `Singapore`, `Frankfurt`, `San Jose`) displaying live latitude/longitude coordinates alongside subtle drag-to-orbit navigation.
- **Datacenter Cards & Telemetry**:
  - Direct hardware specifications: `AMD Ryzen 9 9950X`, `AMD EPYC 7F72`, `Intel Platinum`.
  - Uplink telemetry: `10 Gbps Direct`, `20 Gbps Transit`, `10 Gbps Tier-1`, `10 Gbps Anycast`.

---

## 6. Service & Pricing Plan Cards

### Pricing Card Architecture
- **Card Background**: `#0b111a` with subtle top ambient image blend.
- **Hardware Telemetry Rows**: CPU model, NVMe storage speed, dedicated RAM, DDoS mitigation tier.
- **Pricing Display**: Dynamic currency conversion (`USD`, `INR`, `EUR`) synchronized across all views.
- **Plan Redirect**: All plan deployment buttons route directly to the official community gateway:
  `https://discord.gg/YH3xabRKRk`

---

## 7. Responsive Breakpoints & Mobile Optimization

| Breakpoint | Width | Layout Adjustments |
| :--- | :--- | :--- |
| **Mobile (`< 640px`)** | Fluid | Base font `14px`, 1-column card grids, full-screen slideout drawer navigation, floating HUD suppressed |
| **Tablet (`640px – 1024px`)** | `sm:` to `md:` | 2-column service grids, scaled down 3D globe diameter (`h-[480px]`) |
| **Desktop (`> 1024px`)** | `lg:` to `xl:` | 4-column plan grids, full interactive desktop navbar, floating datacenter telemetry HUD |

### Strict Overflow Rules
```css
html, body {
  overflow-x: hidden !important;
  max-width: 100vw !important;
  width: 100% !important;
  word-break: break-word;
}
```

---

## 8. File Structure & Assets

- `src/styles.css` — Core theme variables, typography scales, responsive media queries.
- `src/components/Navbar.tsx` — Pinned header, dropdowns, currency selector, mobile drawer.
- `src/components/HomeSections.tsx` — Hero crossfade, unboxed sticky-telemetry hairline features showcase (`01–06`, zero card boxes), architectural 2×2 hairline hosting platforms showcase (unboxed icons, masked atmospheric artwork, live pricing), game grid, and unboxed animated time-cycling gaming universe CTA.
- `src/components/NetworkGlobe.tsx` — Canvas-based 3D globe engine with multi-region datacenter visualization (Mumbai, Singapore, Frankfurt, San Jose), direct canvas city badges, Great-Circle animated fiber arcs, and interactive orbit controls (no floating HUD card overlays).
- `src/routes/contact.tsx` — Minimalist, borderless 24/7 Support Center matching the PDF layout with pure typography, open column grids (avoiding box-type card containers), real-time search, live telemetry, 4 open contact channels, 6 open popular topics, border-divided Quick Answers accordion, minimalist message dispatch form, and centered direct chat callout.
- `src/pages/Faqs.tsx` / `src/routes/faqs.tsx` — Comprehensive FAQ Knowledge Base matching the two-column sticky sidebar design with real-time question filtering, 4 core categories (01 Servers, 02 Billing, 03 Performance & Network, 04 Account & Security), expandable accordion answers, and direct support dispatch callouts.
- `src/lib/currency.tsx` — Context-aware currency converter (`USD`, `INR`, `EUR`).
