# Web application
Next.js App Router, React, TypeScript. npm lockfile is authoritative; use npm ci.

- src/app: routes, layouts, route-level loading/error/not-found.
- src/features: domain-specific UI and API calls; diagnostics is the current implemented feature.
- src/components/ui: accessible primitives; shared: reusable composed patterns; layout: application shell; brand: brand rendering. Add dynamic only when its actual renderer is implemented.
- src/lib/api: server-only transport; no secrets in client components.
- src/styles/tokens.css: canonical implemented semantic tokens; components.css: shared component styles. DOC-010 defines visual direction and runtime configuration plans.

Run npm run dev, npm run lint, npm run typecheck, npm run build. Review AGENTS.md in this folder and the root. Current screen is a development diagnostic, not a public website or administrative system. No external fonts, invented business metrics or design dependencies. Brand preview uses a small supplied-image derivative, not a vector logo. Keep the original separately when it is uploaded.
