## Context

The backend (Ticket 005 / `catalog-crud` capability) exposes superuser-only CRUD endpoints for four structurally-identical catalogs at `/api/v1/catalogs/{movements,case-materials,target-genders,watch-styles}/`. Each entity has the same shape: `id` (UUID), `name` (str, unique, max 255), `description` (str | None, max 500). List responses are wrapped as `{ data: [...], count: int }`.

The frontend is a React 19 + Vite app using TanStack Router (file-based routing), TanStack Query, TanStack Table via a shared `DataTable` component, Radix/shadcn-style UI components, React Hook Form + Zod, and Sonner toasts. The existing `/admin` (users) and `/items` features already establish every pattern needed: superuser-guarded routes, paginated tables, add/edit/delete dialogs, action menus, `useCustomToast`, `handleError`, and Suspense fallbacks. The catalog services are not yet in the generated client (`frontend/src/client/`) because the backend OpenAPI schema must be regenerated first.

## Goals / Non-Goals

**Goals:**
- Make the four catalog services available in the typed client.
- Provide superuser-only routes and sidebar navigation for each catalog.
- Provide list / create / update / delete for each catalog, matching backend validation.
- Avoid duplication across the four near-identical catalogs via one generic component.
- Reuse existing UI/UX patterns for visual and behavioral consistency.

**Non-Goals:**
- No backend changes (endpoints already exist).
- No bulk import/export, search, or sorting beyond what `DataTable` already offers.
- No changes to non-superuser experience.
- No new third-party dependencies.

## Decisions

### Decision: Generic `CatalogManager` configured per catalog
The four catalogs differ only in their service methods, labels, route paths, and query keys. Rather than four copies of table + dialogs, introduce a single generic `CatalogManager<TPublic, TCreate, TUpdate>` component plus a small per-catalog config object (`{ title, singular, queryKey, list, create, update, remove }`). Each route file constructs the config from the generated service and renders `<CatalogManager config={...} />`.

- **Why over per-catalog components:** the entities are identical (name + description); duplicating four sets of dialogs and columns would be ~4× the code with no behavioral difference, and the ticket explicitly asks for a DRY reusable manager.
- **Alternative considered:** copy the Items components four times — rejected as high-maintenance and contrary to the ticket.
- **Alternative considered:** fully data-driven field schema (render arbitrary fields from config) — rejected as over-engineering; all four share the exact same two fields, so a fixed name/description form is simpler. If catalogs diverge later, the form can be made config-driven then.

### Decision: Shared Zod schema for name/description
Because all four entities share identical validation, define one Zod schema (`name`: required string, ≤255; `description`: optional string, ≤500) used by both create and edit forms. This guarantees client validation matches the Pydantic constraints in one place.

### Decision: Route structure under existing protected layout
Add routes under `frontend/src/routes/_layout/admin/catalogs/` — `movements.tsx`, `case-materials.tsx`, `target-genders.tsx`, `watch-styles.tsx` — each guarded with the same `beforeLoad` superuser check used by `/admin` (fetch current user, redirect non-superusers to `/`). The `_layout` parent already enforces authentication. The TanStack Router file-based plugin regenerates `routeTree.gen.ts`.

- **Alternative considered:** a single `/admin/catalogs` page with tabs — rejected in favor of distinct routes per the ticket's AC2, which improves deep-linking and sidebar mapping.

### Decision: Query keys and cache invalidation
Each catalog uses a stable query key (e.g. `["catalogs", "movements"]`) via a `getCatalogQueryOptions(config)` helper, mirroring `getItemsQueryOptions`. Mutations invalidate that key on success so the table refreshes, consistent with the Items pattern. Lists use `useSuspenseQuery` wrapped in `<Suspense>` with a Pending fallback.

### Decision: Reuse existing primitives
Use the existing `DataTable`, `Dialog`, `Form`/`FormField`, `LoadingButton`, `useCustomToast` (`showSuccessToast`/`showErrorToast`), and `handleError` rather than introducing new ones, so visuals and error/loading behavior match the rest of the app.

## Risks / Trade-offs

- **Client must be regenerated before frontend code compiles** → The catalog services don't exist in `src/client/` yet. Mitigation: first task is to ensure the backend OpenAPI schema includes the catalog routes and run the client generation; all subsequent work depends on it.
- **Generic component typing complexity** → Generics over create/update/public types can get awkward. Mitigation: keep the public shape constrained to `{ id; name; description? }` and pass typed service callbacks in the config so call sites stay type-safe without deep generic gymnastics.
- **Over-abstraction risk if catalogs diverge later** → A generic manager assumes the entities stay identical. Mitigation: the config object is the seam; a diverging catalog can opt into a custom form/columns without rewriting the others.
- **Superuser guard duplicated per route file** → Four `beforeLoad` blocks. Mitigation: extract a shared `requireSuperuser` helper reused by all catalog routes (and optionally `/admin`).

## Migration Plan

1. Ensure backend OpenAPI schema exposes the catalog routes; regenerate the frontend client (`openapi.json` → `src/client/`).
2. Add the generic `CatalogManager`, shared Zod schema, dialogs, columns, action menu, and Pending fallback under `src/components/Catalogs/`.
3. Add the four route files and let the router plugin regenerate `routeTree.gen.ts`.
4. Add sidebar navigation entries (superuser-only).
5. Verify in-app: each route lists, creates, edits, and deletes records as a superuser; non-superusers are redirected.

Rollback: revert the frontend commit; no backend or data changes are involved, so rollback is purely client-side.

## Open Questions

- Should catalogs be grouped under a single collapsible "Catalogs" sidebar section, or listed as flat entries? (Leaning toward a grouped section for tidiness; final styling left to implementation.)
