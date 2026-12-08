---
version: alpha
name: CanonFlow
description: Shared light and dark design tokens and interaction rules for CanonFlow applications.
colors:
  primary: '#1D4ED8'
  light:
    canvas: '#F8FAFC'
    surface: '#FFFFFF'
    text: '#0F172A'
    text-secondary: '#475569'
    border: '#CBD5E1'
    outline: '#64748B'
    link: '{colors.primary}'
    focus: '{colors.light.link}'
    action: '{colors.light.link}'
    action-hover: '#1E40AF'
    action-text: '#FFFFFF'
    information: '#1E40AF'
    information-surface: '#EFF6FF'
    success: '#166534'
    success-surface: '#F0FDF4'
    warning: '#854D0E'
    warning-surface: '#FEFCE8'
    danger: '#991B1B'
    danger-surface: '#FEF2F2'
    neutral: '#334155'
    neutral-surface: '#F1F5F9'
  dark:
    canvas: '#0F172A'
    surface: '#1E293B'
    text: '#F1F5F9'
    text-secondary: '#CBD5E1'
    border: '#475569'
    outline: '#94A3B8'
    link: '#7DD3FC'
    focus: '{colors.dark.link}'
    action: '{colors.dark.link}'
    action-hover: '#BAE6FD'
    action-text: '#0F172A'
    information: '#BFDBFE'
    information-surface: '#172554'
    success: '#BBF7D0'
    success-surface: '#14532D'
    warning: '#FDE68A'
    warning-surface: '#422006'
    danger: '#FECACA'
    danger-surface: '#450A0A'
    neutral: '#E2E8F0'
    neutral-surface: '#334155'
  presets:
    canonflow-blue:
      light:
        primary: '{colors.light.action}'
        secondary: '{colors.light.information}'
        secondary-surface: '{colors.light.information-surface}'
      dark:
        primary: '{colors.dark.action}'
        secondary: '{colors.dark.information}'
        secondary-surface: '{colors.dark.information-surface}'
    teal:
      light:
        primary: '#0F766E'
        secondary: '#155E75'
        secondary-surface: '#ECFEFF'
      dark:
        primary: '#5EEAD4'
        secondary: '#A5F3FC'
        secondary-surface: '#164E63'
    plum:
      light:
        primary: '#6D28D9'
        secondary: '#7E22CE'
        secondary-surface: '#FAF5FF'
      dark:
        primary: '#C4B5FD'
        secondary: '#E9D5FF'
        secondary-surface: '#3B0764'
    graphite:
      light:
        primary: '{colors.light.neutral}'
        secondary: '{colors.light.text-secondary}'
        secondary-surface: '{colors.light.neutral-surface}'
      dark:
        primary: '{colors.dark.text-secondary}'
        secondary: '{colors.dark.neutral}'
        secondary-surface: '{colors.dark.neutral-surface}'
typography:
  body:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6rem
  title:
    fontFamily: Inter
    fontSize: 2rem
    fontWeight: 650
    lineHeight: 2.3rem
  heading:
    fontFamily: Inter
    fontSize: 1.25rem
    fontWeight: 600
    lineHeight: 1.625rem
  label:
    fontFamily: Inter
    fontSize: 0.875rem
    fontWeight: 600
    lineHeight: 1.25rem
  identifier:
    fontFamily: IBM Plex Mono
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.3125rem
spacing:
  xs: 0.25rem
  sm: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  two-xl: 2rem
  three-xl: 3rem
rounded:
  control: 0.375rem
  panel: 0.625rem
