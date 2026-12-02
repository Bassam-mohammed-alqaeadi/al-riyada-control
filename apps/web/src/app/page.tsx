import { DevelopmentShell } from "@/components/layout/development-shell";
import { DiagnosticsView } from "@/features/diagnostics/components/diagnostics-view";
import { getDiagnostics } from "@/features/diagnostics/api";

export const dynamic = "force-dynamic";

export default async function Home() {
  const diagnostics = await getDiagnostics();
  return <DevelopmentShell><DiagnosticsView {...diagnostics} /></DevelopmentShell>;
}
