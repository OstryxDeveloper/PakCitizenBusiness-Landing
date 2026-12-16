import Icon from "@/components/Icon";

const FEATURE_CARDS = [
  {
    title: "Inventory Management",
    description:
      "Track SKUs, batch expiry, low-stock alerts, and multi-warehouse transfers.",
    tone: "peach" as const,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5v-7Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M4 8.5 12 13l8-4.5M12 13v7"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Bills History",
    description:
      "Search every past receipt, reprint thermal slips, and process partial returns.",
    tone: "peach" as const,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M7 3.5h10a2 2 0 0 1 2 2V20l-2-1.2-2 1.2-2-1.2-2 1.2-2-1.2-2 1.2V5.5a2 2 0 0 1 2-2Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M9 8h6M9 12h6M9 16h3"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Customer Management",
    description:
      "Maintain khata balances, loyalty points, and automated WhatsApp reminders.",
    tone: "peach" as const,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="17" cy="9" r="2.25" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M3.5 18.5c.8-2.8 2.8-4.2 5.5-4.2s4.7 1.4 5.5 4.2"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M14.5 14.5c1.7.2 3.2 1.1 4 3"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Supplier Management",
    description:
      "Manage vendor purchase orders, GRNs, and PKR credit terms in one place.",
    tone: "peach" as const,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M3 7h11v10H3V7Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M14 10h3.5L20 13.5V17h-6v-7Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <circle cx="7" cy="17.5" r="1.75" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="17" cy="17.5" r="1.75" stroke="currentColor" strokeWidth="1.75" />
      </svg>
    ),
  },
  {
    title: "Sales Reports",
    description:
      "Daily Z-reports, GST summaries, and item-wise profit exports ready for filing.",
    tone: "peach" as const,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M14 3v5h5M9 13h6M9 17h4"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Payables & Receivables",
    description:
      "Track due PKR collections, supplier settlements, and aging schedules clearly.",
    tone: "peach" as const,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect
          x="3"
          y="6"
          width="18"
          height="13"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path d="M3 10h18" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="16.5" cy="14.5" r="1.25" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Owner Portal",
    description:
      "Executive snapshot across every city branch, cash drawer, and bank deposit.",
    tone: "ink" as const,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="8" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M10.5 10H19v3.5h-2.5V16H14v-2.5h-1"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Team Management with roles",
    description:
      "Assign cashier, manager, and accountant permissions with PIN or 2FA login.",
    tone: "ink" as const,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect
          x="5"
          y="4"
          width="14"
          height="16"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <circle cx="12" cy="10" r="2.25" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M8.5 16c.7-1.5 1.9-2.2 3.5-2.2s2.8.7 3.5 2.2"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Mobile App",
    description:
      "Approve discounts, check live sales, and scan stock counts from Android or iOS.",
    tone: "burnt" as const,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect
          x="7"
          y="3"
          width="10"
          height="18"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path
          d="M11 18h2"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
] as const;

function ProfitSparkline() {
  return (
    <svg
      viewBox="0 0 120 48"
      className="h-12 w-[120px] shrink-0"
      fill="none"
      aria-hidden
    >
      <path
        d="M2 38 C18 36 26 28 38 24 C52 19 58 30 72 22 C86 14 96 10 118 6"
        stroke="var(--primary)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2 38 C18 36 26 28 38 24 C52 19 58 30 72 22 C86 14 96 10 118 6 V48 H2 Z"
        fill="var(--primary)"
        fillOpacity="0.12"
      />
    </svg>
  );
}

function iconShell(tone: "peach" | "ink" | "burnt") {
  if (tone === "ink") {
    return "bg-secondary text-on-secondary";
  }
  if (tone === "burnt") {
    return "bg-primary-dark text-on-primary-dark";
  }
  return "bg-tertiary text-primary-dark";
}

export default function Features() {
  return (
    <section id="features" className="bg-background">
      <div className="mx-auto w-full max-w-content px-page py-14 sm:py-16 lg:py-20">
        <div className="max-w-2xl text-left">
          <h2 className="text-headline-lg text-on-background sm:text-display-md">
            Everything your business needs
          </h2>
          <p className="mt-3 text-body-lg text-muted">
            One unified workspace for daily sales, stock control, supplier
            ledgers, and multi-branch visibility in PKR.
          </p>
        </div>

        {/* Featured pair */}
        <div className="mt-10 grid gap-4 lg:mt-12 lg:grid-cols-2 lg:gap-5">
          {/* POS */}
          <article className="rounded-xl border border-border bg-surface p-4 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-dark text-on-primary-dark sm:size-11">
                  <Icon name="point_of_sale" className="text-[20px]" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-headline-sm text-on-surface">POS</h3>
                  <p className="mt-0.5 max-w-sm text-body-md text-muted">
                    Fast barcode &amp; touch billing with Raast, card, and cash
                    split
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-full border border-border bg-surface-elevated px-2.5 py-1 text-label-md text-on-surface-elevated shadow-sm">
                Counter #1
              </span>
            </div>

            <div className="mt-5 rounded-lg border border-border bg-surface-elevated p-4">
              <ul className="space-y-3">
                <li className="flex items-center justify-between gap-3 text-body-md">
                  <span className="text-on-surface-elevated">
                    3× Sufi Cooking Oil 5L
                  </span>
                  <span className="tabular-pkr text-muted">Rs 9,450</span>
                </li>
                <li className="flex items-center justify-between gap-3 text-body-md">
                  <span className="text-on-surface-elevated">
                    2× Guard Basmati 5kg
                  </span>
                  <span className="tabular-pkr text-muted">Rs 4,600</span>
                </li>
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                <span className="text-label-lg text-primary">Cart Total</span>
                <span className="font-display text-headline-sm tabular-pkr text-primary">
                  Rs 14,050
                </span>
              </div>
            </div>
          </article>

          {/* Dashboard Analytics */}
          <article className="flex flex-col rounded-xl border border-border bg-surface p-4 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-on-secondary sm:size-11">
                  <Icon name="monitoring" className="text-[20px]" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-headline-sm text-on-surface">
                    Dashboard Analytics
                  </h3>
                  <p className="mt-0.5 max-w-sm text-body-md text-muted">
                    Real-time branch margins, daily cashflow, and peak hours
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-success-container px-2.5 py-1 text-label-md text-on-success-container">
                +18.4%
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-end justify-between gap-4 rounded-lg border border-border bg-surface-elevated p-4 sm:mt-auto sm:pt-5">
              <div>
                <p className="text-label-md text-muted">Net Profit (Dec)</p>
                <p className="mt-1 font-display text-[26px] leading-none font-bold tracking-tight text-on-surface-elevated tabular-pkr sm:text-[32px]">
                  Rs 18,45,200
                </p>
              </div>
              <ProfitSparkline />
            </div>
          </article>
        </div>

        {/* 3×3 feature grid */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:mt-5 lg:grid-cols-3 lg:gap-5">
          {FEATURE_CARDS.map((feature) => (
            <article
              key={feature.title}
              className="rounded-xl border border-border bg-surface-elevated p-5 sm:p-6"
            >
              <span
                className={`mb-4 flex size-11 items-center justify-center rounded-lg ${iconShell(feature.tone)}`}
              >
                {feature.icon}
              </span>
              <h3 className="text-title-lg text-on-surface-elevated">
                {feature.title}
              </h3>
              <p className="mt-2 text-body-md text-muted">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
