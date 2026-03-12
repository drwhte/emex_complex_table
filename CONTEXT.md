# Project context (Cursor IDE)

Use this file for quick orientation. Full requirements, scope, and progress live in **DEVELOPMENT_PLAN.md**.

## What this project is

- **MVP**: Seller changes the price of **one item** in a **goods list** on an autoparts seller platform.
- **User**: Seller.
- **Goal**: Reliably edit a single item’s price, save it, and see the update in the list.
- **UI**: Custom and polished, built from the provided Figma design system/components.
- **Backend**: Local mock with persistence (e.g. `localStorage`).

## Key flows

1. Seller sees a list of goods (e.g. part number, description, price, actions).
2. Seller triggers “edit price” for one row (e.g. button or inline field).
3. Seller enters/changes price, submits (e.g. Save).
4. System validates, persists (mock API or localStorage), and shows updated price or error.

## Tech stack (MVP)

- **Frontend**: React, TypeScript, Vite.
- **Data**: Local mock API + persistence (`localStorage`) for list + update price.
- **UI**: Figma-based components + goods list + price edit (inline or modal); validation and feedback.

## Where to look

| Need | File / place |
|------|------------------|
| Requirements, scope, progress, decisions | `DEVELOPMENT_PLAN.md` |
| Implementation rules, git, docs policy | `RULES.md` |
| Icons / assets | `assets/icons/` |

## Out of scope for MVP

Bulk edit, price history, multi-currency, full auth/roles, real backend (unless later added and documented in DEVELOPMENT_PLAN.md).
