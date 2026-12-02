import { DevelopmentShell } from "@/components/layout/development-shell";

export default function Loading() {
  return (
    <DevelopmentShell>
      <section className="diagnostic-panel loading-block" aria-busy="true">
        <h1>جارٍ فحص بيئة العمل</h1>
        <p role="status">يتم التحقق من استجابة الخدمات.</p>
        <div className="skeleton" aria-hidden="true" />
      </section>
    </DevelopmentShell>
  );
}
