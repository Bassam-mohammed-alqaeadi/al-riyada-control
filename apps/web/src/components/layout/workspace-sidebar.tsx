"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"
import { X } from "lucide-react"
import Image from "next/image"
import { APP_NAME } from "@/lib/app-identity"
import { workspaceNavigation } from "./workspace-navigation"

export function WorkspaceSidebar({ collapsed, mobileOpen, onClose }: {
  collapsed: boolean
  mobileOpen: boolean
  onClose: () => void
}) {
  const pathname = usePathname()
  const nav = useRef<HTMLElement>(null)
  const items = workspaceNavigation

  useEffect(() => {
    const container = nav.current
    const active = container?.querySelector<HTMLElement>('[aria-current="page"]')
    if (!container || !active) return
    const bounds = container.getBoundingClientRect()
    const item = active.getBoundingClientRect()
    if (item.bottom > bounds.bottom) container.scrollTop += item.bottom - bounds.bottom + 8
    else if (item.top < bounds.top) container.scrollTop -= bounds.top - item.top + 8
  }, [pathname, mobileOpen, collapsed])

  return <>
    {mobileOpen && <button type="button" className="riyada-sidebar-scrim" aria-label="إغلاق القائمة" onClick={onClose} />}
    <aside id="workspace-navigation" className={`riyada-sidebar ${collapsed ? "riyada-sidebar--compact" : ""} ${mobileOpen ? "riyada-sidebar--open" : ""}`} aria-label="القائمة الجانبية">
      <div className="riyada-sidebar-brand">
        <Link className="riyada-brand-link" href="/" aria-label={APP_NAME} onClick={mobileOpen ? onClose : undefined}>
          <span className="riyada-brand-name">{APP_NAME}</span>
          <Image className="riyada-brand-logo" src="/brand/company-logo.webp" alt="" width={44} height={44} unoptimized />
        </Link>
        <button type="button" className="riyada-sidebar-close" aria-label="إغلاق القائمة" onClick={onClose}><X size={20} /></button>
      </div>

      <nav ref={nav} className="riyada-sidebar-nav" aria-label="القائمة الرئيسية" tabIndex={0}>
        {items.map(({ label, icon: Icon, href }) => {
          const active = !!href && (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"))
          const content = <><Icon size={21} strokeWidth={1.85} aria-hidden={true} /><span className="riyada-nav-label">{label}</span></>
          return href ? <Link key={label} href={href} className={`riyada-nav-item${active ? " riyada-nav-active" : ""}`} aria-label={label} aria-current={active ? "page" : undefined} title={label} onClick={mobileOpen ? onClose : undefined}>{content}</Link>
            : <button key={label} type="button" disabled className="riyada-nav-item" aria-label={label + " — غير متاح حاليًا"} title="قيد التطوير">{content}</button>
        })}
      </nav>

      
    </aside>
  </>
}
