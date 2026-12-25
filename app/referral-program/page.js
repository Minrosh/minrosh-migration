import Link from "next/link";
import siteDataStatic from "../../data/site.json";
import { getHomeSiteData } from "../../lib/home-site-data";
import { SiteShell } from "../../components/site-shell";
import { BreadcrumbsNav } from "../../components/breadcrumbs-nav";
import { buildMetadata, breadcrumbJsonLd } from "../../lib/seo";
import { StructuredData } from "../../components/structured-data";

const path = "/referral-program";

export const metadata = buildMetadata({
  title: "Partner & community referrals",
  description:
    "Introduce education, employer, or community contacts to MinRosh Migration. Simple partner referrals for general information and education-course support.",
  path,
  keywords: ["migration partner referral", "community referral partner", "MinRosh referral"],
});

export default function ReferralProgramPage() {
  const siteData = getHomeSiteData(siteDataStatic);

  return (
    <SiteShell siteData={siteData} currentPath={path}>
      <StructuredData
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Partner & community referrals", path },
        ])}
      />
      <article className="content-page">
        <BreadcrumbsNav
          currentPath={path}
          items={[
            { label: "Home", href: "/" },
            { label: "Partner & community referrals", href: path },
          ]}
        />

        <section className="content-hero">
          <div className="content-hero__grid">
            <div className="content-hero__copy">
              <p className="section-label">Quiet partnerships</p>
              <h1>Partner &amp; community referrals</h1>
              <p>
                We welcome trusted introducers who help people find clear, publicly available migration information
                and education-course support. When someone reaches us through your introduction, we can recognise that
                connection.
              </p>
            </div>
          </div>
        </section>

        <section className="content-section bento-hover">
          <h2>How introductions work</h2>
          <ul className="feature-list">
            <li>Share a simple partner introduction link after a short onboarding conversation</li>
            <li>Enquiries can note your organisation so we understand how they found MinRosh</li>
            <li>We stay within general information and education-course support — not immigration assistance</li>
          </ul>
        </section>

        <section className="content-section bento-hover">
          <h2>Who this is for</h2>
          <ul className="feature-list">
            <li>Education consultants and student recruiters</li>
            <li>Employers and HR coordinators hiring offshore talent</li>
            <li>Community groups supporting migration and settlement</li>
          </ul>
        </section>

        <section className="content-section bento-hover">
          <h2>Start a partner conversation</h2>
          <p>
            Tell us about your organisation and the people you support. We will share next steps for introductions —
            without promising visa outcomes or acting as a migration agent.
          </p>
          <div className="content-aside-card__actions">
            <Link href="/contact?ref=referral_program" className="btn btn-primary">
              Contact partnership desk
            </Link>
            <Link href="/book-information-session?ref=referral_program" className="btn btn-ghost">
              Book a session
            </Link>
          </div>
        </section>
      </article>
    </SiteShell>
  );
}
