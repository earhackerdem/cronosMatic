import type { ColumnDef } from "@tanstack/react-table"

import { cn } from "@/lib/utils"
import { CatalogActionsMenu } from "./CatalogActionsMenu"
import type { CatalogConfig, CatalogRecord } from "./config"

export function getCatalogColumns(
  config: CatalogConfig,
): ColumnDef<CatalogRecord>[] {
  return [
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }) => (
        <span className="font-medium">{row.original.name}</span>
      ),
    },
    {
      accessorKey: "description",
      header: "Description",
      cell: ({ row }) => {
        const description = row.original.description
        return (
          <span
            className={cn(
              "max-w-xs truncate block text-muted-foreground",
              !description && "italic",
            )}
          >
            {description || "No description"}
          </span>
        )
      },
    },
    {
      id: "actions",
      header: () => <span className="sr-only">Actions</span>,
      cell: ({ row }) => (
        <div className="flex justify-end">
          <CatalogActionsMenu config={config} record={row.original} />
        </div>
      ),
    },
  ]
}
