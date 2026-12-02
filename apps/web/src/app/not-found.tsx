import Link from "next/link";
import { DevelopmentShell } from "@/components/layout/development-shell";
import { EmptyState } from "@/components/shared/empty-state";

export default function NotFound() {
  return <DevelopmentShell><EmptyState title="الصفحة غير موجودة" description="لم يتم العثور على المسار المطلوب." action={<Link className="button button--primary" href="/">العودة إلى الرئيسية</Link>} /></DevelopmentShell>;
}
