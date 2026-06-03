import { createFileRoute } from "@tanstack/react-router"

import { CatalogsService } from "@/client"
import { CatalogManager } from "@/components/Catalogs/CatalogManager"
import type { CatalogConfig } from "@/components/Catalogs/config"

const config: CatalogConfig = {
  slug: "watch-styles",
  title: "Watch Styles",
  singular: "Watch Style",
  description: "Manage watch style types",
  list: () => CatalogsService.readWatchStyles(),
  create: (body) => CatalogsService.createWatchStyle({ requestBody: body }),
  update: (id, body) =>
    CatalogsService.updateWatchStyle({ id, requestBody: body }),
  remove: (id) => CatalogsService.deleteWatchStyle({ id }),
}

export const Route = createFileRoute("/_layout/admin/catalogs/watch-styles")({
  component: () => <CatalogManager config={config} />,
  head: () => ({
    meta: [{ title: "Watch Styles - FastAPI Template" }],
  }),
})
