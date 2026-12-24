import siteData from "../../data/site.json";
import { ContentPage } from "../../components/content-page";
import { SiteShell } from "../../components/site-shell";
import { buildMetadata } from "../../lib/seo";
import { getComplianceConfig } from "../../lib/compliance";

export const metadata = buildMetadata({
  title: "Complaints Process | MinRosh Migration",
  description:
    "How to raise a concern about MinRosh Migration website content or education-support services, what happens next, and where to escalate regulated migration matters.",
  path: "/complaints",
});

export default function ComplaintsPage() {
  const compliance = getComplianceConfig(siteData);
  const email = String(siteData?.brand?.email || "info@minroshmigration.com.au").trim();
  const maraUrl =
    siteData?.brand?.migrationAgentsRegisterSearchUrl ||
    compliance.authorisedProfessionalReferralUrl ||
    "https://portal.mara.gov.au/search-the-register-of-migration-agents/";

  return (
    <SiteShell siteData={siteData} currentPath="/complaints">
      <ContentPage
        eyebrow="Legal"
        title="Complaints Process"
        intro="MinRosh Migration aims to handle concerns about our website information and education-course support professionally, respectfully, and in a timely way. This page explains how to raise a concern and what we will do next."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/complaints", label: "Complaints" },
        ]}
        currentPath="/complaints"
        sections={[
          {
            title: "What this process covers",
            body: "Use this process for concerns about MinRosh website content, education-course enquiry or admissions administrative support, communication quality, privacy handling of enquiry details you sent us, or billing for information/education support sessions we offered. MinRosh is not a registered migration agent and does not provide immigration assistance — complaints about immigration advice given by a registered agent must go through OMARA or the relevant professional body, not this form alone.",
          },
          {
            title: "How to raise a concern",
            body: `Email ${email} or use the contact page. Include: your name and preferred contact details; the page, service, or discussion the concern relates to; key dates; a clear summary of what went wrong; and the outcome you are seeking. Please do not send passports, visas, or other sensitive migration documents with a complaint.`,
          },
          {
            title: "Acknowledgement and review",
            body: "We aim to acknowledge complaints within two business days (AEST). We then review the concern, gather relevant communication history, and respond with clarification, a proposed resolution, or next steps. Complex matters may take longer; we will say so if more time is needed.",
          },
          {
            title: "Outcomes we can offer",
            body: "Depending on the facts, outcomes may include correcting website information, clarifying the scope of our education-support services, adjusting a booking, or apologising where we fell short. We cannot reverse a Department of Home Affairs decision, provide immigration assistance, or discipline a third-party registered migration agent.",
          },
          {
            title: "Escalation for regulated migration matters",
            body: "If your concern is about immigration assistance you received from a registered migration agent or Australian legal practitioner, contact that professional’s complaint channel and, for agents, use the official OMARA pathways. For privacy complaints about how MinRosh handled your personal information, see our Privacy Policy and the Office of the Australian Information Commissioner (OAIC) if you remain unsatisfied.",
          },
        ]}
        related={[
          { href: "/contact", title: "Contact MinRosh" },
          { href: "/privacy-policy", title: "Privacy Policy" },
          { href: maraUrl, title: "OMARA Register of Migration Agents" },
        ]}
        ctaTitle="Need to raise a concern?"
        ctaBody="Use the contact page or email us with the details listed above. For regulated immigration assistance complaints, use OMARA or the professional’s own process."
      />
    </SiteShell>
  );
}
