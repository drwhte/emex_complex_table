# Implementation rules

These rules apply when implementing the Seller Price Edit MVP. Follow Senior Software Engineer / Senior Frontend Developer standards: clarity, consistency, and maintainability over cleverness.

---

## Mandatory process rules

1. **Git after meaningful changes**  
   After every meaningful change (feature, fix, or refactor that affects behavior or structure), make a git commit and push to GitHub. Keep commits atomic and messages clear.

2. **No workflow spam**  
   Do not generate extra reports, summaries, retrospectives, or status writeups unless explicitly requested. Prefer doing the work and updating DEVELOPMENT_PLAN.md.

3. **Single documentation hub**  
   Do not create additional plans, sprint docs, or extra documentation files. All project documentation lives in **DEVELOPMENT_PLAN.md** only.

4. **Progress only in DEVELOPMENT_PLAN.md**  
   Track progress and completion only inside **DEVELOPMENT_PLAN.md** (e.g. phase status, progress log). Do not create separate tracking files.

5. **Changes → update DEVELOPMENT_PLAN.md**  
   If requirements, scope, or implementation decisions change during development, update **DEVELOPMENT_PLAN.md** directly. Do not create new planning documents.

---

## Code and implementation standards

- **MVP-first**  
   Optimize for a working, shippable MVP. Avoid overengineering and speculative features.

- **Simple over complex**  
   Prefer straightforward, maintainable solutions. Introduce abstractions only when they clearly reduce duplication or complexity.

- **TypeScript**  
   Use TypeScript for all application code. Prefer explicit types for public APIs and data shapes; avoid `any` unless necessary for integration.

- **React**  
   Use function components and hooks. Keep components focused; extract reusable logic into hooks or small modules when it improves readability.

- **Data layer**  
   Keep the “save price” and “load list” logic in a single place (e.g. `api/` or `services/`) so it can be swapped for a real backend later without touching UI.

- **Validation**  
   Validate price input (e.g. positive number, allowed decimals) before submit. Show validation errors next to the field or in the edit surface.

- **Errors and loading**  
   Handle save failures and show a clear error state; allow retry or correction. Use loading states for async actions so the UI does not feel broken.

- **Accessibility**  
   Use semantic HTML (e.g. tables/lists, labels, buttons). Ensure keyboard use and focus order are reasonable for the edit flow.

- **Styling**  
   Keep styles consistent and minimal (e.g. one approach: CSS Modules or a single stylesheet). Reuse existing assets in `assets/icons/` where relevant.

---

## File and structure

- Follow the target structure in **DEVELOPMENT_PLAN.md** (`src/api`, `src/components`, `src/types`, etc.).
- Name files and components clearly (e.g. `GoodsList`, `PriceEditForm`, `goodsApi.ts`).
- Prefer small, single-purpose files over large monoliths.

---

## When something is unclear

Ask only for the minimum information needed to continue. Prefer making a reasonable assumption and documenting it in DEVELOPMENT_PLAN.md over blocking on open questions.
