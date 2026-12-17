import Link from "next/link";
import Icon from "@/components/Icon";

function RevenueChart() {
  return (
    <svg
      viewBox="0 0 320 120"
      className="mt-5 h-[100px] w-full sm:h-[120px]"
      fill="none"
      aria-hidden
    >
      <path
        d="M0 98 C28 94 40 80 56 70 C78 56 92 88 112 62 C132 40 148 32 168 48 C188 60 204 20 228 28 C252 36 268 58 288 38 C300 28 312 20 320 14"
        stroke="var(--primary)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M0 98 C28 94 40 80 56 70 C78 56 92 88 112 62 C132 40 148 32 168 48 C188 60 204 20 228 28 C252 36 268 58 288 38 C300 28 312 20 320 14 V120 H0 Z"
        fill="var(--primary)"
        fillOpacity="0.14"
      />
      {[
        { x: 4, label: "Mon", anchor: "start" as const },
        { x: 110, label: "Wed", anchor: "middle" as const },
        { x: 210, label: "Fri", anchor: "middle" as const },
        { x: 316, label: "Sun", anchor: "end" as const },
      ].map(({ x, label, anchor }) => (
        <text
          key={label}
          x={x}
          y="118"
          textAnchor={anchor}
          fill="var(--muted)"
          style={{ fontSize: 10, fontFamily: "var(--font-sans)" }}
        >
          {label}
        </text>
      ))}
    </svg>
  );
}

function PaymentDonut() {
  const size = 76;
  const stroke = 10;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const raast = 0.84;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--secondary)"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--primary)"
        strokeWidth={stroke}
        strokeDasharray={`${c * raast} ${c * (1 - raast)}`}
        strokeLinecap="butt"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text
        x="50%"
        y="50%"
        dominantBaseline="central"
        textAnchor="middle"
        fill="var(--on-surface)"
        style={{
          fontSize: 15,
          fontWeight: 700,
          fontFamily: "var(--font-display)",
        }}
      >
        84%
      </text>
    </svg>
  );
}

const COLLAGE_W = 560;
const COLLAGE_H = 640;

