import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/status-badge";

export function DiagnosticsView({ api, database }: { api: boolean; database: boolean }) {
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="kicker">M01 / التأسيس البرمجي</div>
          <h1>جاهزية بيئة العمل</h1>
          <p>فحص الاتصال بين مكونات المنصة قبل البدء في تشغيل أنظمة الأعمال.</p>
        </div>
        <form action="/" method="get">
          <Button type="submit" variant="secondary">إعادة الفحص</Button>
        </form>
      </div>
      <div className="diagnostic-layout">
        <section className="diagnostic-panel" aria-labelledby="connection-title">
          <div className="panel-header">
            <h2 id="connection-title">حالة الخدمات</h2>
            <p>نتائج الفحص عند تحميل الصفحة</p>
          </div>
          <dl className="service-list">
            <div className="service-row">
              <dt>الواجهة الأمامية<span className="service-detail">Next.js</span></dt>
              <dd><StatusBadge tone="success">تعمل</StatusBadge></dd>
            </div>
            <div className="service-row" data-connected={api}>
              <dt>خادم Laravel<span className="service-detail">استجابة الواجهة البرمجية</span></dt>
              <dd><StatusBadge tone={api ? "success" : "danger"}>{api ? "يستجيب" : "غير متاح"}</StatusBadge></dd>
            </div>
            <div className="service-row">
              <dt>قاعدة البيانات<span className="service-detail">PostgreSQL · فحص الاتصال</span></dt>
              <dd><StatusBadge tone={database ? "success" : "warning"}>{database ? "متصلة" : "لم يتحقق الاتصال"}</StatusBadge></dd>
            </div>
          </dl>
          <div className="panel-footer">لا يتضمن هذا الفحص اختبار المصادقة أو صلاحيات المستخدمين أو بيانات الأعمال.</div>
        </section>
        <aside className="diagnostic-panel aside-content" aria-label="عن بيئة العمل">
          <h2>مرحلة التأسيس</h2>
          <p>هذه واجهة داخلية للتحقق من بيئة التطوير، وليست الموقع الرسمي أو لوحة الإدارة النهائية.</p>
          <hr className="aside-rule" />
          <h2>مسارات الفحص</h2>
          <code className="endpoint">GET /api/v1/health</code>
          <code className="endpoint">GET /api/v1/ready</code>
          <p>تُقرأ النتائج مباشرة من الخادم دون بيانات افتراضية.</p>
        </aside>
      </div>
    </>
  );
}
