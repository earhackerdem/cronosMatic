import { createFileRoute, Outlet } from "@tanstack/react-router"

import { requireSuperuser } from "@/lib/auth-guard"

export const Route = createFileRoute("/_layout/admin")({
  component: AdminLayout,
  beforeLoad: requireSuperuser,
})

function AdminLayout() {
  return <Outlet />
}
