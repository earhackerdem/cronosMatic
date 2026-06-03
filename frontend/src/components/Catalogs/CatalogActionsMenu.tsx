import { EllipsisVertical } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { CatalogConfig, CatalogRecord } from "./config"
import DeleteCatalog from "./DeleteCatalog"
import EditCatalog from "./EditCatalog"

interface CatalogActionsMenuProps {
  config: CatalogConfig
  record: CatalogRecord
}

export const CatalogActionsMenu = ({
  config,
  record,
}: CatalogActionsMenuProps) => {
  const [open, setOpen] = useState(false)

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <EllipsisVertical />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <EditCatalog
          config={config}
          record={record}
          onSuccess={() => setOpen(false)}
        />
        <DeleteCatalog
          config={config}
          id={record.id}
          onSuccess={() => setOpen(false)}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
