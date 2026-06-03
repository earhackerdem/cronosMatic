import {
  Briefcase,
  Cog,
  Gem,
  Home,
  Tag,
  Users,
  VenetianMask,
} from "lucide-react"

import { SidebarAppearance } from "@/components/Common/Appearance"
import { Logo } from "@/components/Common/Logo"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar"
import useAuth from "@/hooks/useAuth"
import { type Item, Main } from "./Main"
import { User } from "./User"

const baseItems: Item[] = [
  { icon: Home, title: "Dashboard", path: "/" },
  { icon: Briefcase, title: "Items", path: "/items" },
]

const catalogItems: Item[] = [
  { icon: Cog, title: "Movements", path: "/admin/catalogs/movements" },
  {
    icon: Gem,
    title: "Case Materials",
    path: "/admin/catalogs/case-materials",
  },
  {
    icon: VenetianMask,
    title: "Target Genders",
    path: "/admin/catalogs/target-genders",
  },
  { icon: Tag, title: "Watch Styles", path: "/admin/catalogs/watch-styles" },
]

export function AppSidebar() {
  const { user: currentUser } = useAuth()
  const isSuperuser = currentUser?.is_superuser

  const items = isSuperuser
    ? [...baseItems, { icon: Users, title: "Admin", path: "/admin" }]
    : baseItems

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="px-4 py-6 group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:items-center">
        <Logo variant="responsive" />
      </SidebarHeader>
      <SidebarContent>
        <Main items={items} />
        {isSuperuser ? <Main items={catalogItems} label="Catalogs" /> : null}
      </SidebarContent>
      <SidebarFooter>
        <SidebarAppearance />
        <User user={currentUser} />
      </SidebarFooter>
    </Sidebar>
  )
}

export default AppSidebar
