---
name: "API-JSONPlaceholder"
description: "Minimalist, light-mode academic admin panel design system for consuming the JSONPlaceholder REST API."
---

## Overview

API-JSONPlaceholder is a clean, approachable, academic-grade admin interface designed for clarity, scannability, and straightforward implementation in React and standard CSS. The visual language favors generous whitespace, crisp white card surfaces over a soft neutral canvas, subtle borders, and restrained blue accents.

- **Style:** Minimalist & Modern Utility — high legibility, low visual noise, no decorative gradients or heavy shadows.
- **Audience:** Beginner frontend developers and academic reviewers evaluating structure, state handling, and REST CRUD clarity.
- **Theme Polarity:** Light mode primary.

## Colors

The palette uses a focused Cobalt Blue primary (`#004AC6` / `#2563EB`) for primary actions and active navigation states, paired with neutral off-white surfaces (`#FAF8FF` canvas, `#FFFFFF` cards) and subtle cool-gray borders (`#C3C6D7`). Semantic status colors (`success`, `error`) are reserved strictly for feedback alerts, validation, and destructive actions.

```yaml
colors:
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  light:
    primary: "#004AC6"
    on-primary: "#FFFFFF"
    primary-container: "#2563EB"
    on-primary-container: "#EEEFFF"
    secondary: "#495C95"
    on-secondary: "#FFFFFF"
    secondary-container: "#ACBFFF"
    on-secondary-container: "#394C84"
    tertiary: "#943700"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#BC4800"
    on-tertiary-container: "#FFEDE6"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF8FF"
    on-background: "#191B23"
    surface: "#FAF8FF"
    surface-dim: "#D9D9E5"
    surface-bright: "#FAF8FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3F3FE"
    surface-container: "#EDEDF9"
    surface-container-high: "#E7E7F3"
    surface-container-highest: "#E1E2ED"
    on-surface: "#191B23"
    surface-variant: "#DFE1F4"
    on-surface-variant: "#434655"
    outline: "#737686"
    outline-variant: "#C3C6D7"
    inverse-surface: "#2E3039"
    inverse-on-surface: "#F0F0FB"
    inverse-primary: "#B4C5FF"
  dark:
    primary: "#B4C5FF"
    on-primary: "#002A78"
    primary-container: "#2563EB"
    on-primary-container: "#EEEFFF"
    secondary: "#B4C5FF"
    on-secondary: "#182D63"
    secondary-container: "#33467E"
    on-secondary-container: "#A4B6F5"
    tertiary: "#FFB596"
    on-tertiary: "#581E00"
    tertiary-container: "#BC4800"
    on-tertiary-container: "#FFEDE6"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#11131B"
    on-background: "#E1E2ED"
    surface: "#11131B"
    surface-dim: "#11131B"
    surface-bright: "#373942"
    surface-container-lowest: "#0C0E16"
    surface-container-low: "#191B23"
    surface-container: "#1D1F27"
    surface-container-high: "#282A32"
    surface-container-highest: "#32343D"
    on-surface: "#E1E2ED"
    surface-variant: "#434655"
    on-surface-variant: "#C3C6D7"
    outline: "#8D90A0"
    outline-variant: "#434655"
    inverse-surface: "#E1E2ED"
    inverse-on-surface: "#2E3039"
    inverse-primary: "#0053DB"
```

## Typography

**Poppins** provides geometric clarity for page titles, section headers, and KPI metrics. **Commissioner** handles all body copy, table/card metadata, and form labels with high x-height legibility. **Spline Sans Mono** is used sparingly for technical identifiers such as User IDs (`#1`, `@Bret`) and API endpoint badges.

```yaml
typography:
  display-md:
    fontFamily: "Poppins"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Poppins"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Poppins"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Poppins"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Commissioner"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Commissioner"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop views use a persistent left sidebar (`240px` fixed width) paired with a fluid main content area constrained to `max-w-5xl` (`1024px`) with generous padding (`24px`–`32px`). On mobile viewports (`< 768px`), the sidebar collapses into a compact top bar (`API-JSONPlaceholder`) and a clean, low-profile bottom navigation bar with the three primary destinations (`Inicio`, `Usuarios`, `Publicaciones`). All spacing follows an `8px` base grid (`4px` half-step for tight icon-label pairs).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **Low-Contrast Outlines and Tonal Surfaces**:
- Primary cards sit on `surface-container-lowest` (`#FFFFFF`) with a `1px` border in `outline-variant` (`#C3C6D7`) and a subtle ambient shadow (`0 1px 3px rgba(25, 27, 35, 0.04)`).
- Hover states gently deepen the border to `outline` (`#737686`) or shift background to `surface-container-low` (`#F3F3FE`).
- No heavy drop shadows, glassmorphism, or decorative blur effects.

## Shapes

Cards, inputs, buttons, and alerts use soft, slightly rounded corners (`8px`–`12px`) for an approachable, modern utility feel. Full pills (`9999px`) are reserved for small status badges and avatars.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp and understated. Hover and focus state changes settle in `120ms` (`ease-out`), while modals and feedback banners enter over `200ms`. Nothing loops continuously except loading spinners when fetching data.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Language:** Spanish throughout all UI labels, headings, and feedback messages.
- **Tone:** Clear, direct, and instructional — suited for an academic admin dashboard.
- **Capitalisation:** Sentence case for headings, buttons, and labels (e.g., `Crear publicación`, `Ver detalle`, `Publicaciones recientes`).
- **Actions:** Verb-first labels (`Guardar publicación`, `Cancelar`, `Eliminar`, `Editar`, `Consultar detalle`).
- **Feedback & States:** Success messages confirm the completed action (`Publicación creada correctamente`), error messages explain the issue and offer retry (`No se pudieron cargar los datos. Intenta nuevamente.`), and destructive actions always require explicit confirmation before proceeding.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Alert** → `@components/alert.html` — `alert-info`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
