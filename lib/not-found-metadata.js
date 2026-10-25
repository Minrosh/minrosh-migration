import { buildMetadata } from "./seo";

const notFoundMetadata = buildMetadata({
  title: "Page not found",
  description:
    "This address is not a MinRosh information page. You can return to the homepage or browse the general information pages.",
  robots: { index: false, follow: false },
});

/**
 * Root layout metadata points at the homepage. A missing address must not
 * inherit that title, canonical, or social URL.
 */
export const metadata = {
  ...notFoundMetadata,
  alternates: {
    canonical: null,
  },
  openGraph: {
    ...notFoundMetadata.openGraph,
    url: null,
  },
};
