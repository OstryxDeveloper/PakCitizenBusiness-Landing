"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import Icon from "@/components/Icon";
import LogoMark from "@/components/LogoMark";

const STEPS = [
  "Business Info",
  "Industry",
  "Plan / Trial",
  "Preferences",
  "Products",
  "Team",
  "Done",
] as const;

const INDUSTRIES = [
  {
    id: "retail",
    label: "Retail",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 10h16l-1.2 9.2a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8L4 10Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M3.5 10 5 5.5A2 2 0 0 1 6.9 4h10.2a2 2 0 0 1 1.9 1.5L20.5 10"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "restaurant",
    label: "Restaurant",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M7 3v7a2 2 0 0 0 2 2v9M7 3c0 2.5-2 3-2 5.5V10M7 3c0 2.5 2 3 2 5.5V10"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M16 3v7h2a2 2 0 0 0 2-2V3M17 10v11"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "education",
    label: "Education",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M3 9.5 12 4l9 5.5-9 5.5L3 9.5Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M7 12.5v4.2c0 .4.3 1.2 1.2 1.8C9.2 19.2 10.6 20 12 20s2.8-.8 3.8-1.5c.9-.6 1.2-1.4 1.2-1.8v-4.2"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "hotel",
    label: "Hotel",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M3 18V9a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v9M15 12h4a2 2 0 0 1 2 2v4M3 18h18"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "healthcare",
    label: "Healthcare",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect
          x="4"
          y="5"
          width="16"
          height="14"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path
          d="M12 9v6M9 12h6"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "cleaning",
    label: "Cleaning & Maint.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M7 4h3l1 3h8v2.5l-2 8.5H8L6 9.5V4Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M10 4V2.5M7 20h3M14 20h3"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "construction",
    label: "Construction",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M14.5 4.5 19 9l-3.2 3.2-4.5-4.5L14.5 4.5Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M8 11.5 4.5 15l4 4L12 15.5M11.5 8.5 8 12"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "logistics",
    label: "Logistics",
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
    id: "salon",
    label: "Salon & Beauty",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M8.5 4.5 14 14.5M15.5 4.5 10 14.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="7" cy="17.5" r="2.25" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="17" cy="17.5" r="2.25" stroke="currentColor" strokeWidth="1.75" />
      </svg>
    ),
  },
  {
    id: "manufacturing",
    label: "Manufacturing",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 20V10l5 3V10l5 3V6h6v14H4Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "services",
    label: "Professional Services",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect
          x="5"
          y="7"
          width="14"
          height="11"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path
          d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7"
          stroke="currentColor"
          strokeWidth="1.75"
        />
      </svg>
    ),
  },
  {
    id: "wholesale",
    label: "Wholesale & Supply",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 20V9l8-5 8 5v11H4Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M10 20v-6h4v6"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
] as const;

type SetupData = {
  businessName: string;
  city: string;
  industry: string;
  plan: "trial" | "basic" | "premium";
};