function HeroCollage() {
  return (
    <div className="relative h-full w-full" style={{ minHeight: COLLAGE_H }}>
      {/* +24% sales */}
      <div className="absolute top-1 left-1 z-30 inline-flex items-center gap-1.5 rounded-full border border-border bg-success-container px-3 py-1.5 text-label-md text-on-success-container shadow-float sm:left-4">
        <Icon name="trending_up" className="text-[16px]" />
        +24% sales today
      </div>

      {/* Wallet pill */}
      <div className="absolute top-1 right-0 z-30 inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-2 text-label-md text-on-secondary shadow-float sm:right-2">
        <Icon
          name="account_balance_wallet"
          className="text-[16px] text-primary"
        />
        <span className="tabular-pkr">Rs 128,500</span>
      </div>

      {/* Weekly Revenue */}
      <article className="absolute top-16 left-0 z-10 w-[min(100%,360px)] rounded-2xl border border-border bg-surface-elevated p-5 pb-7 shadow-float sm:top-20 sm:w-[380px] sm:p-6 sm:pb-8">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-white">
              <Icon name="bar_chart" className="text-[20px]" />
            </span>
            <div>
              <p className="text-title-md text-on-surface-elevated">
                Weekly Revenue
              </p>
              <p className="text-body-sm text-muted">
                Lahore &amp; Karachi Branches
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-tertiary px-2.5 py-1 text-label-sm text-on-tertiary">
            <span className="size-1.5 rounded-full bg-primary" />
            Live
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-2">
          <p className="font-display text-[30px] leading-none font-bold tracking-tight text-on-surface-elevated tabular-pkr sm:text-[34px]">
            Rs 8,42,900
          </p>
          <p className="pb-1 text-body-sm text-muted whitespace-nowrap">
            01 Dec – 10 Dec 2026
          </p>
        </div>

        <RevenueChart />
      </article>

      {/* POS Cart */}
      <article className="absolute top-24 right-0 z-20 w-[240px] rounded-2xl border border-border bg-surface p-5 shadow-float sm:top-28 sm:w-[260px]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-on-secondary">
              <Icon name="point_of_sale" className="text-[18px]" />
            </span>
            <div>
              <p className="text-title-md text-on-surface">POS Cart</p>
              <p className="text-body-sm text-muted">#408</p>
            </div>
          </div>
          <span className="rounded-full bg-primary px-2.5 py-1 text-label-sm text-white">
            Paid
          </span>
        </div>

        <ul className="mt-4">
          <li className="flex items-center justify-between gap-3 border-b border-border py-2.5 text-body-sm">
            <span className="text-muted">2× Basmati Rice 5kg</span>
            <span className="tabular-pkr text-on-surface">Rs 4,400</span>
          </li>
          <li className="flex items-center justify-between gap-3 border-b border-border py-2.5 text-body-sm">
            <span className="text-muted">4× Cooking Oil 3L</span>
            <span className="tabular-pkr text-on-surface">Rs 7,600</span>
          </li>
          <li className="flex items-center justify-between gap-3 border-b border-border py-2.5 text-body-sm">
            <span className="text-muted">1× Tea Tin 900g</span>
            <span className="tabular-pkr text-on-surface">Rs 2,850</span>
          </li>
        </ul>

        <div className="mt-3 flex items-baseline justify-between gap-3">
          <span className="text-body-sm text-muted">Total (PKR)</span>
          <span className="font-display text-headline-sm tabular-pkr text-on-surface">
            Rs 14,850
          </span>
        </div>
      </article>

      {/* Payment Mix + Inventory Alert */}
      <div className="absolute right-0 bottom-12 left-0 z-20 flex items-start gap-3 sm:bottom-16 sm:gap-4">
        <article className="w-[250px] shrink-0 self-start rounded-2xl border border-border bg-surface p-5 shadow-float sm:w-[270px]">
          <div className="flex items-center justify-between gap-2">
            <p className="text-title-md text-on-surface">Payment Mix</p>
            <p className="text-body-sm text-muted">Today</p>
          </div>
          <div className="mt-4 flex items-center gap-4">
            <PaymentDonut />
            <ul className="space-y-2.5 text-body-sm">
              <li className="flex items-center gap-2 text-on-surface">
                <span className="size-2.5 rounded-full bg-primary" />
                Raast / Card
              </li>
              <li className="flex items-center gap-2 text-on-surface">
                <span className="size-2.5 rounded-full bg-secondary" />
                Cash Counter
              </li>
            </ul>
          </div>
        </article>

        <article className="min-w-0 flex-1 rounded-2xl border border-primary/15 bg-tertiary p-4 shadow-float sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-start gap-2.5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-on-secondary">
                <Icon name="inventory_2" className="text-[18px]" />
              </span>
              <div className="min-w-0">
                <p className="text-title-md text-on-tertiary">Inventory Alert</p>
                <p className="text-body-sm text-muted">
                  Gulberg Warehouse · SKU #119
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-warning-container px-2.5 py-1 text-label-sm text-on-warning-container">
              <Icon name="warning" className="text-[14px]" />
              Low stock
            </span>
          </div>

          <div className="mt-4">
            <p className="text-title-lg text-on-tertiary">Tapal Danedar 900g</p>
            <p className="mt-0.5 text-body-sm text-muted">
              Only 4 cartons remaining · Reorder
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <p className="font-display text-headline-sm tabular-pkr text-on-tertiary">
              Rs 38,400
            </p>
            <button
              type="button"
              className="inline-flex h-9 items-center justify-center rounded-xl bg-primary-dark px-4 text-label-lg text-on-primary-dark transition-state hover:opacity-90"
            >
              Reorder
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}

/** Compact mobile stack — readable without tiny scaled collage */
function HeroCollageMobile() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div
        className="pointer-events-none absolute inset-[-6%] rounded-[40px]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, var(--tertiary) 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <div className="relative flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-success-container px-3 py-1.5 text-label-md text-on-success-container shadow-float">
            <Icon name="trending_up" className="text-[16px]" />
            +24% sales today
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-label-md text-on-secondary shadow-float">
            <Icon
              name="account_balance_wallet"
              className="text-[16px] text-primary"
            />
            <span className="tabular-pkr">Rs 128,500</span>
          </div>
        </div>

        <article className="rounded-2xl border border-border bg-surface-elevated p-4 shadow-float sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                <Icon name="bar_chart" className="text-[18px]" />
              </span>
              <div>
                <p className="text-title-md text-on-surface-elevated">
                  Weekly Revenue
                </p>
                <p className="text-body-sm text-muted">
                  Lahore &amp; Karachi Branches
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-tertiary px-2.5 py-1 text-label-sm text-on-tertiary">
              <span className="size-1.5 rounded-full bg-primary" />
              Live
            </span>
          </div>
          <p className="mt-4 font-display text-[28px] leading-none font-bold tracking-tight text-on-surface-elevated tabular-pkr">
            Rs 8,42,900
          </p>
          <RevenueChart />
        </article>

        <div className="grid grid-cols-2 gap-3">
          <article className="rounded-2xl border border-border bg-surface p-4 shadow-float">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-full bg-secondary text-on-secondary">
                  <Icon name="point_of_sale" className="text-[16px]" />
                </span>
                <div>
                  <p className="text-title-md text-on-surface">POS Cart</p>
                  <p className="text-body-sm text-muted">#408</p>
                </div>
              </div>
              <span className="rounded-full bg-primary px-2 py-0.5 text-label-sm text-white">
                Paid
              </span>
            </div>
            <div className="mt-3 flex items-baseline justify-between border-t border-border pt-3">
              <span className="text-body-sm text-muted">Total (PKR)</span>
              <span className="font-display text-title-lg tabular-pkr text-on-surface">
                Rs 14,850
              </span>
            </div>
          </article>

          <article className="rounded-2xl border border-primary/15 bg-tertiary p-4 shadow-float">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-full bg-secondary text-on-secondary">
                  <Icon name="inventory_2" className="text-[16px]" />
                </span>
                <p className="text-title-md text-on-tertiary">Low stock</p>
              </div>
              <span className="rounded-full bg-warning-container px-2 py-0.5 text-label-sm text-on-warning-container">
                Alert
              </span>
            </div>
            <p className="mt-3 text-title-md text-on-tertiary">
              Tapal Danedar 900g
            </p>
            <p className="mt-0.5 text-body-sm text-muted">4 cartons left</p>
          </article>
        </div>
      </div>
    </div>
  );
}

