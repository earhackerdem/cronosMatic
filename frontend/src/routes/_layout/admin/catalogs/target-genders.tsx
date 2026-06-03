import { createFileRoute } from "@tanstack/react-router"

import { CatalogsService } from "@/client"
import { CatalogManager } from "@/components/Catalogs/CatalogManager"
import type { CatalogConfig } from "@/components/Catalogs/config"

const config: CatalogConfig = {
  slug: "target-genders",
  title: "Target Genders",
  singular: "Target Gender",
  description: "Manage watch target gender types",
  list: () => CatalogsService.readTargetGenders(),
  create: (body) => CatalogsService.createTargetGender({ requestBody: body }),
  update: (id, body) =>
    CatalogsService.updateTargetGender({ id, requestBody: body }),
  remove: (id) => CatalogsService.deleteTargetGender({ id }),
}

export const Route = createFileRoute("/_layout/admin/catalogs/target-genders")({
  component: () => <CatalogManager config={config} />,
  head: () => ({
    meta: [{ title: "Target Genders - FastAPI Template" }],
  }),
})
