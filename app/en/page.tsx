import { HomeView } from "@/components/HomeView";
import { getDict } from "@/lib/content";
import { buildPageMetadata } from "@/lib/site";

const t = getDict("en");
export const metadata = buildPageMetadata("en", "home", t.meta.title, t.meta.description);

export default function Page() {
  return <HomeView locale="en" />;
}
