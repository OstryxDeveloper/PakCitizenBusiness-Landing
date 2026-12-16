import Icon from "@/components/Icon";

type PlanSupport = boolean;

const ROWS: {
  feature: string;
  trial: PlanSupport;
  basic: PlanSupport;
  premium: PlanSupport;
}[] = [
  {
    feature: "POS, Inventory Management & Bills History",
    trial: true,
    basic: true,
    premium: true,
  },
  {
    feature: "Customer & Supplier Management",
    trial: true,
    basic: false,
    premium: true,
  },
  {
    feature: "Sales Reports, Payables & Receivables",
    trial: true,
    basic: false,
    premium: true,
  },
  {
    feature: "Dashboard Analytics & Owner Portal",
    trial: true,
    basic: false,
    premium: true,
  },
  {
    feature: "Team Management (7 users incl. owner) & Mobile App",
    trial: true,
    basic: false,
    premium: true,
  },
  {
    feature: "Industry-Specific Modules (10+ verticals)",
    trial: true,
    basic: false,
    premium: true,
  },
];

function StatusIcon({ included }: { included: boolean }) {
  if (included) {
    return (
      <span className="inline-flex text-success" aria-label="Included">
        <Icon name="check_circle" className="text-[22px]" />
      </span>
    );
  }

  return (
    <span className="inline-flex text-outline" aria-label="Not included">
      <Icon name="cancel" className="text-[22px]" />
    </span>
  );
}

export default function FeatureComparison() {
  return (
    <section className="bg-background pb-14 sm:pb-16 lg:pb-20">
      <div className="mx-auto w-full max-w-content px-page">
        <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-float">
          <div className="border-b border-border bg-surface-variant px-5 py-4 sm:px-6">
            <h2 className="text-headline-sm text-on-surface">
              Full Feature Comparison
            </h2>
          </div>

          <div className="overflow-x-auto bg-surface-elevated">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-surface-variant/70">
                  <th className="px-5 py-4 text-label-lg text-muted sm:px-6">
                    Feature
                  </th>
                  <th className="px-4 py-4 text-center text-label-lg text-muted">
                    Free Trial
                  </th>
                  <th className="px-4 py-4 text-center text-label-lg text-muted">
                    Basic
                  </th>
                  <th className="px-4 py-4 text-center text-label-lg text-primary sm:px-6">
                    Premium
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr
                    key={row.feature}
                    className="border-b border-border bg-surface-elevated last:border-b-0"
                  >
                    <td className="px-5 py-4 text-body-md text-on-surface-elevated sm:px-6">
                      {row.feature}
                    </td>
                    <td className="px-4 py-4 text-center">
                      <div className="flex justify-center">
                        <StatusIcon included={row.trial} />
                      </div>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <div className="flex justify-center">
                        <StatusIcon included={row.basic} />
                      </div>
                    </td>
                    <td className="px-4 py-4 text-center sm:px-6">
                      <div className="flex justify-center">
                        <StatusIcon included={row.premium} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
