import type { ReactNode } from "react";
import { BrandLogo } from "@/components/brand/brand-logo";

export function DevelopmentShell({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="site-header">
        <div className="shell header-inner">
          <BrandLogo />
          <span className="environment"><span className="environment-mark" aria-hidden="true" />بيئة التطوير</span>
        </div>
      </header>
      <main className="shell main-content" id="main-content">{children}</main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <span>الريادة كنترول للخدمات البيئية</span>
          <span>مرحلة التأسيس البرمجي · M01</span>
        </div>
      </footer>
    </>
  );
}
