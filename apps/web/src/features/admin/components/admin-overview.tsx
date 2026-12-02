import Link from "next/link"
import { ChevronLeft, ClipboardList } from "lucide-react"
import { PageLayout, DashboardLayout } from "@/components/patterns/page-layouts"
import { SurfaceCard, CardHeader } from "@/components/shared/surface-card"
import { EmptyState } from "@/components/shared/empty-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { adminSections, adminHref } from "../sections"

export function AdminOverview() {
  const shortcuts = adminSections.filter(section => ["requests", "products", "services", "customers"].includes(section.slug))
  return <PageLayout title="الرئيسية" description="متابعة أعمال الشركة والوصول إلى أقسام الإدارة." context="مساحة العمل / الرئيسية">
    <div className="admin-preview-note"><StatusBadge tone="blue" label="معاينة تطويرية"/><span>هيكل لوحة التحكم قيد التجهيز. لم يتم ربط بيانات الأعمال بعد.</span></div>
    <DashboardLayout summary={<section className="admin-shortcuts" aria-label="الوصول السريع">
      {shortcuts.map(section => { const { slug, label, icon: Icon } = section; return <Link key={slug} href={adminHref(section)} className="surface shared-card admin-shortcut">
        <span className="admin-shortcut-icon"><Icon size={20} strokeWidth={1.8} aria-hidden="true"/></span>
        <span className="admin-shortcut-copy"><strong>{label}</strong><small>فتح القسم</small></span>
        <ChevronLeft size={16} aria-hidden="true" className="admin-shortcut-arrow"/>
      </Link> })}
    </section>} main={<SurfaceCard className="workspace-panel admin-recent-requests">
      <CardHeader title="أحدث الطلبات" description="متابعة طلبات المنتجات والخدمات" actions={<Link href="/admin/requests" className="admin-text-link">عرض الطلبات <ChevronLeft size={15} aria-hidden="true"/></Link>}/>
      <EmptyState icon={<ClipboardList size={28} strokeWidth={1.65}/>} title="لم يتم ربط بيانات الطلبات بعد" description="ستظهر الطلبات هنا بعد تنفيذ وربط وحدة الطلبات."/>
    </SurfaceCard>} secondary={<SurfaceCard className="workspace-panel admin-development-panel">
      <CardHeader title="أدوات التطوير" description="مراجعة جاهزية البيئة والمكونات أثناء بناء المنصة."/>
      <div className="admin-development-links"><Link href="/">جاهزية بيئة العمل <ChevronLeft size={15} aria-hidden="true"/></Link><Link href="/design-system">معرض المكونات <ChevronLeft size={15} aria-hidden="true"/></Link><Link href="/layout-lab">مختبر التخطيطات <ChevronLeft size={15} aria-hidden="true"/></Link></div>
    </SurfaceCard>}/>
  </PageLayout>
}
