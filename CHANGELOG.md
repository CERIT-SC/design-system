# Changelog

## Unreleased

- **Breaking (visual):** `Tabs` now look like tabs in other design systems: an underlined tab row with a bar under the selected tab. The previous pill look is a segmented control, kept as `<TabsList variant="segmented">`
- Added `Spinner`, `Tag`, `Fieldset` (with `FieldsetLegend`, `FieldsetDescription`, `FieldsetError`), `ErrorSummary` (with heading, list, item and link parts) components
- Added `H5` and `H6` typography components; `H1` to `H6` now accept `asChild`
- Added `loading` prop to `Button` (shows a `Spinner`, sets `aria-busy`, blocks clicks)
- Added `fieldId` prop to `FormItem`
- Added `readOnly` prop to `Checkbox`, `Switch`, `RadioGroup` and `SelectTrigger`; `Switch` now has `aria-invalid` styles
- Added `hidePreviousOnFirstStep` prop to `StepperFooter`
- Added `asChild` to `AlertTitle` and `CardTitle` so the heading level can be chosen (`CardTitle` stays an `h3` by default)
- Added docs pages for `aspect-ratio`, `carousel`, `chart`, `command`, `context-menu`, `error-summary`, `fieldset`, `popover`, `resizable`, `scroll-area`, `sheet`, `sonner`, `spinner`, `tag`, `toggle` and `toggle-group`; rewrote the other component pages to a common structure (when to use, accessibility, keyboard, related)
- Reduced motion: `Button`, `Skeleton`, `Spinner` and the `Card` translate animation respect `prefers-reduced-motion`
- Visual: `Input` and `Textarea` show read-only styles
- Label strings: `Pagination` and `Breadcrumb` now announce screen reader labels ("Pagination", "Previous page", "Next page", "Breadcrumb"); tests that query by these labels may need updating
- `FeedbackForm`: the recommendations `Textarea` now has an associated label, and the Yes/No buttons are announced as a group with pressed state; props and the submitted payload are unchanged
- Visual: `--text-muted` is one step lighter (default dark, eLTER light, EOSC light) so secondary text reads as a lower level than body text; still at least 5:1 on every surface
- Updated the AI agents manual with the new components, props, skip-link guidance in the page layouts and heading-level guidance
- Added a theme generator (docs page at `/docs/foundations/theme-generator` and `generate:theme` CLI) based on the Designsystemet color logic (16-step scales, fixed luminance per step) and a generated `color-scales.css` with `data-color` support; every colour pair is checked for WCAG 2.2 AA and adjusted. Output is static CSS for `[data-theme]` blocks, plus W3C design tokens (DTCG) JSON per mode for Figma (`--tokens-dir` in the CLI); the engine is not part of the package exports
- Theme generator: added Figma variables export (`<name>.figma.light.tokens.json`, `<name>.figma.dark.tokens.json` and `e-infra.figma.foundations.tokens.json`) for Figma's Import mode, in the docs page dropdown and as `--figma-dir` in the CLI (exit code 3 when validation fails)

## v0.3.0

- **Breaking (visual):** updated the default e-INFRA CZ theme fonts: Atkinson Hyperlegible Next for headings (`h1`–`h6`), Source Sans 3 for body text and Atkinson Hyperlegible Mono for code.
- **Breaking (visual):** WCAG 2.2 AA colour fixes across all themes (default, EOSC, eLTER, light and dark): added `--control`, `--control-foreground` and `--border-control` tokens, `text-link` for brand-coloured text, and darker/lighter chart colours
- **Breaking:** removed the `gradient` variant from `Card`
- **Breaking:** removed the `custom_setup.css` theme generator and its `@e-infra/design-system/custom_setup.css` export
- Atkinson Hyperlegible Mono is the code font in every theme, including EOSC and eLTER
- Added `--font-sans`, `--font-heading` and `--font-mono` theme tokens to `setup.css` (and the `font-heading` utility); EOSC and eLTER headings stay the same
- Added `fullHeight` prop to `Sidebar` so it can sit beside the `Header` (full viewport height) instead of below it
- Rewrote the AI agents manual as a single skill matching v0.2.0: full component inventory (chat components, Footer, Popover, Command, …), branding themes, corrected Sidebar/NavItem/typography details, all three page layouts, and a fixed worked example
- Added a component API cheat-sheet (variant, size and other prop values) and a chat interfaces section to the AI agents manual
- Added `check:ai-manual` script (run in `check` and PR checks) that fails when the manual's component inventory drifts from the library exports
- Fixed placeholder text in `Input`, `Textarea`, `SelectTrigger` and `CommandInput` using the body text colour instead of `text-muted`, which made empty fields look filled in
- Fixed outdated Sidebar styling notes in the Sidebar docs
- Fixed Stepper docs examples that omitted `totalSteps`, which made the step count come from the number of child components instead of the steps

