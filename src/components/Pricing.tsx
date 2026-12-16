"use client";

import Link from "next/link";
import { useState } from "react";

type Billing = "monthly" | "yearly";

const PLANS = {
  monthly: {
    basic: { amount: "2,500", period: "/month" },
    premium: { amount: "5,000", period: "/month" },
  },
  yearly: {
    basic: { amount: "25,000", period: "/year" },
    premium: { amount: "50,000", period: "/year" },
  },
} as const;

function CheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className="mt-0.5 shrink-0 text-success"
      aria-hidden
    >
      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M4.5 8.2l2.2 2.2 4.8-4.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Pricing() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const prices = PLANS[billing];

  return (
    <section id="pricing" className="bg-background">
      <div className="mx-auto w-full max-w-content px-page py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-headline-lg text-on-background sm:text-display-md">
            Simple, transparent PKR pricing
          </h2>
          <p className="mt-3 text-body-lg text-muted">
            Start with 15 days free. Upgrade when your business is ready—no
            hidden fees or USD exchange surprises.
          </p>

          <div
            className="mt-6 inline-flex rounded-full bg-surface p-1"
            role="group"
            aria-label="Billing period"
          >
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`cursor-pointer rounded-full px-5 py-2 text-label-lg transition-state ${
                billing === "monthly"
                  ? "bg-secondary text-on-secondary"
                  : "text-muted hover:text-on-background"
              }`}
              aria-pressed={billing === "monthly"}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling("yearly")}
              className={`cursor-pointer rounded-full px-5 py-2 text-label-lg transition-state ${
                billing === "yearly"
                  ? "bg-secondary text-on-secondary"
                  : "text-muted hover:text-on-background"
              }`}
              aria-pressed={billing === "yearly"}
            >
              Yearly
            </button>
          </div>
        </div>

        <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-3 lg:gap-5">
          {/* Free Trial */}
          <article className="flex flex-col rounded-xl border border-border bg-surface p-6 sm:p-7">
            <h3 className="text-headline-sm text-on-surface">Free Trial</h3>
            <p className="mt-1 text-body-md text-muted">
              Explore the complete platform risk-free
            </p>
            <p className="mt-6 font-display text-[40px] leading-none font-bold tracking-tight text-on-surface tabular-pkr">
              Rs 0{" "}
              <span className="text-body-md font-sans font-normal text-muted">
                / 15 days
              </span>
            </p>
            <ul className="mt-6 flex-1 space-y-3">
              {[
                "All features unlocked for 15 days",
                "Industry-specific workspace setup",
                "No credit card required",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-body-md text-on-surface"
                >
                  <CheckIcon />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/trial"
              className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-md border border-secondary bg-surface-elevated text-label-lg text-on-background transition-state hover:bg-tertiary"
            >
              Start Free Trial
            </Link>
          </article>

          {/* Basic */}
          <article className="flex flex-col rounded-xl border border-border bg-surface-elevated p-6 sm:p-7">
            <h3 className="text-headline-sm text-on-surface-elevated">Basic</h3>
            <p className="mt-1 text-body-md text-muted">
              Essential POS and stock control for single-shop owners
            </p>
            <p className="mt-6 font-display text-[40px] leading-none font-bold tracking-tight text-on-surface-elevated tabular-pkr">
              Rs {prices.basic.amount}{" "}
              <span className="text-body-md font-sans font-normal text-muted">
                {prices.basic.period}
              </span>
            </p>
            <ul className="mt-6 flex-1 space-y-3">
              {[
                "POS billing & thermal receipts",
                "Inventory Management & alerts",
                "Bills History & returns",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-body-md text-on-surface-elevated"
                >
                  <CheckIcon />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/trial?plan=basic"
              className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-md bg-primary text-label-lg text-white transition-state hover:opacity-90"
            >
              Choose Basic
            </Link>
          </article>

          {/* Premium */}
          <article className="relative flex flex-col rounded-xl border-2 border-primary bg-surface-elevated p-6 shadow-float sm:p-7">
            <span className="absolute top-5 right-5 rounded-full bg-primary px-3 py-1 text-label-sm text-white">
              Most Popular
            </span>
            <h3 className="text-headline-sm text-on-surface-elevated">
              Premium
            </h3>
            <p className="mt-1 text-body-md text-muted">
              Full suite for growing multi-user teams
            </p>
            <p className="mt-6 font-display text-[40px] leading-none font-bold tracking-tight text-on-surface-elevated tabular-pkr">
              Rs {prices.premium.amount}{" "}
              <span className="text-body-md font-sans font-normal text-muted">
                {prices.premium.period}
              </span>
            </p>
            <ul className="mt-6 flex-1 space-y-3">
              {[
                "Everything in Basic",
                "Mobile App & Owner Portal",
                "7 users included, add more anytime.",
                "Customer & Supplier Management",
                "Sales Reports, Payables & Receivables",
                "Dashboard Analytics & industry modules",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-body-md text-on-surface-elevated"
                >
                  <CheckIcon />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/trial?plan=premium"
              className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-md bg-secondary text-label-lg text-on-secondary transition-state hover:bg-secondary-20"
            >
              Choose Premium
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
