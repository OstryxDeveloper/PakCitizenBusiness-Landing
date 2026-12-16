import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="bg-background pb-14 sm:pb-16 lg:pb-20">
      <div className="mx-auto w-full max-w-content px-page">
        <div
          className="flex flex-col items-start justify-between gap-6 rounded-xl px-6 py-8 sm:flex-row sm:items-center sm:px-10 sm:py-10"
          style={{
            background:
              "linear-gradient(135deg, var(--secondary) 0%, var(--primary-dark) 55%, var(--primary) 100%)",
          }}
        >
          <div className="max-w-xl">
            <h2 className="font-display text-[28px] leading-tight font-bold tracking-tight text-white sm:text-[32px]">
              Start your 15-day free trial today
            </h2>
            <p className="mt-2 text-body-lg text-white/85">
              Set up your Pakistani business workspace in minutes—pay in PKR
              only when you&apos;re ready.
            </p>
          </div>

          <Link
            href="/trial"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-secondary px-5 text-label-lg text-on-secondary transition-state hover:bg-secondary-20"
          >
            Start 15-Day Free Trial
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
