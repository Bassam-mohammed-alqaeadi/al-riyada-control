import { Activity, LayoutTemplate } from "lucide-react"
import { adminHome, adminSections, adminHref } from "@/features/admin/sections"

const preview = process.env.NODE_ENV === "development"
export const workspaceHome = preview ? "/admin" : "/"
export const workspaceNavigation = [
  ...(preview ? [
    { ...adminHome, group: "home" },
    ...adminSections.map(section => ({ label: section.label, icon: section.icon, href: adminHref(section), group: section.group })),
  ] : []),
  { label: "جاهزية بيئة العمل", icon: Activity, href: "/", group: "development" },
  ...(preview ? [{ label: "معرض المكونات", icon: LayoutTemplate, href: "/design-system", group: "development" }, { label: "مختبر التخطيطات", icon: LayoutTemplate, href: "/layout-lab", group: "development" }, {label:"الإعدادات الشخصية",icon:LayoutTemplate,href:"/preferences",group:"development"}] : []),
]
export const workspaceGroups = [
  { id: "home", label: "" },
  { id: "operations", label: "العمليات" },
  { id: "catalog", label: "الكتالوج" },
  { id: "business", label: "الأعمال" },
  { id: "platform", label: "إدارة المنصة" },
  { id: "development", label: "أدوات التطوير" },
] as const
