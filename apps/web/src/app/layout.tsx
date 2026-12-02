import type { Metadata } from "next"
import type { ReactNode } from "react"
import { WorkspaceLayout } from "@/components/layout/workspace-layout"
import "./globals.css"
import "@/components/layout/workspace-sidebar.css"
import "@/components/layout/workspace-header.css"

export const metadata: Metadata = {
  title: "الريادة كنترول | بيئة التطوير",
  description: "واجهة التحقق الهندسي الأولية",
  robots: { index: false, follow: false },
  icons: { icon: "/brand/company-logo.webp" },
}
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="ar" dir="rtl"><body className="antialiased"><WorkspaceLayout>{children}</WorkspaceLayout></body></html>
}
