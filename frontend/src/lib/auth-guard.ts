import { redirect } from "@tanstack/react-router"

import { UsersService } from "@/client"

/**
 * Route `beforeLoad` guard: ensures the current user is a superuser, otherwise
 * redirects to the dashboard home. Authentication itself is enforced by the
 * parent `_layout` route.
 */
export async function requireSuperuser() {
  const user = await UsersService.readUserMe()
  if (!user.is_superuser) {
    throw redirect({ to: "/" })
  }
}
