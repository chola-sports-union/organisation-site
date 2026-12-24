# Chola FC Frontend Coding and Design Guidelines

These rules supplement [CONTRIBUTING.md](../.github/CONTRIBUTING.md) and apply to human and AI-assisted changes.

## 1. Architecture and code quality

- Use the existing React, TypeScript, Vite, Tailwind and component architecture. Keep routes in `src/app/routes.tsx`, pages in `src/app/pages/`, shared components in `src/app/components/`, and design styles in `src/styles/`.
- Place feature-specific components and helpers together where practical. Use shared UI primitives in `src/app/components/ui/` rather than duplicating them.
- Keep responsibilities focused: separate calculations, validation and network logic from complex presentation when useful. Prefer simple functions and clear control flow over over-engineering.
- Use explicit types for props, API data and business logic. Avoid `any`, unnecessary assertions and duplicate state; derive values when possible. Validate external data rather than assuming it is trustworthy.
- Remove unused imports, variables, unreachable code and temporary debug logs. Write comments for non-obvious decisions, not for obvious syntax.
- Use consistent existing formatting and import conventions. Add dependencies only when justified and approved; update the lockfile with dependency changes.
- Do not refactor unrelated files or rename existing components merely to satisfy new naming rules. Document necessary architectural changes and obtain approval first.

## 2. Naming

| Element | Convention | Example |
| --- | --- | --- |
| React component/page and its file | PascalCase | `PlayerFeeCalculator.tsx` |
| Variables/functions | camelCase | `totalAmount`, `calculatePlayerFee()` |
| Booleans | Meaningful predicate | `isLoading`, `hasError`, `canSubmit` |
| Shared constants | UPPER_SNAKE_CASE | `BASE_FEE` |
| Custom hooks | `use` + PascalCase meaning | `usePlayerFee()` |
| Interfaces and types | PascalCase | `PlayerFeeProps` |
| Feature folders | kebab-case | `player-fee-calculator/` |
| Asset filenames | descriptive kebab-case | `training-session.webp` |

Prefer meaningful names over abbreviations. Preserve existing naming in third-party/shared UI primitives and follow surrounding patterns. Do not rename files gratuitously.

## 3. UI and brand consistency

- Preserve Chola FC's current brand, typography, theme colours and visual identity. Reuse existing design tokens and components before adding new styles.
- Prefer responsive flex/grid layouts and existing Tailwind utilities. Use absolute positioning only with a clear need.
- Keep layout, spacing, alignment, typography, buttons and cards consistent with the surrounding site. Use one clear primary action per relevant section.
- Verify mobile, tablet and desktop widths; avoid horizontal overflow, clipped content and layout shifts. Test the smallest practical viewport and larger desktop screens.
- Provide semantic headings, visible keyboard focus, accessible names for controls, labels for form fields, meaningful error messages, sufficient contrast and appropriate alternate text.
- Preserve navigation, footer, existing page layout and shared design components unless the task specifically authorizes change. Show before/after screenshots for visual changes.
- Optimize image and asset sizes; avoid unnecessary animation and excessive re-renders. Respect reduced-motion preferences where appropriate.

## 4. Forms, integrations and security

- Handle loading, success, empty and error states honestly. Prevent accidental duplicate submissions when applicable. Never report success when data was not accepted.
- Preserve existing API payloads, response contracts and integration behavior unless a change is explicitly agreed and documented.
- Do not change jersey pricing, fee rules, payment/UPI information, production webhook destinations or Google Sheets integration without maintainer approval. Keep public calculator base fees non-editable in the UI when required; authoritative prices and payment validation must eventually be enforced server-side.
- Keep backend services and sensitive persistence in the separate backend repository. Do not embed private credentials or privileged logic in the frontend.
- Environment variables prefixed with `VITE_` are public in the built client. Never put secrets in them or in the repository. Do not store or log sensitive player or payment information unnecessarily.
- Never submit test data to production systems without permission. Use mock/test endpoints and anonymized screenshots.

## 5. AI-assisted development

AI tools are permitted, but the contributor remains responsible for every line. Review the diff, understand the behavior, test results, verify dependencies and remove generated dead code. Do not share secrets or actual player information with AI tools. Do not use AI to circumvent the review or project constraints.

## 6. Definition of done

The issue's acceptance criteria are met, the diff is focused, relevant checks pass, visual and functional behavior is verified, documentation is current, no sensitive information is exposed, and the maintainer has approved the PR.
