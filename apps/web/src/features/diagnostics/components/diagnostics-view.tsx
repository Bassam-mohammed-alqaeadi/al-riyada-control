import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/shared/status-badge"
import { PageHeading } from "@/components/shared/page-heading"
import { SurfaceCard, CardHeader } from "@/components/shared/surface-card"
import { DataTable } from "@/components/shared/data-table"

export function DiagnosticsView({ api, database }: { api: boolean; database: boolean }) {
  return <div className="space-y-4" data-connected={api}>
    <PageHeading title="جاهزية بيئة العمل" description="فحص الاتصال بين مكونات المنصة قبل تشغيل أنظمة الأعمال." context="التأسيس البرمجي · M01" actions={<form action="/" method="get"><Button type="submit" variant="secondary">إعادة الفحص</Button></form>}/>
    <SurfaceCard className="p-4 sm:p-5">
      <CardHeader title="حالة الخدمات" description="نتائج الفحص الفعلية عند تحميل الصفحة"/>
      <DataTable label="حالة الخدمات"><thead><tr><th scope="col">الخدمة</th><th scope="col">التفاصيل</th><th scope="col">الحالة</th></tr></thead><tbody>
        <tr><td>الواجهة الأمامية</td><td>Next.js</td><td><StatusBadge tone="green" label="تعمل"/></td></tr>
        <tr><td>خادم Laravel</td><td>استجابة الواجهة البرمجية</td><td><StatusBadge tone={api ? "green" : "red"} label={api ? "يستجيب" : "غير متاح"}/></td></tr>
        <tr><td>قاعدة البيانات</td><td>PostgreSQL · فحص الاتصال</td><td><StatusBadge tone={database ? "green" : "amber"} label={database ? "متصلة" : "لم يتحقق الاتصال"}/></td></tr>
      </tbody></DataTable>
      <p className="mt-4 text-[var(--muted-ink)]">لا يتضمن هذا الفحص اختبار المصادقة أو الصلاحيات أو بيانات الأعمال.</p>
    </SurfaceCard>
  </div>
}