components:
  light-canvas:
    backgroundColor: '{colors.light.canvas}'
    textColor: '{colors.light.text}'
  dark-canvas:
    backgroundColor: '{colors.dark.canvas}'
    textColor: '{colors.dark.text}'
  light-action:
    backgroundColor: '{colors.light.action}'
    textColor: '{colors.light.action-text}'
  dark-action:
    backgroundColor: '{colors.dark.action}'
    textColor: '{colors.dark.action-text}'
  light-action-hover:
    backgroundColor: '{colors.light.action-hover}'
    textColor: '{colors.light.action-text}'
  dark-action-hover:
    backgroundColor: '{colors.dark.action-hover}'
    textColor: '{colors.dark.action-text}'
  light-surface:
    backgroundColor: '{colors.light.surface}'
    textColor: '{colors.light.text}'
  dark-surface:
    backgroundColor: '{colors.dark.surface}'
    textColor: '{colors.dark.text}'
  light-secondary-text:
    backgroundColor: '{colors.light.surface}'
    textColor: '{colors.light.text-secondary}'
  dark-secondary-text:
    backgroundColor: '{colors.dark.surface}'
    textColor: '{colors.dark.text-secondary}'
  light-link:
    backgroundColor: '{colors.light.surface}'
    textColor: '{colors.light.link}'
  dark-link:
    backgroundColor: '{colors.dark.surface}'
    textColor: '{colors.dark.link}'
  light-information:
    backgroundColor: '{colors.light.information-surface}'
    textColor: '{colors.light.information}'
  dark-information:
    backgroundColor: '{colors.dark.information-surface}'
    textColor: '{colors.dark.information}'
  light-success:
    backgroundColor: '{colors.light.success-surface}'
    textColor: '{colors.light.success}'
  dark-success:
    backgroundColor: '{colors.dark.success-surface}'
    textColor: '{colors.dark.success}'
  light-warning:
    backgroundColor: '{colors.light.warning-surface}'
    textColor: '{colors.light.warning}'
  dark-warning:
    backgroundColor: '{colors.dark.warning-surface}'
    textColor: '{colors.dark.warning}'
  light-danger:
    backgroundColor: '{colors.light.danger-surface}'
    textColor: '{colors.light.danger}'
  dark-danger:
    backgroundColor: '{colors.dark.danger-surface}'
    textColor: '{colors.dark.danger}'
  light-neutral:
    backgroundColor: '{colors.light.neutral-surface}'
    textColor: '{colors.light.neutral}'
  dark-neutral:
    backgroundColor: '{colors.dark.neutral-surface}'
    textColor: '{colors.dark.neutral}'
  teal-light-action:
    backgroundColor: '{colors.presets.teal.light.primary}'
    textColor: '{colors.light.action-text}'
  teal-dark-action:
    backgroundColor: '{colors.presets.teal.dark.primary}'
    textColor: '{colors.dark.action-text}'
  teal-light-secondary:
    backgroundColor: '{colors.presets.teal.light.secondary-surface}'
    textColor: '{colors.presets.teal.light.secondary}'
  teal-dark-secondary:
    backgroundColor: '{colors.presets.teal.dark.secondary-surface}'
    textColor: '{colors.presets.teal.dark.secondary}'
  plum-light-action:
    backgroundColor: '{colors.presets.plum.light.primary}'
    textColor: '{colors.light.action-text}'
  plum-dark-action:
    backgroundColor: '{colors.presets.plum.dark.primary}'
    textColor: '{colors.dark.action-text}'
  plum-light-secondary:
    backgroundColor: '{colors.presets.plum.light.secondary-surface}'
    textColor: '{colors.presets.plum.light.secondary}'
  plum-dark-secondary:
    backgroundColor: '{colors.presets.plum.dark.secondary-surface}'
    textColor: '{colors.presets.plum.dark.secondary}'
  graphite-light-action:
    backgroundColor: '{colors.presets.graphite.light.primary}'
    textColor: '{colors.light.action-text}'
  graphite-dark-action:
    backgroundColor: '{colors.presets.graphite.dark.primary}'
    textColor: '{colors.dark.action-text}'
  graphite-light-secondary:
    backgroundColor: '{colors.presets.graphite.light.secondary-surface}'
    textColor: '{colors.presets.graphite.light.secondary}'
  graphite-dark-secondary:
    backgroundColor: '{colors.presets.graphite.dark.secondary-surface}'
    textColor: '{colors.presets.graphite.dark.secondary}'
---

# CanonFlow design baseline

## Overview

