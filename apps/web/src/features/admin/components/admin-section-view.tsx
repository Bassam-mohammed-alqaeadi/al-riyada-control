import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { SurfaceCard, CardHeader } from "@/components/shared/surface-card"
import { EmptyState } from "@/components/shared/empty-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { PageLayout, ResourceListLayout, MasterDetailLayout, SettingsLayout, StudioLayout } from "@/components/patterns/page-layouts"
import type { AdminSection } from "../sections"

export function AdminSectionView({ section }: { section: AdminSection }) {
  const Icon=section.icon
  const unavailable=<EmptyState icon={<Icon size={28} strokeWidth={1.65}/>} title="لم يتم ربط هذا القسم بعد" description="ستضاف العمليات الفعلية عند تنفيذ وحدة الأعمال وعقودها."/>
  const heading=<CardHeader title={"إدارة "+section.label} actions={<StatusBadge tone="neutral" label="قيد التطوير"/>}/>
  return <PageLayout title={section.label} description={section.description} context={<>مساحة العمل <ChevronLeft size={12} aria-hidden="true"/> {section.label}</>} actions={<Link href="/admin" className="admin-text-link">الرئيسية</Link>}>
    {section.slug==="requests"?<MasterDetailLayout list={<>{heading}{unavailable}</>} detail={<EmptyState kind="selection"/>}/>:section.slug==="settings"?<SettingsLayout navigation={<><CardHeader title="مجموعات الإعدادات"/><p className="arc-muted">الشركة · المستخدمون · التفضيلات</p></>}><SurfaceCard className="workspace-panel">{heading}{unavailable}</SurfaceCard></SettingsLayout>:section.slug==="customization"?<StudioLayout tools={<><CardHeader title="العناصر"/><p className="arc-muted">الأنواع والحقول</p></>} canvas={<>{heading}{unavailable}</>} properties={<><CardHeader title="الخصائص"/><EmptyState kind="selection"/></>}/>:<ResourceListLayout toolbar={heading}>{unavailable}</ResourceListLayout>}
  </PageLayout>
}
