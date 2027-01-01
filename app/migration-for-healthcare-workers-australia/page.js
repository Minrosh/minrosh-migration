import siteData from "../../data/site.json";
import { SiteShell } from "../../components/site-shell";
import { ContentPage } from "../../components/content-page";
import { StructuredData } from "../../components/structured-data";
import { buildMetadata, breadcrumbJsonLd, webPageSpeakableJsonLd } from "../../lib/seo";

const path = "/migration-for-healthcare-workers-australia";

export const metadata = buildMetadata({
  title: "Healthcare Workers Migrating to Australia: Guide | MinRosh",
  description:
    "For overseas nurses, doctors and health practitioners: Ahpra registration, registration standards, medical pathways and skills assessment links.",
  path,
  keywords: [
    "healthcare workers migration Australia",
    "ahpra registration international",
    "img pathways australia",
    "nurse migration australia",
    "allied health visa options",
  ],
});

const sections = [
  {
    title: "Categories healthcare readers often research",
    body:
      "Public materials describe skilled, employer-sponsored, and regional visa categories that may list healthcare occupations, depending on current occupation lists and assessing-authority rules. MinRosh does not recommend a category or assess fit.",
  },
  {
    title: "Registration comes before working in the profession",
    body:
      "Ahpra says international health practitioners can't work in their profession before they are registered.\n\nTo practise in Australia, all health practitioners must meet their National Board's registration standards. The standards listed cover English language, criminal history, recency of practice, professional indemnity insurance and continuing professional development.\n\nTo work in Australia, practitioners also need to meet other requirements, such as obtaining a visa from the Department of Home Affairs, meeting immigration requirements and securing employment. Ahpra says these are separate processes that Ahpra cannot help with, and success in one process does not automatically guarantee success in the other.\n\nOfficial source: https://www.ahpra.gov.au/Registration/International-practitioners",
  },
  {
    title: "Qualification assessment differs by profession",
    body:
      "Qualification assessment pathways can differ by profession. Qualifications are assessed by Ahpra or the relevant accreditation authority for the profession.\n\nFor some professions, qualifications are assessed before applying for registration, and for others after applying, as part of the registration application.\n\nNursing and midwifery: qualifications are assessed by Ahpra before applying for registration.\n\nMedicine has four assessment pathways, and all require qualification assessment before applying for registration.\n\nAhpra lists assessment timeframes: the initial review happens in 14–21 days, the full assessment can take up to 6 weeks (most are done in 4–5 weeks), and Ahpra asks applicants to submit at least 8 weeks before the proposed commencement date. These are Ahpra's published timeframes, checked 1 January 2027, not visa processing times.\n\nOfficial source: https://www.ahpra.gov.au/Registration/International-practitioners",
  },
  {
    title: "Pathways for international medical graduates",
    body:
      "The Medical Board of Australia describes different pathways to registration for internationally qualified medical practitioners. The pathway reflects qualifications, the type of registration sought, and whether the person intends to work in Australia temporarily or long term.\n\n• Competent Authority pathway: for IMGs, both non-specialists and international medical specialists including general practitioners, who have been assessed by a competent authority and practised in a competent authority country. It leads to general registration.\n• Standard pathway: for IMGs not eligible for the Competent Authority or Specialist pathway. It leads to general registration.\n• Specialist pathway: for IMGs with an international specialist medical qualification. It leads to specialist registration.\n• Expedited Specialist pathway: for specialist IMGs whose international specialist medical qualification is on the Board's accepted qualifications list. It leads to specialist registration.\n• Short term training in a medical specialty pathway: for specialist IMGs and specialist IMGs in training who would like a short period (usually up to 24 months) of specialist or advanced training in Australia. It does not lead to registration as a specialist or to ongoing registration in Australia.\n\nThe Medical Board says: \"You need to wait for your Ahpra registration before you apply for your visa.\" If a visa is applied for without the Ahpra registration number, the visa application process may be delayed.\n\nIf the doctor is being sponsored, a Transaction Reference Number (TRN) is also needed in the visa application. The employer receives a TRN when it submits the sponsorship nomination.\n\nOfficial source: https://www.medicalboard.gov.au/Registration/International-Medical-Graduates",
  },
  {
    title: "Skills assessment and visas for health occupations",
    body:
      "For the 491, a suitable skills assessment is generally required, and for medical practitioners AHPRA registration can be accepted as the skills assessment.\n\nHome Affairs' labour market testing page lists alternative arrangements for nominees in ANZSCO Minor Group 253 Medical Practitioners (except General Practitioner and Medical Practitioners nec) and ANZSCO Unit Group 4111 Ambulance Officers and Paramedics.\n\nThe combined list of eligible skilled occupations shows the assessing authority for each occupation.\n\nOfficial sources: https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-work-regional-provisional-491/application ; https://immi.homeaffairs.gov.au/visas/employing-and-sponsoring-someone/sponsoring-workers/nominating-a-position/labour-market-testing ; https://immi.homeaffairs.gov.au/visas/working-in-australia/skill-occupation-list",
  },
  {
    title: "Evidence themes often discussed publicly",
    body:
      "Official and assessing-authority pages commonly discuss qualifications, employment history, identity documents, and English results. Consistency across those themes is frequently mentioned; MinRosh summarises publicly available information only.",
    bullets: [
      "Occupation list and assessing-authority pages for the role you are reading about",
      "Registration and licensing themes where the official materials mention them",
      "Published timing notes for assessments and tests—verify on the source",
    ],
  },
];

