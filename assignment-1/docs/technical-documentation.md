# Technical Documentation

## File and Folder Overview
- `assignment-1/index.html`
  - Main single-page portfolio markup.
- `assignment-1/css/styles.css`
  - Theme variables, layout, responsive rules, and component styling.
- `assignment-1/js/script.js`
  - Interactivity: theme toggle, smooth scrolling, form validation, dynamic footer year.
- `assignment-1/assets/images/`
  - Placeholder image files for profile and project cards.
- `assignment-1/docs/ai-usage-report.md`
  - Record of AI tools and workflow.
- `assignment-1/docs/technical-documentation.md`
  - This technical implementation summary.
- `assignment-1/README.md`
  - Project overview and run instructions.
- `assignment-1/.gitignore`
  - Git ignore rules for common local artifacts.

## CSS Approach (Layout and Breakpoints)
- Uses CSS custom properties for color tokens and theme switching.
- Implements a **single-column** layout with a centered max-width container.
- Uses Grid/Flexbox for internal alignment:
  - Header: flexible row layout for name + theme control.
  - Projects: stacked card grid with one column.
  - Form: vertical grouped fields.
- Breakpoints:
  - Around `900px`: adjusts section and container spacing.
  - Around `600px`: stacks header controls and reduces card/form padding.
- Ensures readable typography, high contrast, and consistent spacing.

## JavaScript Features
- **Theme Toggle**
  - Toggles `data-theme` on `<html>` between `light` and `dark`.
  - Persists user preference in `localStorage` under `theme`.
- **Smooth Scrolling**
  - Intercepts internal anchor clicks.
  - Scrolls smoothly with offset compensation for sticky header height.
- **Contact Form Validation**
  - Prevents real form submission.
  - Validates name/email/message fields.
  - Displays inline field errors and overall status message.
  - Shows success message on valid submission and resets form.

## Limitations and Future Improvements
- Contact form is front-end only and does not send real messages.
- Social links and personal details are placeholders and should be replaced.
- Future upgrades could include:
  - additional projects and filtering,
  - animation preferences tied to reduced-motion settings,
  - integration with a backend/email service for real contact handling.
