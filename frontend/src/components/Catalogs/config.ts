import { z } from "zod"

// Shared validation matching the backend Pydantic schemas:
// name -> required, max 255; description -> optional, max 500.
export const catalogFormSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required" })
    .max(255, { message: "Name must be 255 characters or fewer" }),
  description: z
    .string()
    .max(500, { message: "Description must be 500 characters or fewer" })
    .optional(),
})

export type CatalogFormData = z.infer<typeof catalogFormSchema>

// Every catalog *Public type satisfies this shape.
export interface CatalogRecord {
  id: string
  name: string
  description?: string | null
}

export interface CatalogCreate {
  name: string
  description?: string | null
}

export interface CatalogUpdate {
  name?: string | null
  description?: string | null
}

/**
 * Describes one catalog so the generic CatalogManager can drive list/create/
 * update/delete without per-catalog duplication. `slug` feeds the query key.
 */
export interface CatalogConfig {
  /** URL-safe identifier, also used as the query key suffix. */
  slug: string
  /** Plural title shown in the page heading. */
  title: string
  /** Singular noun used in dialog copy ("Add Movement"). */
  singular: string
  /** Short description shown under the page heading. */
  description: string
  list: () => Promise<{ data: CatalogRecord[]; count: number }>
  create: (body: CatalogCreate) => Promise<CatalogRecord>
  update: (id: string, body: CatalogUpdate) => Promise<CatalogRecord>
  remove: (id: string) => Promise<unknown>
}

export function getCatalogQueryKey(config: CatalogConfig) {
  return ["catalogs", config.slug]
}

export function getCatalogQueryOptions(config: CatalogConfig) {
  return {
    queryFn: () => config.list(),
    queryKey: getCatalogQueryKey(config),
  }
}