const faq = [
  {
    question: "Can nurses apply through skilled migration pathways in Australia?",
    answer:
      "Official materials describe skilled and other work-related categories that may list nursing occupations, depending on current occupation lists and assessing-authority rules. Ahpra says international health practitioners can't work in their profession before they are registered. MinRosh cannot conclude whether any individual is eligible. Read the Home Affairs visa listing and Ahpra pages, and seek a registered migration agent or Australian legal practitioner for personalised advice.",
  },
  {
    question: "Do I need Ahpra registration before a visa?",
    answer:
      "Ahpra says international health practitioners can't work in their profession before they are registered, and that visas and registration are separate processes. The Medical Board of Australia says internationally qualified medical practitioners need to wait for Ahpra registration before applying for a visa, or the visa process may be delayed. Confirm current wording on the Ahpra and Medical Board pages.",
  },
  {
    question: "Is employer sponsorship better for healthcare applicants?",
    answer:
      "MinRosh does not compare options for individual circumstances or recommend a visa. Employer-sponsored and points-tested categories are published separately on Home Affairs with different criteria. Verify current subclass pages, and consult an authorised professional if you need advice based on your situation.",
  },
];

export default function HealthcareWorkersPage() {
  return (
    <SiteShell siteData={siteData} currentPath={path}>
      <StructuredData
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Healthcare workers and migration to Australia", path },
          ]),
          webPageSpeakableJsonLd({
            path,
            title: "Healthcare Workers Migrating to Australia: Guide | MinRosh Migration",
            description:
              "Voice-search friendly general information on Ahpra registration and healthcare-related Australian visa categories.",
          }),
        ]}
      />
      <ContentPage
        eyebrow="Healthcare migration"
        title="Healthcare workers and migration to Australia"
        intro="General orientation to publicly described Australian visa categories that healthcare professionals often research, plus how Ahpra and the Medical Board describe registration. Always verify criteria on official sources."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: path, label: "Healthcare Migration" },
        ]}
        currentPath={path}
        officialResources={[
          {
            label: "Ahpra — international practitioners",
            href: "https://www.ahpra.gov.au/Registration/International-practitioners",
          },
          {
            label: "Medical Board — international medical graduates",
            href: "https://www.medicalboard.gov.au/Registration/International-Medical-Graduates",
          },
          {
            label: "Department of Home Affairs — visa listing",
            href: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing",
          },
          {
            label: "Home Affairs — skilled occupation list",
            href: "https://immi.homeaffairs.gov.au/visas/working-in-australia/skill-occupation-list",
          },
        ]}
        sections={sections}
        faq={faq}
        summary="Healthcare readers often research registration, evidence themes, and several published visa categories. MinRosh shares general information only."
        takeaways={[
          "Registration and visas are separate processes",
          "Read Ahpra, Medical Board and assessing-authority pages first",
          "Seek a registered migration agent for personalised advice",
        ]}
        related={[
          { href: "/skills-assessment-australia", title: "Skills assessment Australia" },
          { href: "/employer-sponsored-visas", title: "Employer-sponsored visas" },
          { href: "/skilled-regional-visa-491-494-191", title: "Regional visas 491, 494 and 191" },
          { href: "/english-language-requirements-australian-visas", title: "English language requirements" },
          { href: "/uk-skilled-student-family-visas", title: "UK skilled, student and family visas" },
          { href: "/book-information-session", title: "Book information session" },
        ]}
      />
    </SiteShell>
  );
}
