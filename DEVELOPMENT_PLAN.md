# Development Plan — Seller Price Edit MVP

This is the single source of truth for the project. All requirements, scope, progress, and implementation decisions are maintained here. When scope or decisions change, update this file directly.

---

## 1. Project Description

### 1.1 Product context and business purpose

- **Product**: Autoparts seller platform (B2B/B2C marketplace or seller portal).
- **Audience**: Sellers who list and manage parts (goods) in a catalog.
- **Business purpose**: Enable sellers to update prices quickly so they stay competitive and can react to market changes. The ability to change a single item’s price in a goods list is a core, high-frequency action that must be reliable and easy to use.

### 1.2 Scenario being implemented

**Seller changes the price of a single item in the goods list.**

- Seller is on a screen that shows a list of goods (parts) with columns such as: part number, description, stock, price, actions.
- Seller selects one row/item and edits its price (e.g. via inline edit, modal, or dedicated field).
- Seller confirms the change (e.g. Save / Apply).
- The new price is persisted and reflected in the UI (and, in a full product, would affect offers/orders).

### 1.3 Main user goal

**As a seller, I want to change the price of one part in my goods list so that my listing stays up to date and competitive.**

Success = seller can find the item, change the price, save, and see the updated value without errors.

### 1.4 Functional requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-1 | Display a list of goods (items) with at least: identifier, name/description, current price, and a way to trigger price edit. | Must |
| FR-2 | Allow editing the price of a single selected item (inline or in a small form/modal). | Must |
| FR-3 | Validate price input (e.g. positive number, allowed decimals). | Must |
| FR-4 | Persist the new price (backend or local storage / mock API for MVP). | Must |
| FR-5 | After save, show the updated price in the list and clear loading/error states. | Must |
| FR-6 | Show clear error state if save fails; allow retry or correction. | Should |
| FR-7 | Optional: simple feedback on success (e.g. toast or inline message). | Should |

### 1.5 Non-functional requirements

| ID | Requirement |
|----|-------------|
| NFR-1 | **Usability**: Price edit flow is obvious (visible control, clear save/cancel). |
| NFR-2 | **Responsiveness**: UI remains usable on desktop and tablet; no hard dependency on mobile for MVP. |
| NFR-3 | **Performance**: List and edit feel instant for MVP-sized data (e.g. &lt; 100 items). |
| NFR-4 | **Maintainability**: Code is readable, with minimal unnecessary abstraction. |

### 1.6 Technical constraints

- Built so it can be integrated into a larger frontend later (e.g. embeddable widget or route).
- Backend for MVP is **mock** and stored **locally** (e.g. in-memory with `localStorage` persistence).
- Must run in a standard browser (Chrome, Firefox, Safari, Edge).

### 1.7 Product and UX assumptions

- Goods list already exists in the product; we are implementing the “change price for one item” flow.
- List can be paginated or virtualized later; for MVP a single page of items is acceptable.
- Price is in one currency for MVP; no multi-currency or bulk price edit in scope.
- We assume a single seller/session; no multi-tenant or permission model required for MVP.
- UI is **custom and polished** and should be built from the provided **Figma design system/components**.

### 1.8 Scope boundaries for the MVP

**In scope**

- One screen (or one main view): goods list + single-item price edit.
- Display list, open edit for one item, validate, save, show result.
- Mock persistence (local) and clear success/error handling.
- Foundational UI kit components required by the screen, implemented to match Figma.

**Out of scope (for MVP)**

- Bulk price edit, import/export, price history, multi-currency.
- Full auth, roles, or tenant isolation.
- Real backend integration (unless explicitly added later and documented here).

### 1.9 Recommended technologies and architecture approach

- **Stack**: React + TypeScript for UI; Vite for build and dev server.
- **State**: Local component state or a small, focused store (e.g. React context or Zustand) for list + editing item; avoid heavy global state for MVP.
- **Data**: Local mock API + persistence (e.g. `localStorage`); one clear “save price” endpoint/adapter.
- **UI**: Custom polished UI built from Figma components; goods list + inline edit or small modal for price field; basic validation and feedback.
- **Styling**: Keep it simple and consistent (CSS Modules or a single stylesheet) while matching the Figma UI kit.
- **Architecture**: One main “goods list” view; a child or sibling component for “edit price”; a small data layer (api/client) that can be swapped for a real backend later.

---

## 2. Implementation plan and progress

### 2.1 Phases

| Phase | Goal | Status |
|-------|------|--------|
| 1 | Project setup (Vite, React, TS, runnable app) | Done |
| 2 | Figma-first UI kit: implement needed design-system components from Figma | Done |
| 3 | Data layer: local mock goods list + update price + persistence | Not started |
| 4 | Screen UI: goods list using UI kit + “edit price” action | Not started |
| 5 | Price edit flow: validate, submit, loading/error/success, reflect updated price | Not started |
| 6 | Polish and edge cases (focus states, empty/error states, small UX details) | Not started |

### 2.2 Progress log

- *(Entries added here as work is done. Example: “Phase 1 done: Vite + React + TS running.”)*
- 2026-03-11 — Phase 1 done: Vite + React + TypeScript app scaffolded, builds successfully.
- 2026-03-12 — Phase 1 verified: added target folder structure (`src/api`, `src/components`, `src/types`) per section 4; build passes.
- 2026-03-12 — Phase 2 done: UI kit implemented. Added `src/components/ui/`: design tokens (`design-tokens.css`), `Button` (primary/secondary/ghost/danger), `Input` (label, error, hint, suffix), `Modal` (title, body, footer, Escape/overlay close), `Table` (TableHead, TableBody, TableRow, TableHeaderCell, TableCell). Components use CSS Modules and existing tokens; can be refined against Figma when file key is available. App updated with UI kit preview.

### 2.3 Decisions and changes

- *(When requirements, scope, or technical decisions change, record here with a short date/description.)*

### 2.4 Repository and git workflow

- **GitHub repository**: `https://github.com/drwhte/emex_complex_table`
- **Local directory**: project root is connected to the GitHub remote as `origin`.
- **Workflow**:
  - Commit after every meaningful change (feature, fix, or refactor).
  - Push commits to `origin` regularly so GitHub stays in sync.
  - Keep commits small and messages clear, describing the intent of each change.

---

## 3. Figma references

Use these nodes as the source of truth for the custom UI kit and screen implementation:

- `UI-Kit.-Design-System`
  - `node-id=22666-3460`
  - `node-id=22666-3611`
  - `node-id=22666-3640`
  - `node-id=22666-3972`
  - `node-id=22666-4347`
  - `node-id=22666-4744`
  - `node-id=22666-5010`
  - `node-id=22666-5056`
  - `node-id=22666-1445`
  - `node-id=22666-5090`
- `Interface-System.-Design-System`
  - `node-id=15460-41100`
  - `node-id=15453-14685`
  - `node-id=4770-56165`

---

## 4. File and folder structure (target)

```
src/
  api/           # mock or client for goods + update price
  components/    # GoodsList, PriceEditForm/Modal, etc.
  types/         # Good, PriceUpdate, etc.
  App.tsx
  main.tsx
public/
assets/          # existing icons etc.
```

---

*Last updated: 2026-03-11 — Updated: Figma-first custom UI kit, local mock backend/persistence, polished UI.* 
