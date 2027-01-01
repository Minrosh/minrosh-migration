import siteData from "../../data/site.json";
import { ContentPage } from "../../components/content-page";
import { SiteShell } from "../../components/site-shell";
import { StructuredData } from "../../components/structured-data";
import { buildMetadata, breadcrumbJsonLd, webPageSpeakableJsonLd } from "../../lib/seo";
import { mergedFaqItems } from "../../lib/intelligence/faq";

export const metadata = buildMetadata({
  title: "About MinRosh and Common Questions | MinRosh Migration",
  description:
    "Common questions about MinRosh information pages, official sources, and when to seek a registered migration agent. For visa topic Q&A, see Migration questions answered.",
  path: "/faq",
  keywords: [
    "migration FAQ Australia",
    "visa questions Brisbane",
    "MinRosh migration FAQ",
  ],
});

const faqOfficialResources = [
  {
    label: "Department of Home Affairs — visa listing",
    href: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing",
  },
  {
    label: "Department of Home Affairs — Visa Finder",
    href: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-finder",
  },
];

const faqExtraSections = [
  {
    title: "Migration questions answered",
    body:
      "For plain-English answers to common visa, citizenship, English, skills assessment, bridging, parent and graduate questions — each linked to the official government source — open Migration questions answered at /migration-questions.",
  },
  {
    title: "Where to verify Australian visa rules",
    body:
      "FAQ answers here are general. For the visa you are considering, open the official subclass page from the Department of Home Affairs visa listing and read current criteria, charges, and forms. The Visa Finder can help when you are unsure which stream to open first.",
  },
];

const conversationalFaqItems = [
  {
    question: "How can I get an Australian partner visa if we are not married yet?",
    answer:
      "Home Affairs materials describe de facto partner categories where evidence of a genuine and continuing relationship is typically discussed, often across financial, social, and household themes. MinRosh does not assess whether someone qualifies. Read the official partner visa subclass pages and seek a registered migration agent or Australian legal practitioner for personalised advice.",
  },
  {
    question: "How long does a skilled visa usually take after I lodge?",
    answer:
      "Processing timelines vary by visa subclass, case complexity, and policy settings. Official Home Affairs processing-time tools and subclass pages are the authoritative baseline. MinRosh does not estimate timing from individual profiles or provide immigration assistance.",
  },
  {
    question: "Can I move from student visa to permanent residency in Australia?",
    answer:
      "Public materials describe several later categories that some former students explore, including skilled, employer-sponsored, or partner options. Each has separate published criteria. MinRosh does not recommend a best route or assess eligibility. Use the Home Affairs visa listing and seek authorised professional advice for personalised conclusions.",
  },
];

export default function FAQPage() {
  const faqItems = [...mergedFaqItems(), ...conversationalFaqItems];
  return (
    <SiteShell siteData={siteData} currentPath="/faq">
      <StructuredData
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
          webPageSpeakableJsonLd({
            path: "/faq",
            title: "Migration FAQ | MinRosh Migration",
            description:
              "Voice-friendly migration FAQ covering partner, skilled, and student pathway questions for Australia.",
          }),
        ]}
      />
      <ContentPage
        eyebrow="About MinRosh FAQ"
        title="About MinRosh and common questions"
        intro="These answers cover some of the most common general questions about MinRosh information pages and next steps. They are general in nature and are not personalised advice or an eligibility assessment. For topic Q&A with official source links, use Migration questions answered. For subclass-specific rules, always use the Department of Home Affairs visa listing."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/faq", label: "FAQ" },
        ]}
        officialResources={faqOfficialResources}
        currentPath="/faq"
        sections={faqExtraSections}
        faq={faqItems}
        related={[
          { href: "/migration-questions", title: "Migration questions answered" },
          { href: "/australian-visas-official-sources", title: "Australian visas official sources hub" },
          { href: "/information-finder", title: "Official Information Finder" },
          { href: "/education-course-enquiry", title: "Education Course Enquiry" },
          { href: "/contact", title: "Contact MinRosh" },
        ]}
      />
    </SiteShell>
  );
}
