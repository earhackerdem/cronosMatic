import { useSuspenseQuery } from "@tanstack/react-query"
import { Search } from "lucide-react"
import { Suspense, useMemo } from "react"

import { DataTable } from "@/components/Common/DataTable"
import AddCatalog from "./AddCatalog"
import { getCatalogColumns } from "./columns"
import { type CatalogConfig, getCatalogQueryOptions } from "./config"
import PendingCatalog from "./PendingCatalog"

interface CatalogManagerProps {
  config: CatalogConfig
}

function CatalogTableContent({ config }: CatalogManagerProps) {
  const { data } = useSuspenseQuery(getCatalogQueryOptions(config))
  const columns = useMemo(() => getCatalogColumns(config), [config])

  if (data.data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-12">
        <div className="rounded-full bg-muted p-4 mb-4">
          <Search className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold">
          No {config.title.toLowerCase()} yet
        </h3>
        <p className="text-muted-foreground">
          Add a new {config.singular.toLowerCase()} to get started
        </p>
      </div>
    )
  }

  return <DataTable columns={columns} data={data.data} />
}

export function CatalogManager({ config }: CatalogManagerProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{config.title}</h1>
          <p className="text-muted-foreground">{config.description}</p>
        </div>
        <AddCatalog config={config} />
      </div>
      <Suspense fallback={<PendingCatalog />}>
        <CatalogTableContent config={config} />
      </Suspense>
    </div>
  )
}

export default CatalogManager
