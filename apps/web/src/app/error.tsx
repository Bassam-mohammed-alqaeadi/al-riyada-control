"use client";

import { DevelopmentShell } from "@/components/layout/development-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <DevelopmentShell><EmptyState title="تعذر عرض الصفحة" description="حدث خطأ أثناء تحميل واجهة التحقق. يمكنك إعادة المحاولة." action={<Button onClick={reset}>إعادة المحاولة</Button>} /></DevelopmentShell>;
}
