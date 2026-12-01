import { PrivacyView } from "@/components/PrivacyView";
import { getDict } from "@/lib/content";
import { buildPageMetadata } from "@/lib/site";

const t = getDict("en");
export const metadata = buildPageMetadata(
  "en",
  "privacy",
  t.meta.privacyTitle,
  t.meta.privacyDescription,
);

export default function Page() {
  return <PrivacyView locale="en" />;
}
