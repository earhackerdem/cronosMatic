import { createFileRoute } from "@tanstack/react-router"

import { CatalogsService } from "@/client"
import { CatalogManager } from "@/components/Catalogs/CatalogManager"
import type { CatalogConfig } from "@/components/Catalogs/config"

const config: CatalogConfig = {
  slug: "case-materials",
  title: "Case Materials",
  singular: "Case Material",
  description: "Manage watch case material types",
  list: () => CatalogsService.readCaseMaterials(),
  create: (body) => CatalogsService.createCaseMaterial({ requestBody: body }),
  update: (id, body) =>
    CatalogsService.updateCaseMaterial({ id, requestBody: body }),
  remove: (id) => CatalogsService.deleteCaseMaterial({ id }),
}

export const Route = createFileRoute("/_layout/admin/catalogs/case-materials")({
  component: () => <CatalogManager config={config} />,
  head: () => ({
    meta: [{ title: "Case Materials - FastAPI Template" }],
  }),
})
