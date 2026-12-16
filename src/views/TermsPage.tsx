import Link from "next/link";

const SECTIONS = [
  {
    title: "1. Acceptance of Terms",
    body: "By creating an account or using Pak Citizen Business, you agree to these Terms of Service. If you are registering on behalf of a company, you confirm you have authority to bind that business.",
  },
  {
    title: "2. Service Description",
    body: "Pak Citizen Business provides cloud-based POS, inventory, customer and supplier ledgers, analytics, and industry modules billed in PKR. Features available depend on your plan (Free Trial, Basic, or Premium).",
  },
  {
    title: "3. Free Trial",
    body: "New businesses may receive a 15-day free trial with access to Premium modules. No credit card is required to start. We may suspend or end a trial for abuse or policy violations.",
  },
  {
    title: "4. Accounts & Security",
    body: "You are responsible for safeguarding login credentials, team seats, and PIN access. Notify us promptly of unauthorized use. Each business runs in an isolated tenant workspace.",
  },
  {
    title: "5. Acceptable Use",
    body: "You may not misuse the platform to store unlawful data, attempt to breach other tenants, reverse engineer the service, or overload infrastructure. We may suspend accounts that violate this policy.",
  },
  {
    title: "6. Billing",
    body: "Paid plans are charged in Pakistani Rupees (PKR). Fees are due according to your selected monthly or yearly cycle. Unused Premium days may be credited when you change plans, as described in product billing rules.",
  },
  {
    title: "7. Data Ownership",
    body: "You retain ownership of business data you upload. We process it only to provide the service, backups, and support. Export tools are available so you can retrieve ledger and operational records.",
  },
  {
    title: "8. Limitation of Liability",
    body: "To the extent permitted by law, Pak Citizen Business is provided “as is.” We are not liable for indirect or consequential losses arising from downtime, third-party integrations, or incorrect configuration by your team.",
  },
  {
    title: "9. Changes",
    body: "We may update these terms as the product evolves. Material changes will be communicated via email or in-app notice. Continued use after the effective date constitutes acceptance.",
  },
  {
    title: "10. Contact",
    body: "For questions about these terms, contact sales@pakcitizen.business (Lahore & Karachi Sales) or reach out through your owner portal support channel.",
  },
] as const;

export default function TermsPage() {
  return (
    <main className="bg-background">
      <div className="mx-auto w-full max-w-3xl px-page py-12 sm:py-16 lg:py-20">
        <p className="text-label-md tracking-wide text-muted uppercase">
          Legal
        </p>
        <h1 className="mt-2 font-display text-[32px] leading-tight font-bold tracking-tight text-on-background sm:text-[40px]">
          Terms of Service
        </h1>
        <p className="mt-3 text-body-lg text-muted">
          Dummy terms for Pak Citizen Business. Last updated 16 Dec 2026.
        </p>

        <div className="mt-10 space-y-8">
          {SECTIONS.map((section) => (
            <section key={section.title}>
              <h2 className="text-headline-sm text-on-background">
                {section.title}
              </h2>
              <p className="mt-2 text-body-md text-muted">{section.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3 border-t border-border pt-6">
          <Link
            href="/privacy"
            className="text-label-md text-primary-dark transition-state hover:opacity-80"
          >
            Privacy Policy
          </Link>
          <span className="text-muted">·</span>
          <Link
            href="/"
            className="text-label-md text-primary-dark transition-state hover:opacity-80"
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
