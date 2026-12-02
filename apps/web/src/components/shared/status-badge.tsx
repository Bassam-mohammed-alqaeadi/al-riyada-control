import type { ReactNode } from "react";

type StatusBadgeProps = {
  tone: "success" | "warning" | "danger" | "neutral";
  children: ReactNode;
};

export function StatusBadge({ tone, children }: StatusBadgeProps) {
  return <span className={"status status--" + tone}>{children}</span>;
}
