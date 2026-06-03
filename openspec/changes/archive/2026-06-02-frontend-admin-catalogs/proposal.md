## Why

The backend exposes superuser-only CRUD endpoints for the four base watch catalogs (Movement, Case Material, Target Gender, Watch Style), but there is no UI to manage them. This data must be populated and maintained before watch records can be created, so administrators currently have no way to do their job without raw API calls.

## What Changes

- Regenerate the frontend OpenAPI client so the four catalog services (`MovementsService`, `CaseMaterialsService`, `TargetGendersService`, `WatchStylesService`) and their types are available.
- Add superuser-protected admin routes for catalog management nested under the existing `/_layout` protected layout (e.g. `/admin/catalogs/movements`, `/admin/catalogs/case-materials`, `/admin/catalogs/target-genders`, `/admin/catalogs/watch-styles`).
- Add catalog navigation entries to the admin sidebar, visible only to superusers.
- Implement a reusable generic "Catalog Manager" component (table + add/edit/delete) parameterized by the catalog's service methods, query keys, and labels, to keep the four structurally-identical catalogs DRY.
- Provide data tables (read-all), create/edit forms in modals, and delete with a confirmation dialog, reusing the existing DataTable, Dialog, React Hook Form + Zod, Sonner toast, and Suspense loading patterns.
- Enforce client-side form validation matching the backend Pydantic schemas (`name` required, max 255; `description` optional, max 500).

## Capabilities

### New Capabilities
- `catalog-admin-ui`: Frontend admin interface for browsing and managing the four base watch catalogs (Movement, Case Material, Target Gender, Watch Style) via superuser-protected routes, with list tables and create/update/delete operations.

### Modified Capabilities
<!-- No backend requirement changes; this consumes the existing catalog-crud capability. -->

## Impact

- **Frontend code**: `frontend/src/client/` (regenerated), new `frontend/src/routes/_layout/admin/catalogs/*`, new `frontend/src/components/Catalogs/*` (generic Catalog Manager + table columns, add/edit/delete dialogs, action menu), `frontend/src/components/Sidebar/` (navigation), `frontend/src/components/Pending/` (loading fallback).
- **APIs consumed**: existing `/api/v1/catalogs/{movements,case-materials,target-genders,watch-styles}/` endpoints (superuser-only).
- **Dependencies**: no new packages; uses existing TanStack Router/Query/Table, Radix UI, React Hook Form, Zod, Sonner.
- **No backend changes**; the `catalog-crud` capability is consumed as-is.