function StepShell({
  step,
  completedThrough,
  children,
  footer,
  trialBadge,
}: {
  step: number;
  completedThrough: number;
  children: ReactNode;
  footer?: ReactNode;
  trialBadge?: boolean;
}) {
  return (
    <div className="flex min-h-full min-w-0 flex-1 bg-background">
      <aside className="hidden w-[260px] shrink-0 flex-col border-r border-border bg-surface-elevated px-5 py-6 xl:flex xl:w-[280px]">
        <Link href="/" className="mb-8 flex min-w-0 items-center gap-3">
          <LogoMark />
          <span className="flex min-w-0 flex-col leading-none">
            <span className="font-display text-[15px] font-bold tracking-wide text-on-background uppercase">
              Pak Citizen
            </span>
            <span className="mt-0.5 text-[11px] font-semibold tracking-[0.08em] text-primary-dark uppercase">
              Business
            </span>
          </span>
        </Link>

        <ol className="space-y-1.5">
          {STEPS.map((label, index) => {
            const done = index < completedThrough;
            const active = index === step;
            return (
              <li key={label}>
                <div
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 ${
                    active ? "bg-tertiary" : ""
                  }`}
                >
                  <span
                    className={`flex size-7 items-center justify-center rounded-full text-label-sm ${
                      done
                        ? "bg-success-container text-success"
                        : active
                          ? "border-2 border-primary-dark text-primary-dark"
                          : "bg-surface text-muted"
                    }`}
                  >
                    {done ? (
                      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden>
                        <path
                          d="M3.5 8.2l3 3 6-6.5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : (
                      index + 1
                    )}
                  </span>
                  <span
                    className={`text-title-md ${
                      active || done ? "text-on-surface-elevated" : "text-muted"
                    }`}
                  >
                    {label}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-auto">
          {trialBadge ? (
            <div className="rounded-full bg-secondary px-4 py-2.5 text-center text-label-sm text-primary">
              15-Day Free Trial Active. Valid until 25 Dec 2026 · PKR Billing.
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-surface p-4">
              <p className="text-title-md text-on-surface">Need help setting up?</p>
              <p className="mt-1 text-body-sm text-muted">
                Our onboarding team is online 9 am – 9 pm PKT.
              </p>
            </div>
          )}
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="border-b border-border px-4 py-3 sm:px-6 xl:hidden">
          <div className="mb-2 flex items-center justify-between gap-3">
            <Link href="/" className="flex min-w-0 items-center gap-2">
              <LogoMark className="size-8 shrink-0" />
              <span className="truncate font-display text-[13px] font-bold tracking-wide text-on-background uppercase">
                Pak Citizen
              </span>
            </Link>
            <p className="shrink-0 text-label-md text-muted">
              {step + 1}/{STEPS.length}
            </p>
          </div>
          <p className="text-title-md text-on-background">{STEPS[step]}</p>
          <div className="mt-3 flex gap-1">
            {STEPS.map((label, index) => (
              <span
                key={label}
                className={`h-1 min-w-0 flex-1 rounded-full ${
                  index <= step ? "bg-primary" : "bg-border"
                }`}
                aria-hidden
              />
            ))}
          </div>
        </div>
        <div className="min-w-0 flex-1 overflow-auto px-4 py-5 sm:px-6 sm:py-6 md:px-8 lg:px-10 lg:py-8">
          {children}
        </div>
        {footer}
      </div>
    </div>
  );
}

function NavFooter({
  onBack,
  onContinue,
  continueLabel = "Continue",
  disableContinue = false,
  hideBack = false,
}: {
  onBack?: () => void;
  onContinue: () => void;
  continueLabel?: string;
  disableContinue?: boolean;
  hideBack?: boolean;
}) {
  return (
    <div className="flex flex-col-reverse gap-2.5 border-t border-border bg-surface-elevated px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-6 sm:py-4 md:px-8 lg:px-10">
      {hideBack ? (
        <span className="hidden sm:block" />
      ) : (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-md border border-border bg-surface px-5 text-label-lg text-on-background transition-state hover:bg-tertiary sm:h-11 sm:w-auto"
        >
          Back
        </button>
      )}
      <button
        type="button"
        onClick={onContinue}
        disabled={disableContinue}
        className="btn-primary h-10 w-full cursor-pointer gap-2 disabled:cursor-not-allowed disabled:opacity-50 sm:h-11 sm:w-auto"
      >
        {continueLabel}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M5 12h14M13 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}

export default function SetupPage() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<SetupData>({
    businessName: "Al-Madina Super Mart",
    city: "Lahore",
    industry: "retail",
    plan: "trial",
  });

  const industryLabel = useMemo(() => {
    const found = INDUSTRIES.find((item) => item.id === data.industry);
    return found?.label ?? "Retail";
  }, [data.industry]);

  const completedThrough = step === 6 ? 6 : step;

  if (step === 6) {
    return (
      <StepShell step={6} completedThrough={6} trialBadge>
        <div className="relative mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center">
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            aria-hidden
          >
            {Array.from({ length: 18 }).map((_, i) => (
              <span
                key={i}
                className="absolute rounded-full"
                style={{
                  width: i % 3 === 0 ? 8 : 4,
                  height: i % 3 === 0 ? 8 : 4,
                  left: `${(i * 17) % 100}%`,
                  top: `${(i * 23) % 45}%`,
                  background:
                    i % 2 === 0 ? "var(--primary)" : "var(--secondary)",
                  opacity: 0.35,
                }}
              />
            ))}
          </div>

          <div className="relative w-full min-w-0 rounded-xl border border-border bg-surface-elevated p-4 text-center shadow-float sm:p-8 md:p-10">
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-warning-container text-on-warning-container sm:size-16">
              <Icon name="hourglass_top" size={28} opticalSize={24} />
            </span>

            <p className="mt-4 text-label-md tracking-wide text-muted uppercase sm:mt-5">
              Awaiting approval
            </p>
            <h1 className="mt-2 font-display text-[24px] leading-tight font-bold tracking-tight text-on-surface-elevated sm:text-[32px] md:text-[36px]">
              Approval request sent
            </h1>
            <p className="mx-auto mt-2 max-w-md text-body-sm text-muted sm:mt-3 sm:text-body-lg">
              We&apos;re reviewing {data.businessName}. Your {industryLabel}{" "}
              workspace request has been sent — we&apos;ll notify you once
              it&apos;s approved.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:mt-7 sm:grid-cols-3 sm:gap-3">
              <div className="rounded-lg bg-surface p-3.5 text-left sm:p-4">
                <p className="text-label-md text-muted">Industry</p>
                <p className="mt-1 text-title-md text-on-surface sm:text-title-lg">
                  {industryLabel} &amp; POS
                </p>
              </div>
              <div className="rounded-lg bg-warning-container p-3.5 text-left sm:p-4">
                <p className="text-label-md text-on-warning-container">Status</p>
                <p className="mt-1 text-title-md text-on-warning-container sm:text-title-lg">
                  Pending approval
                </p>
              </div>
              <div className="rounded-lg bg-surface p-3.5 text-left sm:p-4">
                <p className="text-label-md text-muted">Currency</p>
                <p className="mt-1 text-title-md text-on-surface sm:text-title-lg">PKR (Rs)</p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:justify-center sm:gap-3">
              <Link
                href="/"
                className="btn-primary inline-flex h-11 items-center justify-center gap-2 px-5 sm:h-12 sm:px-6"
              >
                Back to home
                <Icon name="arrow_forward" size={16} opticalSize={20} />
              </Link>
              <Link
                href="/login"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border bg-surface px-5 text-label-lg text-on-background transition-state hover:bg-tertiary sm:h-12 sm:px-6"
              >
                <Icon name="mail" size={18} opticalSize={20} />
                Check your email
              </Link>
            </div>
          </div>
        </div>
      </StepShell>
    );
  }

  return (
    <StepShell
      step={step}
      completedThrough={completedThrough}
      footer={
        <NavFooter
          hideBack={step === 0}
          onBack={() => setStep((value) => Math.max(0, value - 1))}
          onContinue={() => setStep((value) => Math.min(6, value + 1))}
          disableContinue={step === 1 && !data.industry}
        />
      }
    >
      {step === 0 ? (
        <div className="mx-auto w-full min-w-0 max-w-2xl">
          <h1 className="font-display text-[24px] leading-tight font-bold tracking-tight text-on-background sm:text-headline-lg md:text-display-md">
            Tell us about your business
          </h1>
          <p className="mt-1.5 text-body-sm text-muted sm:mt-2 sm:text-body-lg">
            We&apos;ll use this to name your isolated workspace and PKR ledger.
          </p>
          <div className="mt-6 space-y-3.5 sm:mt-8 sm:space-y-4">
            <div>
              <label className="mb-1.5 block text-label-md sm:mb-2" htmlFor="business-name">
                Business name
              </label>
              <input
                id="business-name"
                className="input-field"
                value={data.businessName}
                onChange={(event) =>
                  setData((prev) => ({
                    ...prev,
                    businessName: event.target.value,
                  }))
                }
              />
            </div>
            <div>
              <label className="mb-1.5 block text-label-md sm:mb-2" htmlFor="city">
                Primary city
              </label>
              <input
                id="city"
                className="input-field"
                value={data.city}
                onChange={(event) =>
                  setData((prev) => ({ ...prev, city: event.target.value }))
                }
              />
            </div>
          </div>
        </div>
      ) : null}

      {step === 1 ? (
        <div className="mx-auto w-full min-w-0 max-w-4xl">
          <h1 className="font-display text-[24px] leading-tight font-bold tracking-tight text-on-background sm:text-headline-lg md:text-display-md">
            Choose your primary industry
          </h1>
          <p className="mt-1.5 max-w-2xl text-body-sm text-muted sm:mt-2 sm:text-body-lg">
            We&apos;ll pre-configure your POS, inventory units, and reports for
            your business type.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-8 sm:grid-cols-3 sm:gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4">
            {INDUSTRIES.map((industry) => {
              const selected = data.industry === industry.id;
              return (
                <button
                  key={industry.id}
                  type="button"
                  onClick={() =>
                    setData((prev) => ({ ...prev, industry: industry.id }))
                  }
                  className={`min-w-0 rounded-xl border p-3 text-left transition-state sm:p-4 ${
                    selected
                      ? "border-primary bg-tertiary shadow-float"
                      : "border-border bg-surface-elevated hover:border-primary-90 hover:bg-primary-95"
                  }`}
                >
                  <span
                    className={`mb-2 flex size-8 items-center justify-center rounded-full sm:mb-3 sm:size-10 ${
                      selected
                        ? "bg-primary-dark text-on-primary-dark"
                        : "bg-tertiary text-primary-dark"
                    }`}
                  >
                    {industry.icon}
                  </span>
                  <span className="block text-[13px] leading-snug font-semibold text-on-surface-elevated sm:text-title-md">
                    {industry.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="mx-auto w-full min-w-0 max-w-2xl">
          <h1 className="font-display text-[24px] leading-tight font-bold tracking-tight text-on-background sm:text-headline-lg md:text-display-md">
            Confirm your plan
          </h1>
          <p className="mt-1.5 text-body-sm text-muted sm:mt-2 sm:text-body-lg">
            Start with a 15-day Premium trial. Upgrade later in PKR—no card
            needed now.
          </p>
          <div className="mt-5 space-y-2.5 sm:mt-8 sm:space-y-3">
            {(
              [
                {
                  id: "trial" as const,
                  title: "15-Day Free Trial",
                  detail: "Full Premium access · No credit card",
                },
                {
                  id: "basic" as const,
                  title: "Basic",
                  detail: "Rs 2,500 / month after trial",
                },
                {
                  id: "premium" as const,
                  title: "Premium",
                  detail: "Rs 5,000 / month after trial",
                },
              ] as const
            ).map((plan) => (
              <button
                key={plan.id}
                type="button"
                onClick={() => setData((prev) => ({ ...prev, plan: plan.id }))}
                className={`flex w-full min-w-0 items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-state sm:p-5 ${
                  data.plan === plan.id
                    ? "border-primary bg-tertiary"
                    : "border-border bg-surface-elevated"
                }`}
              >
                <div className="min-w-0">
                  <p className="text-title-md text-on-surface-elevated sm:text-title-lg">
                    {plan.title}
                  </p>
                  <p className="mt-0.5 text-body-sm text-muted sm:mt-1 sm:text-body-md">
                    {plan.detail}
                  </p>
                </div>
                <span
                  className={`size-5 shrink-0 rounded-full border-2 ${
                    data.plan === plan.id
                      ? "border-primary-dark bg-primary-dark"
                      : "border-border"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="mx-auto w-full min-w-0 max-w-2xl">
          <h1 className="font-display text-[24px] leading-tight font-bold tracking-tight text-on-background sm:text-headline-lg md:text-display-md">
            Set your preferences
          </h1>
          <p className="mt-1.5 text-body-sm text-muted sm:mt-2 sm:text-body-lg">
            Currency stays PKR. Choose defaults for receipts and stock units.
          </p>
          <div className="mt-5 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4">
            <div className="rounded-xl border border-border bg-surface-elevated p-4 sm:p-5">
              <p className="text-title-md text-on-surface-elevated">Currency</p>
              <p className="mt-2 font-display text-headline-sm tabular-pkr">
                PKR (Rs)
              </p>
            </div>
            <div className="rounded-xl border border-border bg-surface-elevated p-4 sm:p-5">
              <p className="text-title-md text-on-surface-elevated">
                Receipt language
              </p>
              <p className="mt-2 text-body-md text-muted sm:text-body-lg">English + Urdu</p>
            </div>
          </div>
        </div>
      ) : null}

      {step === 4 ? (
        <div className="mx-auto w-full min-w-0 max-w-2xl">
          <h1 className="font-display text-[24px] leading-tight font-bold tracking-tight text-on-background sm:text-headline-lg md:text-display-md">
            Add starter products
          </h1>
          <p className="mt-1.5 text-body-sm text-muted sm:mt-2 sm:text-body-lg">
            You can skip and import later from Excel or scan barcodes in POS.
          </p>
          <div className="mt-5 rounded-xl border border-dashed border-border bg-surface p-5 text-center sm:mt-8 sm:p-8">
            <p className="text-title-md text-on-surface sm:text-title-lg">
              Sample catalog ready for {industryLabel}
            </p>
            <p className="mt-2 text-body-sm text-muted sm:text-body-md">
              We&apos;ll preload common SKUs so you can start billing on day one.
            </p>
          </div>
        </div>
      ) : null}

      {step === 5 ? (
        <div className="mx-auto w-full min-w-0 max-w-2xl">
          <h1 className="font-display text-[24px] leading-tight font-bold tracking-tight text-on-background sm:text-headline-lg md:text-display-md">
            Invite your team
          </h1>
          <p className="mt-1.5 text-body-sm text-muted sm:mt-2 sm:text-body-lg">
            Premium includes 7 users. Invite cashiers and managers now or later.
          </p>
          <div className="mt-5 space-y-3 sm:mt-8">
            <input
              className="input-field"
              placeholder="cashier@almadinatraders.pk"
              type="email"
            />
            <input
              className="input-field"
              placeholder="manager@almadinatraders.pk"
              type="email"
            />
          </div>
        </div>
      ) : null}
    </StepShell>
  );
}
