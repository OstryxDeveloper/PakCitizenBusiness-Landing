import Icon from "@/components/Icon";

const SECURITY_CARDS = [
  {
    title: "Your data stays yours",
    description:
      "Isolated tenant workspaces with automated encrypted backups and full PKR ledger export anytime.",
    tone: "primary" as const,
    icon: "verified_user",
  },
  {
    title: "Role-based access",
    description:
      "Control exactly who can view profit margins, approve discounts, or edit supplier bills.",
    tone: "ink" as const,
    icon: "key",
  },
  {
    title: "Full audit trail",
    description:
      "Every invoice void, stock adjustment, and cash drawer close is logged with user and timestamp.",
    tone: "muted" as const,
    icon: "history",
  },
] as const;

function iconShell(tone: "primary" | "ink" | "muted") {
  if (tone === "ink") return "bg-secondary text-on-secondary";
  if (tone === "muted") return "bg-black/50 text-white";
  return "bg-primary text-on-primary";
}

export default function Security() {
  return (
    <section id="security" className="bg-background">
      <div className="mx-auto w-full max-w-content px-page py-14 sm:py-16 lg:py-20">
        <div className="max-w-2xl">
          <h2 className="text-headline-lg text-on-background sm:text-display-md">
            Separate environments, total security
          </h2>
          <p className="mt-3 text-body-lg text-muted">
            Every business runs in an isolated environment so your financial
            records and customer data stay protected.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {SECURITY_CARDS.map((card, index) => (
            <article
              key={card.title}
              className={`rounded-xl border border-border bg-surface p-5 sm:p-6 ${
                index === SECURITY_CARDS.length - 1
                  ? "sm:col-span-2 lg:col-span-1"
                  : ""
              }`}
            >
              <span
                className={`mb-4 flex size-10 items-center justify-center rounded-full ${iconShell(card.tone)}`}
              >
                <Icon name={card.icon} className="text-[20px]" />
              </span>
              <h3 className="text-headline-sm text-on-surface">{card.title}</h3>
              <p className="mt-2 text-body-md text-muted">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="h-[3px] w-full bg-secondary" aria-hidden />
    </section>
  );
}
