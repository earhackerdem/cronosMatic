import { createFileRoute } from "@tanstack/react-router"

import { CatalogsService } from "@/client"
import { CatalogManager } from "@/components/Catalogs/CatalogManager"
import type { CatalogConfig } from "@/components/Catalogs/config"

const config: CatalogConfig = {
  slug: "movements",
  title: "Movements",
  singular: "Movement",
  description: "Manage watch movement types",
  list: () => CatalogsService.readMovements(),
  create: (body) => CatalogsService.createMovement({ requestBody: body }),
  update: (id, body) =>
    CatalogsService.updateMovement({ id, requestBody: body }),
  remove: (id) => CatalogsService.deleteMovement({ id }),
}

export const Route = createFileRoute("/_layout/admin/catalogs/movements")({
  component: () => <CatalogManager config={config} />,
  head: () => ({
    meta: [{ title: "Movements - FastAPI Template" }],
  }),
})
