## 1. API Client

- [x] 1.1 Confirm the backend OpenAPI schema registers the four catalog routers; regenerate `frontend/openapi.json` from the backend
- [x] 1.2 Run the client generator (`@hey-api/openapi-ts`) and verify `frontend/src/client/` now exposes services and types for Movements, Case Materials, Target Genders, and Watch Styles (list/create/update/delete)

## 2. Shared Catalog Infrastructure

- [x] 2.1 Add a shared Zod schema for catalog records (`name`: required, max 255; `description`: optional, max 500) under `frontend/src/components/Catalogs/`
- [x] 2.2 Define a `CatalogConfig` type and a `getCatalogQueryOptions(config)` helper (stable query key per catalog, e.g. `["catalogs", "<slug>"]`) mirroring `getItemsQueryOptions`
- [x] 2.3 Extract a reusable `requireSuperuser` route guard helper (fetch current user, redirect non-superusers to `/`) and reuse it across catalog routes

## 3. Generic Catalog Manager Components

- [x] 3.1 Implement `AddCatalog` dialog (Dialog + React Hook Form + Zod) that calls the config's create method, invalidates the query, and shows success/error toasts via `useCustomToast`/`handleError`
- [x] 3.2 Implement `EditCatalog` dialog pre-filled with the record's values that calls the config's update method, invalidates the query, and shows toasts
- [x] 3.3 Implement `DeleteCatalog` confirmation dialog that calls the config's delete method only on confirm, invalidates the query, and shows toasts (including server conflict errors)
- [x] 3.4 Implement `CatalogActionsMenu` (dropdown with Edit/Delete) wiring rows to the edit and delete dialogs
- [x] 3.5 Implement catalog table columns (`name`, `description`, actions) for `DataTable`
- [x] 3.6 Implement the generic `CatalogManager` component (title/add button, `useSuspenseQuery` list, `DataTable`, empty state) parameterized by `CatalogConfig`
- [x] 3.7 Add a `PendingCatalog` Suspense fallback (skeleton) consistent with existing Pending components

## 4. Routes & Navigation

- [x] 4.1 Create `frontend/src/routes/_layout/admin/catalogs/movements.tsx` building the Movement config and rendering `<CatalogManager>` inside `<Suspense fallback={<PendingCatalog/>}>`, guarded by `requireSuperuser`
- [x] 4.2 Create `.../case-materials.tsx` for Case Material (same pattern)
- [x] 4.3 Create `.../target-genders.tsx` for Target Gender (same pattern)
- [x] 4.4 Create `.../watch-styles.tsx` for Watch Style (same pattern)
- [x] 4.5 Verify `routeTree.gen.ts` regenerates with the new routes
- [x] 4.6 Add catalog navigation entries (Movements, Case Materials, Target Genders, Watch Styles) to the admin sidebar, visible only to superusers

## 5. Verification

- [x] 5.1 As a superuser, verify each route lists records (with loading + empty states), creates, edits, and deletes records (with confirmation), and shows success/error toasts — e2e PASSED (`tests/catalogs.spec.ts`, 8/8) against the Vite dev server on :5173.
- [x] 5.2 Verify client-side validation rejects missing name, name > 255, and description > 500 without calling the API — e2e PASSED (validation assertions in `tests/catalogs.spec.ts`); shared `catalogFormSchema` via `zodResolver`.
- [x] 5.3 Verify a non-superuser is redirected to `/` and an unauthenticated user is redirected to login; sidebar entries are hidden for non-superusers — non-superuser redirect + hidden-nav e2e test PASSED; unauthenticated redirect enforced by parent `_layout` guard.
- [x] 5.4 Run frontend lint/typecheck and confirm no errors — `tsc` clean, `biome` clean, production `build` succeeds (catalog routes code-split into their own chunks).