Baseline 0.1.0 applies to CanonFlow application interfaces. Use it to show the outcome, its scope, the supporting evidence, any unresolved condition, and the next available action. The application producer owns outcome labels and evidence. The interface carries those claims to the reader. [Constitution-First Software Manifesto](https://github.com/CanonFlowFoundation/canonflowfoundation.github.io/blob/main/manifesto.md)

Use the same baseline revision throughout a task. Reuse the application's components and map their presentation to the shared token roles. Document approved product overrides by role. Start with the usage and verification steps in `@README.md`.

## Colors

Use `canvas` for the page and `surface` for content. Use `text` and `text-secondary` for readable content, `border` for dividers, and `outline` for visible control boundaries. Use `link` for links, `action` and `action-text` for the primary control, and `focus` for keyboard focus. The `primary` color is the default accent for light contexts and single-palette tools. Use each status foreground with its matching status surface and a visible text label.

Start in **System** mode. Follow the platform preference in System mode. Offer **Light** and **Dark** when the application has an appearance setting. Store the selection locally and use System when it is unavailable. Preserve content, selection, and focus when the theme changes. Support platform forced colors. A product accent can identify the product on its public pages. Keep action and status roles explicit in application screens.

Check text at 4.5:1 for normal text and 3:1 for large text. Check the applicable boundaries and focus indicators at 3:1 against adjacent colors. Test actual pairings in both modes. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

### Brand palettes

Use **CanonFlow Blue** by default. **Teal**, **Plum**, and **Graphite** are alternate presets. Each preset has a light and dark primary, secondary, and secondary surface under `colors.presets`.

Map the selected primary to the main action, links, and focus. Pair filled actions with the theme's `action-text`. Pair contextual highlights with the selected `secondary` and `secondary-surface`. Use the baseline status roles and visible labels for evidence outcomes such as **Reported**, **Reviewed**, and **Evidence needed**.

Record each client's approved preset and baseline revision in its brand profile. Use approved display names, logos, and optional font files for co-branding or white-labeling. A client brand kit or approved website can suggest colors and a typeface. Review the resulting light and dark pairings on the actual case screens, then save the accepted values in the profile.

Apply the same profile in **Capture & review** and **Ask & act**. The host maps the profile to its own controls and A2UI renderer. Load the approved profile for the active client so that case, theme, and revision changes start from the same palette.

## Typography

Use **Inter** for interface text. Its text-sized letterforms and tabular numerals suit dense evidence views. Use **IBM Plex Mono** for source IDs, versions, digests, and code. Use the system sans-serif or monospace fallback when the named font is unavailable. Use a verified font for the scripts in each shipped language, with the same type roles and typographic hierarchy. [Inter](https://rsms.me/inter/) · [IBM Plex](https://www.ibm.com/plex/)

Use relative sizes, visible heading order, and wrap for long IDs and URLs. Use natural casing for labels. Put long excerpts and explanations in body text.

## Layout

Use the spacing scale for groups and controls. Put the current task and outcome first. Keep the scope and evidence entry together. Use a side panel when the case and source fit comfortably side by side. On a narrow display, stack the same information and provide a labeled path to the source. Keep the evidence view usable with text scaling and at 320 CSS pixels.

For terminal and print views, carry the outcome, scope, source reference, limitations, and date in the reading order. Use native input and navigation patterns on native clients. Add touch, voice, or a compact summary where a product has a workflow for it.

## Elevation & Depth

Use a surface and border for most separation. Reserve elevation for overlays and transient controls. Give each section a clear heading so its purpose survives in monochrome, forced colors, and print.

## Shapes

Use `control` for inputs, buttons, and status labels. Use `panel` for content containers. Keep controls easy to distinguish from decorative surfaces.

## Motion & Micro-interaction

Use short feedback for a state change when it helps orientation. Respect the platform reduced-motion setting. Keep live announcements for changes that need the reader's attention. Preserve focus during evidence review and disclosure.

## Voice & Content Strategy

Name the outcome and the scope in plain language. Use the producer's label and its reason. An Assay receipt can say `Inconclusive`. A GSTFlow preflight can say `No issue found in the supported checks`. A VERA claim can show `Reported` and link to the evidence available to the reader. Link a source with its title and exact available revision.

Explain what the user can do when evidence is missing, access is denied, a result is stale, or a tool fails. Use specific action labels such as **View source excerpt** and **Review updated evidence**. The actor with current authority makes the decision. CanonFlow Format is the name for portable evidence and takes the abbreviation **CFF**.

## Components

- **Outcome summary.** Show the producer's outcome, check scope, date or revision, and next action. Preserve warnings and unresolved conditions in a compact summary.
- **Status label.** Pair the color with explicit text. Map the exact outcome to its presentation role in the app. Use neutral or warning roles for unresolved states according to the product policy.
- **Evidence reference.** Show the source title, available revision, and one action to inspect it. Keep access control in the producer or owning application.
- **Correction history.** Keep the earlier and current version identifiable. Describe the change in words as well as any color or icon.
- **Action and inputs.** Use native controls with accessible names and a visible focus indicator. Use 44 CSS pixels as the default touch target for standalone controls. Give validation a next step and keep the entered value available when appropriate.

The case, evidence link, status, and correction disclosure are shown in `@reference/index.html`.
