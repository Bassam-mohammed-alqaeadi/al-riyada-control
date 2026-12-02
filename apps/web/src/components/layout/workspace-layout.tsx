"use client"

import { useEffect, useRef, useState, useTransition, useSyncExternalStore, type ReactNode } from "react"
import { usePathname, useRouter } from "next/navigation"
import { WorkspaceHeader } from "./workspace-header"
import { WorkspaceSidebar } from "./workspace-sidebar"
import { PageRefreshProvider, usePageRefreshController } from "./page-refresh"

const themeKey = "riyada-theme"
const themeEvent = "riyada-theme-change"
function subscribe(notify: () => void) {
  window.addEventListener("storage", notify); window.addEventListener(themeEvent, notify)
  return () => { window.removeEventListener("storage", notify); window.removeEventListener(themeEvent, notify) }
}
function readTheme() { try { return window.localStorage.getItem(themeKey) === "dark" } catch { return false } }
function serverTheme() { return false }
export function WorkspaceLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname(); const router = useRouter()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const dark = useSyncExternalStore(subscribe, readTheme, serverTheme)
  const [refreshing, startRefresh] = useTransition()
  const pageRefresh = usePageRefreshController()
  const contentScroll = useRef<HTMLDivElement>(null)
  useEffect(() => { if (contentScroll.current) contentScroll.current.scrollTop = 0 }, [pathname])
  useEffect(() => {
    if (!mobileOpen) return
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setMobileOpen(false) }
    window.addEventListener("keydown", close); return () => window.removeEventListener("keydown", close)
  }, [mobileOpen])
  function toggleMenu() {
    if (window.matchMedia("(max-width: 700px)").matches) setMobileOpen(open => !open)
    else setCollapsed(current => !current)
  }
  function toggleTheme() {
    try { window.localStorage.setItem(themeKey, dark ? "light" : "dark"); window.dispatchEvent(new Event(themeEvent)) } catch { /* local storage unavailable */ }
  }
  return <div className={`app-shell ${dark ? "dark-theme dark" : ""}`} dir="rtl">
    <PageRefreshProvider register={pageRefresh.register}>
      <WorkspaceSidebar collapsed={collapsed} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)}/>
      <div className={`app-main riyada-workspace-main ${collapsed ? "main-expanded" : ""}`}>
        <WorkspaceHeader onRefresh={() => pageRefresh.available ? pageRefresh.refresh() : startRefresh(() => router.refresh())} refreshAvailable refreshing={refreshing || pageRefresh.refreshing} onMenu={toggleMenu} menuOpen={mobileOpen} collapsed={collapsed} dark={dark} onTheme={toggleTheme}/>
        <div ref={contentScroll} className="riyada-content-scroll" role="region" aria-label="محتوى الصفحة" tabIndex={0}>
          <main className="workspace" id="main-content">{children}</main>
        </div>
      </div>
    </PageRefreshProvider>
  </div>
}
