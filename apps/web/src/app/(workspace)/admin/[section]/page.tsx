import { notFound } from "next/navigation"
import Link from "next/link"
import { adminSections } from "@/features/admin/sections"
import { AdminSectionView } from "@/features/admin/components/admin-section-view"

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  const definition = adminSections.find(item => item.slug === section)
  if (!definition) notFound()
  return <>{section==="settings"&&process.env.NODE_ENV==="development"&&process.env.IDENTITY_PILOT==="true"&&<Link href="/identity" className="ui-button">فتح إدارة الهوية الفعلية (اختبار محلي)</Link>}<AdminSectionView section={definition} /></>
}
