"use client"
import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown, ChevronLeft, Menu, Moon, RefreshCw, Search, Sun, SlidersHorizontal, ArrowUpLeft } from "lucide-react"
import { workspaceHome, workspaceNavigation } from "./workspace-navigation"
import { WorkspaceSearch } from "./workspace-search"
type Props = {
  onRefresh: () => void; refreshAvailable: boolean; refreshing: boolean;
  onMenu: () => void; menuOpen: boolean; collapsed: boolean; dark: boolean; onTheme: () => void; compact: boolean; onDensity: () => void;
}
export function WorkspaceHeader({ onRefresh, refreshAvailable, refreshing, onMenu, menuOpen, collapsed, dark, onTheme, compact, onDensity }: Props) {
  const pathname = usePathname()
  const [mobileSearch,setMobileSearch] = useState(false)
  const [isMobile,setIsMobile] = useState(false)
  const [panel,setPanel] = useState<"links"|"preferences"|null>(null)
  const headerRef = useRef<HTMLElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement|null>(null)
  const active = workspaceNavigation.find(item => item.href === pathname)
  const current = active?.label ?? "مساحة العمل"
  const quickLinks = workspaceNavigation.filter(item => ["/admin/requests","/admin/products","/admin/services","/admin/customers"].includes(item.href))
  const openSearch = useCallback(() => {setPanel(null);setMobileSearch(true)},[])
  const closeSearch = useCallback(() => setMobileSearch(false),[])
  useEffect(() => {
    const mq=window.matchMedia("(max-width: 700px)")
    const resize=()=>{setIsMobile(mq.matches);if(!mq.matches)setMobileSearch(false)}
    resize();mq.addEventListener("change",resize)
    return ()=>mq.removeEventListener("change",resize)
  },[])
  useEffect(()=>{
    const outside=(e:PointerEvent)=>{if(!headerRef.current?.contains(e.target as Node))closeSearch();if(!panelRef.current?.contains(e.target as Node))setPanel(null)}
    const escape=(e:KeyboardEvent)=>{if(e.key==="Escape"){closeSearch();if(panel){setPanel(null);triggerRef.current?.focus()}}}
    document.addEventListener("pointerdown",outside);window.addEventListener("keydown",escape)
    return ()=>{document.removeEventListener("pointerdown",outside);window.removeEventListener("keydown",escape)}
  },[closeSearch,panel])
  function togglePanel(next:"links"|"preferences",button:HTMLButtonElement) {triggerRef.current=button;setMobileSearch(false);setPanel(old=>old===next?null:next)}
  return <header ref={headerRef} className={`riyada-topbar arc-commercial-header ${mobileSearch?"riyada-topbar-search-open":""}`}>
    <div className="riyada-topbar-start">
      <button type="button" className="riyada-header-icon riyada-header-menu" onClick={onMenu} aria-controls="workspace-navigation" aria-expanded={isMobile?menuOpen:!collapsed} aria-label={isMobile?"فتح أو إغلاق القائمة":collapsed?"توسيع القائمة":"طي القائمة"}><Menu size={20}/></button>
      <Link href={workspaceHome} className="riyada-mobile-brand" aria-label="الريادة كنترول"><Image src="/brand/company-logo.webp" width={36} height={36} alt="" unoptimized/></Link>
      <div className="arc-header-context"><small>{pathname.startsWith("/admin")?"إدارة الشركة":"مساحة التطوير"}</small><strong>{current}</strong></div>
      <button type="button" className="riyada-header-icon riyada-mobile-search" onClick={openSearch} aria-label="فتح البحث"><Search size={18}/></button>
    </div>
    <div className="arc-header-search"><WorkspaceSearch mobileOpen={mobileSearch} onMobileOpen={openSearch} onMobileClose={closeSearch}/></div>
    <div ref={panelRef} className="riyada-topbar-end arc-header-actions">
      {quickLinks.length>0&&<div className="riyada-header-anchor"><button type="button" className="arc-quick-trigger" aria-expanded={panel==="links"} aria-controls="arc-quick-links" onClick={e=>togglePanel("links",e.currentTarget)}><ArrowUpLeft size={16}/><span>وصول سريع</span><ChevronDown size={14}/></button>
      {panel==="links"&&<div id="arc-quick-links" className="riyada-header-pop arc-header-panel"><strong>مسارات العمل</strong>{quickLinks.map(({href,label,icon:Icon})=><Link href={href} key={href} onClick={()=>setPanel(null)}><Icon size={17}/><span>{label}</span><ChevronLeft size={14}/></Link>)}</div>}</div>}
      <div className="riyada-header-anchor"><button type="button" className="riyada-header-icon arc-preferences-trigger" aria-label="تفضيلات العرض" aria-expanded={panel==="preferences"} aria-controls="arc-preferences" onClick={e=>togglePanel("preferences",e.currentTarget)}><SlidersHorizontal size={19}/></button>
      {panel==="preferences"&&<div id="arc-preferences" className="riyada-header-pop arc-header-panel"><strong>تفضيلات العرض</strong><button type="button" onClick={onTheme}>{dark?<Sun size={17}/>:<Moon size={17}/>}<span>{dark?"الوضع الفاتح":"الوضع الداكن"}</span></button><button type="button" onClick={onDensity}><SlidersHorizontal size={17}/><span>{compact?"كثافة مريحة":"كثافة مضغوطة"}</span></button><button type="button" disabled={!refreshAvailable||refreshing} onClick={()=>{onRefresh();setPanel(null)}}><RefreshCw size={17}/><span>تحديث الصفحة</span></button></div>}</div>
    </div>
  </header>
}
