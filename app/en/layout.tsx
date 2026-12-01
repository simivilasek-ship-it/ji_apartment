import type { ReactNode } from "react";
import { DocumentShell, siteViewport } from "@/components/DocumentShell";

export const viewport = siteViewport;

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <DocumentShell locale="en">{children}</DocumentShell>;
}
