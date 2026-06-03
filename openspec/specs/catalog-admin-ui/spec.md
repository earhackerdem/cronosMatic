# Spec: Catalog Admin UI

## Purpose

Defines requirements for the frontend admin experience that lets superusers manage the four base watch catalogs (Movement, Case Material, Target Gender, Watch Style). It covers the generated API client services, superuser-protected admin routes and navigation, and a reusable generic catalog manager that provides listing, creation, editing, and deletion of catalog records against the backend catalog CRUD endpoints.

## Requirements

### Requirement: Catalog services available in API client
The frontend OpenAPI client SHALL expose typed service methods and types for all four base catalogs (Movement, Case Material, Target Gender, Watch Style), covering list, read-one, create, update, and delete operations.

#### Scenario: Catalog services generated
- **WHEN** the OpenAPI client is generated from the backend schema that registers the catalog routes
- **THEN** the client exposes a service for each catalog with methods to list, create, update, and delete records
- **AND** the corresponding request/response TypeScript types are available for import

### Requirement: Catalog admin routes are superuser-protected
The system SHALL provide admin routes for managing each catalog, accessible only to authenticated superusers.

#### Scenario: Superuser opens a catalog route
- **WHEN** a logged-in superuser navigates to a catalog admin route (e.g. `/admin/catalogs/movements`)
- **THEN** the catalog management view is rendered

#### Scenario: Non-superuser is redirected
- **WHEN** an authenticated non-superuser navigates to a catalog admin route
- **THEN** the system redirects them to the dashboard home and does not render the catalog view

#### Scenario: Unauthenticated user is redirected to login
- **WHEN** an unauthenticated user navigates to a catalog admin route
- **THEN** the system redirects them to the login page

### Requirement: Catalog navigation in admin sidebar
The admin sidebar SHALL include navigation entries for each of the four catalogs, visible only to superusers.

#### Scenario: Superuser sees catalog navigation
- **WHEN** a superuser views the sidebar
- **THEN** navigation entries for Movements, Case Materials, Target Genders, and Watch Styles are shown and link to their respective routes

#### Scenario: Non-superuser does not see catalog navigation
- **WHEN** a non-superuser views the sidebar
- **THEN** no catalog navigation entries are shown

### Requirement: Catalog records are listed in a data table
Each catalog view SHALL display existing records in a paginated data table fetched from the catalog's list endpoint, showing name and description.

#### Scenario: Records render in the table
- **WHEN** a superuser opens a catalog view and the list request succeeds
- **THEN** the existing records are displayed in a table with name and description columns and pagination controls

#### Scenario: Loading state while fetching
- **WHEN** the list request is in flight
- **THEN** a loading/skeleton fallback is shown until data resolves

#### Scenario: Empty catalog
- **WHEN** the catalog has no records
- **THEN** the table shows an empty state instead of rows

### Requirement: Create catalog record
Each catalog view SHALL allow a superuser to create a new record via a form in a modal, validating input before submission.

#### Scenario: Successful create
- **WHEN** a superuser submits the create form with a valid name (and optional description)
- **THEN** the record is created via the catalog's create endpoint
- **AND** the table refreshes to include the new record
- **AND** a success toast is shown

#### Scenario: Client-side validation matches backend schema
- **WHEN** a superuser submits the create form with a missing name, a name longer than 255 characters, or a description longer than 500 characters
- **THEN** the form shows a validation error and does not call the create endpoint

#### Scenario: Server rejects create
- **WHEN** the create endpoint returns an error (e.g. duplicate name)
- **THEN** an error toast with the server message is shown and the modal remains open

### Requirement: Update catalog record
Each catalog view SHALL allow a superuser to edit an existing record via a form in a modal pre-filled with current values.

#### Scenario: Successful update
- **WHEN** a superuser edits a record and submits valid values
- **THEN** the record is updated via the catalog's update endpoint
- **AND** the table reflects the updated values
- **AND** a success toast is shown

#### Scenario: Update validation
- **WHEN** a superuser submits the edit form with invalid values (missing name, name > 255, description > 500)
- **THEN** the form shows a validation error and does not call the update endpoint

### Requirement: Delete catalog record with confirmation
Each catalog view SHALL allow a superuser to delete a record only after confirming in a dialog.

#### Scenario: Confirmed delete
- **WHEN** a superuser triggers delete and confirms in the confirmation dialog
- **THEN** the record is deleted via the catalog's delete endpoint
- **AND** the table refreshes to remove the record
- **AND** a success toast is shown

#### Scenario: Cancelled delete
- **WHEN** a superuser triggers delete but cancels the confirmation dialog
- **THEN** no delete request is sent and the record remains

#### Scenario: Delete blocked by server
- **WHEN** the delete endpoint returns a conflict (record referenced by other data)
- **THEN** an error toast with the server message is shown and the record remains

### Requirement: Reusable generic catalog manager
The four catalog views SHALL share a single reusable generic component parameterized by the catalog's service methods, query keys, and display labels, so behavior is consistent and not duplicated per catalog.

#### Scenario: Generic component drives all catalogs
- **WHEN** any of the four catalog views is rendered
- **THEN** it is produced by the same generic catalog manager component configured with that catalog's services, query key, and labels
