"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Menu, Moon, RefreshCw, Search, Sun } from "lucide-react"
import { formatDate } from "@/lib/format"
import { WorkspaceSearch } from "./workspace-search"

type Props = {
  onRefresh: () => void; refreshAvailable: boolean; refreshing: boolean;
  onMenu: () => void; menuOpen: boolean; collapsed: boolean; dark: boolean; onTheme: () => void;
}
export function WorkspaceHeader({ onRefresh, refreshAvailable, refreshing, onMenu, menuOpen, collapsed, dark, onTheme }: Props) {
  const [mobileSearch, setMobileSearch] = useState(false)
  const [date, setDate] = useState("")
  const [isMobile, setIsMobile] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const openSearch = useCallback(() => setMobileSearch(true), [])
  const closeSearch = useCallback(() => setMobileSearch(false), [])
  useEffect(() => {
    const format = () => setDate(formatDate(new Date(), { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Aden" }))
    format(); const timer = window.setInterval(format, 60000)
    const mq = window.matchMedia("(max-width: 700px)")
    const resize = () => { setIsMobile(mq.matches); if (!mq.matches) setMobileSearch(false) }
    resize(); mq.addEventListener("change", resize)
    return () => { window.clearInterval(timer); mq.removeEventListener("change", resize) }
  }, [])
  useEffect(() => {
    function outside(event: PointerEvent) { if (!headerRef.current?.contains(event.target as Node)) closeSearch() }
    function escape(event: KeyboardEvent) { if (event.key === "Escape") closeSearch() }
    document.addEventListener("pointerdown", outside); window.addEventListener("keydown", escape)
    return () => { document.removeEventListener("pointerdown", outside); window.removeEventListener("keydown", escape) }
  }, [closeSearch])
  return <header ref={headerRef} className={`riyada-topbar ${mobileSearch ? "riyada-topbar-search-open" : ""}`}>
    <div className="riyada-topbar-start">
      <button type="button" className="riyada-header-icon riyada-header-menu" onClick={onMenu} aria-controls="workspace-navigation" aria-expanded={isMobile ? menuOpen : !collapsed} aria-label={isMobile ? (menuOpen ? "إغلاق القائمة" : "فتح القائمة") : (collapsed ? "توسيع القائمة" : "طي القائمة")}><Menu size={22}/></button>
      <button type="button" className="riyada-header-icon riyada-mobile-search" onClick={openSearch} aria-label="فتح البحث"><Search size={21}/></button>
      <WorkspaceSearch mobileOpen={mobileSearch} onMobileOpen={openSearch} onMobileClose={closeSearch}/>
    </div>
    <div className="riyada-topbar-end">
      <span className="riyada-header-date">{date}</span>
      <button type="button" className="riyada-header-icon riyada-page-refresh" onClick={onRefresh} disabled={!refreshAvailable || refreshing} aria-label="تحديث بيانات الصفحة" aria-busy={refreshing}><RefreshCw size={20} className={refreshing ? "riyada-refresh-spinning" : undefined}/></button>
      <button type="button" className="riyada-header-icon" onClick={onTheme} aria-label={dark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن"}>{dark ? <Sun size={21}/> : <Moon size={20}/>}</button>
    </div>
  </header>
}
