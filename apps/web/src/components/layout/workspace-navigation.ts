import { LayoutDashboard, LayoutTemplate } from "lucide-react"

// Only implemented routes; not an authorization registry.
export const workspaceNavigation = [
  { label: "جاهزية بيئة العمل", icon: LayoutDashboard, href: "/" },
  ...(process.env.NODE_ENV === "development" ? [{ label: "معرض المكونات", icon: LayoutTemplate, href: "/design-system" }] : []),
]
