import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { PageHeading } from "@/components/shared/page-heading"
import { SurfaceCard, CardHeader } from "@/components/shared/surface-card"
import { EmptyState } from "@/components/shared/empty-state"
import { StatusBadge } from "@/components/shared/status-badge"
import type { AdminSection } from "../sections"

export function AdminSectionView({ section }: { section: AdminSection }) {
  const Icon = section.icon
  return <div className="workspace-page">
    <PageHeading title={section.label} description={section.description} context={<>مساحة العمل <ChevronLeft size={12} aria-hidden="true"/> {section.label}</>}/>
    <SurfaceCard className="workspace-panel">
      <CardHeader title={"إدارة " + section.label} description="الهيكل المبدئي للقسم" actions={<StatusBadge tone="neutral" label="قيد التطوير"/>}/>
      <EmptyState icon={<Icon size={28} strokeWidth={1.65}/>} title="لم يتم ربط هذا القسم بعد" description="هذه معاينة للتخطيط فقط. ستُضاف عمليات الإدارة عند تنفيذ وحدة الأعمال وعقودها." action={<Link className="admin-text-link" href="/admin">العودة إلى الرئيسية</Link>}/>
    </SurfaceCard>
  </div>
}
