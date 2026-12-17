const STEPS = [
  {
    step: 1,
    title: "Register",
    description:
      "Create your business account with your Pakistani mobile number or email.",
    tone: "burnt" as const,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="10" cy="8" r="3.25" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M4.5 18.5c.9-2.8 3-4.3 5.5-4.3"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M17 10v6M14 13h6"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    step: 2,
    title: "Choose Industry",
    description:
      "Pick your vertical so POS, inventory, and reports pre-configure automatically.",
    tone: "burnt" as const,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M5 18h6V8L5 18Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <rect
          x="12.5"
          y="12"
          width="6.5"
          height="6"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <circle cx="16" cy="7.5" r="2.75" stroke="currentColor" strokeWidth="1.75" />
      </svg>
    ),
  },
  {
    step: 3,
    title: "Start Trial",
    description:
      "Unlock every feature free for 15 days and invite up to 7 team members.",
    tone: "burnt" as const,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 3c2.5 2.2 4 5.2 4 8.5 0 1.4-.3 2.6-.8 3.7L12 21l-3.2-5.8A8.4 8.4 0 0 1 8 11.5C8 8.2 9.5 5.2 12 3Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M10 14.5c-1.6.4-2.8 1.4-3.5 2.8M14 14.5c1.6.4 2.8 1.4 3.5 2.8"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="12" cy="11" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    step: 4,
    title: "Grow",
    description:
      "Track real-time PKR profits, add branches, and manage operations from anywhere.",
    tone: "ink" as const,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 18h16"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M5 14 9.5 9.5l3 3L19 6"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 6h4v4"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
] as const;

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-border bg-surface/60">
      <div className="mx-auto w-full max-w-content px-page py-14 sm:py-16 lg:py-20">
        <div className="max-w-2xl">
          <h2 className="text-headline-lg text-on-background sm:text-display-md">
            How it works
          </h2>
          <p className="mt-3 text-body-lg text-muted">
            Go live in under 5 minutes with zero hardware lock-in.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5">
          {STEPS.map((item) => (
            <article
              key={item.step}
              className="relative rounded-xl border border-border bg-surface-elevated p-5 shadow-float sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className={`flex size-9 items-center justify-center rounded-full text-label-lg text-on-primary-dark ${
                    item.tone === "ink" ? "bg-secondary" : "bg-primary-dark"
                  }`}
                >
                  {item.step}
                </span>
                <span className="text-primary-dark" aria-hidden>
                  {item.icon}
                </span>
              </div>
              <h3 className="mt-6 text-headline-sm text-on-surface-elevated">
                {item.title}
              </h3>
              <p className="mt-2 text-body-md text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
