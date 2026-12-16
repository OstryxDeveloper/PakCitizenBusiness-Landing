import Link from "next/link";

const SECTIONS = [
  {
    title: "1. Overview",
    body: "This Privacy Policy explains how Pak Citizen Business collects, uses, and protects information when you use our POS, inventory, and business management platform in Pakistan.",
  },
  {
    title: "2. Information We Collect",
    body: "We collect account details (name, email, phone), business profile data, transaction and inventory records you enter, device and usage logs, and support communications needed to operate the service.",
  },
  {
    title: "3. How We Use Information",
    body: "Data is used to provide isolated tenant workspaces, process PKR ledgers, deliver analytics, manage team roles, send product notices, improve reliability, and respond to support requests.",
  },
  {
    title: "4. Tenant Isolation",
    body: "Each business runs in a separate environment. Team members only see data permitted by their role. We do not sell customer business data to third parties for advertising.",
  },
  {
    title: "5. Sharing",
    body: "We may share limited data with infrastructure and payment processors required to run the service, or when required by Pakistani law. Processors are bound to confidentiality and security obligations.",
  },
  {
    title: "6. Retention",
    body: "We retain account and ledger data while your workspace is active and for a limited period afterward for backups, dispute resolution, and legal compliance, unless you request earlier deletion where allowed.",
  },
  {
    title: "7. Security",
    body: "We use encryption in transit, access controls, audit trails, and automated backups. No method of transmission is 100% secure; report suspected incidents to support immediately.",
  },
  {
    title: "8. Your Choices",
    body: "Owners can update profile details, manage team access, export records, and request account closure. Mobile and email preferences can be adjusted in the owner portal when available.",
  },
  {
    title: "9. Children",
    body: "Pak Citizen Business is intended for business operators and is not directed at individuals under 18.",
  },
  {
    title: "10. Contact",
    body: "Privacy questions: sales@pakcitizen.business or your in-app support channel. We will respond within a reasonable timeframe during PKT business hours.",
  },
] as const;

export default function PrivacyPage() {
  return (
    <main className="bg-background">
      <div className="mx-auto w-full max-w-3xl px-page py-12 sm:py-16 lg:py-20">
        <p className="text-label-md tracking-wide text-muted uppercase">
          Legal
        </p>
        <h1 className="mt-2 font-display text-[32px] leading-tight font-bold tracking-tight text-on-background sm:text-[40px]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-body-lg text-muted">
          Dummy privacy policy for Pak Citizen Business. Last updated 16 Dec
          2026.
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
            href="/terms"
            className="text-label-md text-primary-dark transition-state hover:opacity-80"
          >
            Terms of Service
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
