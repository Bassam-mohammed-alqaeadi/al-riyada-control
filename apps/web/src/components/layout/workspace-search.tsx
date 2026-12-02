"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Search, X } from "lucide-react"
import { workspaceNavigation } from "./workspace-navigation"

type Props = { mobileOpen: boolean; onMobileClose: () => void; onMobileOpen: () => void }
const normalize = (text: string) => text.trim().replace(/[أإآ]/g, "ا").replace(/[\u064B-\u065F]/g, "").toLocaleLowerCase("ar")

export function WorkspaceSearch({ mobileOpen, onMobileClose, onMobileOpen }: Props) {
  const router = useRouter()
  const wrap = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const pages = workspaceNavigation
  const results = pages.filter(page => normalize(page.label).includes(normalize(query)))
  const shown = open
  function select(href: string) {
    setQuery(""); setOpen(false); onMobileClose(); router.push(href)
  }
  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!wrap.current?.contains(event.target as Node)) setOpen(false)
    }
    function onScroll(event: Event) {
      // Scrolling inside the results is allowed; scrolling any other area dismisses them.
      if (event.target instanceof Element && event.target.closest(".riyada-search-results")) return
      setOpen(false)
    }
    document.addEventListener("pointerdown", outside)
    window.addEventListener("scroll", onScroll, { capture: true, passive: true })
    return () => {
      document.removeEventListener("pointerdown", outside)
      window.removeEventListener("scroll", onScroll, true)
    }
  }, [])
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        if (window.matchMedia("(max-width: 700px)").matches) onMobileOpen()
        else { input.current?.focus(); setOpen(true) }
      }
    }
    window.addEventListener("keydown", shortcut)
    return () => window.removeEventListener("keydown", shortcut)
  }, [onMobileOpen])
  useEffect(() => {
    if (mobileOpen) { input.current?.focus(); setOpen(true) }
    else if (window.matchMedia("(max-width: 700px)").matches) setOpen(false)
  }, [mobileOpen])

  return <div className="riyada-header-search" ref={wrap}>
    <div className="riyada-search-field">
      <Search size={20} aria-hidden="true" />
      <input className="riyada-search-input" type="search" ref={input} value={query} placeholder="ابحث في صفحات النظام..." aria-label="البحث في صفحات النظام" autoComplete="off"
        role="combobox" aria-autocomplete="list" aria-expanded={shown} aria-controls={shown ? "workspace-search-results" : undefined}
        aria-activedescendant={shown && results[active] ? "workspace-search-result-" + active : undefined}
        onFocus={() => { setOpen(true); setActive(0) }}
        onClick={() => setOpen(true)}
        onChange={event => { setQuery(event.target.value); setActive(0); setOpen(true) }}
        onKeyDown={event => {
          if (event.nativeEvent.isComposing) return
          if (event.key === "Escape") { setOpen(false); onMobileClose(); input.current?.blur() }
          else if (event.key === "ArrowDown" || event.key === "ArrowUp") { event.preventDefault(); setOpen(true); setActive(i => Math.max(0, Math.min(results.length - 1, i + (event.key === "ArrowDown" ? 1 : -1)))) }
          else if (event.key === "Enter" && shown && results[active]) { event.preventDefault(); select(results[active].href) }
        }} />
      {query ? <button className="riyada-search-clear" type="button" aria-label="مسح البحث" onClick={() => { setQuery(""); setActive(0); input.current?.focus() }}><X size={16} /></button> : <kbd dir="ltr">Ctrl K</kbd>}
      {mobileOpen && <button type="button" className="riyada-search-clear riyada-search-mobile-close" aria-label="إغلاق البحث" onClick={() => { setOpen(false); onMobileClose() }}><X size={19} /></button>}
    </div>
    {shown && <div className="riyada-search-results" id="workspace-search-results" role="listbox" aria-label="الصفحات المتاحة">
      <div className="riyada-search-caption">الصفحات المتاحة</div>
      {results.length ? results.map((page, i) => <button type="button" key={page.href} id={"workspace-search-result-" + i} role="option" aria-selected={active === i} className={active === i ? "is-highlighted" : ""} onMouseEnter={() => setActive(i)} onMouseDown={event => event.preventDefault()} onClick={() => select(page.href)}><Search size={15} /><span>{page.label}</span><ArrowLeft size={15} /></button>) : <p role="status">لا توجد نتائج مطابقة</p>}
    </div>}
  </div>
}
