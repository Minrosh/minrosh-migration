import { notFound } from "next/navigation";
import { EvergreenGuidePage } from "../../components/evergreen-guide-page";
import { getEvergreenGuide } from "../../lib/evergreen-guides";
import { buildMetadata } from "../../lib/seo";

const SLUG = "english-language-requirements-australian-visas";
const guide = getEvergreenGuide(SLUG);

export const metadata = guide
  ? buildMetadata({
      title: guide.metaTitle,
      description: guide.metaDescription,
      path: guide.path,
      keywords: guide.keywords || [],
    })
  : {};

export default function Page() {
  const data = getEvergreenGuide(SLUG);
  if (!data) notFound();
  return <EvergreenGuidePage guide={data} />;
}
