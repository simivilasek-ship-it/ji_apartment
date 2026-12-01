import type { ReactNode } from "react";
import { DocumentShell, siteViewport } from "@/components/DocumentShell";

export const viewport = siteViewport;

export default function GermanLayout({ children }: { children: ReactNode }) {
  return <DocumentShell locale="de">{children}</DocumentShell>;
}