function HeroDashboard() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] min-[1250px]:max-w-none">
      <div
        className="pointer-events-none absolute inset-[-8%] hidden rounded-[48px] min-[1250px]:block"
        style={{
          background:
            "radial-gradient(ellipse at 55% 45%, var(--tertiary) 0%, transparent 68%)",
        }}
        aria-hidden
      />

      {/* < 1250: readable stacked cards */}
      <div className="min-[1250px]:hidden">
        <HeroCollageMobile />
      </div>

      {/* ≥ 1250: full collage */}
      <div className="relative hidden min-h-[620px] min-[1250px]:block">
        <HeroCollage />
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 85% 40%, var(--tertiary) 0%, transparent 60%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto grid w-full max-w-content items-center gap-8 px-page py-8 sm:gap-10 sm:py-10 min-[1250px]:grid-cols-2 min-[1250px]:gap-12 min-[1250px]:py-16 xl:gap-16">
        <div className="mx-auto flex w-full max-w-xl flex-col items-center text-center min-[1250px]:mx-0 min-[1250px]:items-start min-[1250px]:text-left">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-tertiary px-3.5 py-1.5 text-label-md text-on-tertiary">
            <span className="size-2 rounded-full bg-primary" aria-hidden />
            One Platform. Every Business.
          </span>

          <h1 className="mt-4 font-display text-[30px] leading-[1.15] font-bold tracking-tight text-on-background sm:mt-5 sm:text-[40px] min-[1250px]:text-[48px]">
            Run Your Entire Business From One Smart Platform
          </h1>

          <p className="mt-3 max-w-md text-body-md text-muted sm:mt-4 sm:text-body-lg">
            POS, inventory, customers, suppliers, reports and industry-specific
            tools — built for Pakistani businesses.
          </p>

          <div className="mt-6 flex w-full flex-col items-stretch gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:justify-center min-[1250px]:justify-start">
            <Link
              href="/trial"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-5 text-label-lg text-white transition-state hover:opacity-90 sm:w-auto"
            >
              Start Free Trial
              <Icon name="arrow_forward" className="text-[18px]" />
            </Link>
            <Link
              href="#demo"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md border border-border bg-surface-elevated px-5 text-label-lg text-on-background transition-state hover:bg-tertiary sm:w-auto"
            >
              <span className="flex size-6 items-center justify-center rounded-full border border-primary/30 text-primary">
                <Icon name="play_arrow" className="text-[16px]" filled />
              </span>
              Watch Demo
            </Link>
          </div>

          <p className="mt-4 flex items-start justify-center gap-2 text-body-sm text-muted sm:mt-5 sm:items-center min-[1250px]:justify-start">
            <Icon
              name="check_circle"
              className="-mt-1 shrink-0 text-[18px] text-success sm:mt-0"
            />
            15 days free. No credit card needed. Pay in PKR.
          </p>
        </div>

        <HeroDashboard />
      </div>
    </section>
  );
}
