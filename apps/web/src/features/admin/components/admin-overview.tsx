import Link from "next/link"
import { ArrowUpLeft, ChevronLeft, ClipboardList, Globe } from "lucide-react"
import { PageLayout } from "@/components/patterns/page-layouts"
import { SurfaceCard, CardHeader } from "@/components/shared/surface-card"
import { EmptyState } from "@/components/shared/empty-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { adminSections, adminHref } from "../sections"

export function AdminOverview() {
  const commercial = adminSections.filter(s=>["products","services","requests","customers","sales"].includes(s.slug))
  return <PageLayout title="نظرة عامة على الأعمال" description="مساحة إدارة الريادة كنترول." context="إدارة الشركة">
    <div className="arc-business-intro"><div><span className="arc-business-kicker">الريادة كنترول · الخدمات البيئية</span><h2>أعمال الشركة في مكان واحد</h2><p>من عرض الخدمات والمنتجات إلى متابعة الطلبات وعلاقات العملاء.</p></div><Link href="/admin/requests" className="arc-business-cta">مساحة الطلبات <ArrowUpLeft size={18}/></Link></div>
    <div className="admin-preview-note"><StatusBadge tone="blue" label="معاينة تطويرية"/><span>لم يتم ربط بيانات الأعمال بعد.</span></div>
    <div className="arc-business-grid">
      <SurfaceCard className="workspace-panel arc-stack"><CardHeader title="مسار العمل التجاري" description="انتقل إلى القسم المناسب للمتابعة."/>
        <div className="arc-business-links">{commercial.map(section=>{const Icon=section.icon;return <Link key={section.slug} href={adminHref(section)}><span className="admin-shortcut-icon"><Icon size={19}/></span><span><strong>{section.label}</strong><small>{section.description}</small></span><ChevronLeft size={16}/></Link>})}</div>
      </SurfaceCard>
      <div className="arc-stack"><SurfaceCard className="workspace-panel"><CardHeader title="متابعة الطلبات" actions={<Link href="/admin/requests" className="admin-text-link">فتح القسم</Link>}/><EmptyState icon={<ClipboardList size={28}/>} title="الطلبات غير مرتبطة بعد" description="ستظهر الطلبات الفعلية عند تشغيل الوحدة."/></SurfaceCard>
      <SurfaceCard className="workspace-panel arc-stack"><CardHeader title="الحضور الرقمي" description="إدارة واجهة الشركة التجارية."/><Link href="/admin/website" className="arc-business-website"><Globe size={20}/> الموقع الإلكتروني <ChevronLeft size={16}/></Link></SurfaceCard></div>
    </div>
  </PageLayout>
}
