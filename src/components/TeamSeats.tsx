const SEAT_PLANS = [
  {
    name: "Extra member",
    total: "Rs 400",
    perSeat: "Rs 400 / seat",
    save: null,
  },
  {
    name: "5 members",
    total: "Rs 1,850",
    perSeat: "Rs 370 / seat",
    save: "Save Rs 150",
  },
  {
    name: "10 members",
    total: "Rs 3,550",
    perSeat: "Rs 355 / seat",
    save: "Save Rs 450",
  },
  {
    name: "20 members",
    total: "Rs 6,900",
    perSeat: "Rs 345 / seat",
    save: "Save Rs 1,100",
  },
] as const;

export default function TeamSeats() {
  return (
    <section className="bg-background pb-14 sm:pb-16 lg:pb-20">
      <div className="mx-auto w-full max-w-content px-page">
        <div className="rounded-xl border border-border bg-surface p-6 sm:p-8 lg:p-10">
          <div className="max-w-xl">
            <h2 className="text-headline-md text-on-surface sm:text-headline-lg">
              Need more team members?
            </h2>
            <p className="mt-2 text-body-md text-muted">
              Available on Premium. Owners or team members can pay.
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4 lg:gap-4">
            {SEAT_PLANS.map((plan) => (
              <article
                key={plan.name}
                className="rounded-xl border border-border bg-surface-elevated p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-title-md text-on-surface-elevated">
                    {plan.name}
                  </h3>
                  {plan.save ? (
                    <span className="shrink-0 rounded-full bg-success-container px-2.5 py-1 text-label-sm text-on-success-container">
                      {plan.save}
                    </span>
                  ) : null}
                </div>

                <p className="mt-5 font-display text-[28px] leading-none font-bold tracking-tight text-on-surface-elevated tabular-pkr">
                  {plan.total}{" "}
                  <span className="text-body-sm font-sans font-normal text-muted">
                    per month
                  </span>
                </p>

                <div className="mt-4 border-t border-border pt-3">
                  <p className="text-body-sm text-muted tabular-pkr">
                    {plan.perSeat}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