## v0.2.0

- Added chat components for building conversational interfaces:
  - `Chat` layout wrapper with `ChatHeader`, `ChatMessages` and `ChatFooter`
  - `Message` with `MessageGroup`, `MessageAvatar`, `MessageHeader`, `MessageContent`, `MessageFooter` and `MessageTimestamp`
  - `Bubble` primitive with `BubbleGroup`, `BubbleContent` and `BubbleReactions`, in default, secondary, muted, tinted, outline, ghost and error variants
  - `MessageInput` composer with auto-growing textarea, file attachments, submit/stop button driven by `ready`/`submitted`/`streaming` status, and a `MessageInputToolbar` with left and right slots
  - `MessageScroller` with auto-scroll to the latest message, scroll-to-edge button and `useMessageScroller` / `useMessageScrollerScrollable` hooks
  - `MessageActions` with `MessageCopyButton`
  - `MessageTyping` typing indicator
- Added `typing-dot` animation to all theme setup CSS files and a `scrollbar-gutter-stable` utility to `setup.css`
- Added docs, previews and Storybook stories for all chat components
- Added controlled `step` prop to Stepper, `showNavigation` prop to `StepperHeader`, and icon support in step markers
- Fixed Stepper progress fill protruding past the final step marker
- Fixed `Lead`, `Small` and `Muted` typography not using the muted foreground color

## v0.1.9

- Exported previously missing primitives (chart, command, context-menu, pagination, popover, resizable) from the component library
- Removed the deprecated Panel component
- Added animation utilities and an `elter_setup.css` export for the eLTER theme
- Refined the EOSC color palette
- Fixed feedback form auto-close/progress timing bug
- Fixed minor styling issues in Button, Alert, Avatar, Checkbox, Switch, Sidebar and Content components

## v0.1.8

- Added new color palette for eLTER design system
- Updated EOSC CZ color palette, added dark mode support
- Update base e-infra CZ color palette, fixed dark mode saturation and contrast issues
- added search for docs in the showcase app
- added searchbar component to the component library
- added new footer component with API matching header
- added storybook button for redirect in each component docs page

## v0.1.7

- custom color palette available in beta (removed in v0.3.0)

## v0.1.6

- Added stepper component
- Fixed shade ramp colors
- Fixed issues with Content component compounds
- Broadened lucide-react peer compatibility to support 0.400.x and 1.x releases

## v0.1.5

- Added Dark Mode support
- Added surface and surface-raised colors for separating content and creating depth
- Added shade ramps for brand and semantic colors to provide more options for design and accessibility

## v0.1.4

## v0.1.3

## v0.1.2

- Update typography components with new styles and variants
- Update card component with new variants and animation

## v0.1.1

- Update header component with bigger components
- Update sidebar spacings, update font boldness, remove uppercase from links
- Update Ghost, Link, and Outline button variants with new colors and hover states
- Add Animated Underline button variant
- Change "muted" color to match purple color scheme

## v0.1.0

- Update header component
- Update and simplify sidebar
- Update card and panel components
- Update setup.css with new radius variable

## v0.0.9

## v0.0.8

- Major changes

## v0.0.7

- Migrate showcase app to Next.js
- Update showcase sidebar
- Minor fixes

## v0.0.6

## v0.0.5

## v0.0.4

- Added stepper

## v0.0.3

- Fix issues related to client components

## v0.0.2

- Added few first components

## v0.0.1 - Initial Commit

- Project setup
