"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";

import Icon from "@/components/Icon";
import LogoMark from "@/components/LogoMark";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(true);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <div className="flex min-h-full min-w-0 flex-1 flex-col lg:flex-row">
      {/* Form column */}
      <section className="flex min-w-0 w-full flex-1 flex-col bg-background lg:w-[48%] lg:flex-none">
        <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-8 sm:py-5 md:px-10">
          <Link href="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <LogoMark className="size-9 shrink-0 sm:size-10" />
            <span className="flex min-w-0 flex-col leading-none">
              <span className="font-display text-[14px] font-bold tracking-wide text-on-background uppercase sm:text-[15px]">
                Pak Citizen
              </span>
              <span className="mt-0.5 text-[10px] font-semibold tracking-[0.08em] text-primary-dark uppercase sm:text-[11px]">
                Business
              </span>
            </span>
          </Link>
          <Link
            href="/trial"
            className="shrink-0 text-right text-label-md text-primary-dark transition-state hover:opacity-80"
          >
            <span className="sm:hidden">Free trial</span>
            <span className="hidden sm:inline">Start 15-day free trial</span>
          </Link>
        </div>

        <div className="flex flex-1 flex-col justify-center px-4 py-6 sm:px-8 sm:py-10 md:px-10 lg:px-14">
          <div className="mx-auto w-full min-w-0 max-w-md">
            <h1 className="font-display text-[24px] leading-tight font-bold tracking-tight text-on-background sm:text-[36px] lg:text-[40px]">
              Welcome back
            </h1>
            <p className="mt-1.5 text-body-sm text-muted sm:mt-2 sm:text-body-lg">
              Sign in to manage your POS, inventory, and PKR ledger.
            </p>

            <form className="mt-5 space-y-4 sm:mt-8 sm:space-y-5" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-2 block text-label-md text-on-background"
                >
                  Email or mobile number
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted">
                    <Icon name="mail" size={20} opticalSize={20} />
                  </span>
                  <input
                    id="login-email"
                    name="email"
                    type="text"
                    autoComplete="username"
                    placeholder="owner@lahoremart.pk"
                    className="input-field pl-11"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <label
                    htmlFor="login-password"
                    className="text-label-md text-on-background"
                  >
                    Password
                  </label>
                  <Link
                    href="/forgot-password"
                    className="text-label-md text-primary-dark transition-state hover:opacity-80"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted">
                    <Icon name="lock" size={20} opticalSize={20} />
                  </span>
                  <input
                    id="login-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    className="input-field pr-11 pl-11"
                    required
                  />
                  <button
                    type="button"
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-muted transition-state hover:text-on-background"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((value) => !value)}
                  >
                    <Icon
                      name={showPassword ? "visibility_off" : "visibility"}
                      size={18}
                      opticalSize={20}
                    />
                  </button>
                </div>
              </div>

              <label className="flex cursor-pointer items-start gap-3 sm:items-center">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={keepSignedIn}
                  onClick={() => setKeepSignedIn((value) => !value)}
                  className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full transition-state sm:mt-0 ${
                    keepSignedIn
                      ? "bg-primary text-white"
                      : "border border-border bg-surface-elevated"
                  }`}
                >
                  {keepSignedIn ? (
                    <Icon name="check" size={16} opticalSize={20} weight={700} />
                  ) : null}
                </button>
                <span className="min-w-0 text-body-md text-on-background">
                  Keep this terminal signed in for 14 days
                </span>
                <input
                  type="checkbox"
                  name="keepSignedIn"
                  checked={keepSignedIn}
                  onChange={(event) => setKeepSignedIn(event.target.checked)}
                  className="sr-only"
                />
              </label>

              <button type="submit" className="btn-primary h-11 w-full gap-2 sm:h-12">
                Sign in to workspace
                <Icon name="arrow_forward" className="text-[18px]" />
              </button>
            </form>

            <p className="mt-5 text-center text-body-sm text-muted sm:mt-6 sm:text-body-md">
              New to PAK CITIZEN BUSINESS?{" "}
              <Link
                href="/trial"
                className="font-semibold text-primary-dark transition-state hover:opacity-80"
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-1 px-4 py-4 text-center text-body-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:text-left md:px-10">
          <p>© PAK CITIZEN BUSINESS</p>
          <p>PKR Billing · Isolated Tenant Security</p>
        </div>
      </section>

      {/* Marketing panel — tablet+ */}
      <aside className="hidden min-w-0 flex-1 flex-col justify-center bg-surface px-6 py-10 md:flex lg:px-12 xl:px-16">
        <div className="mx-auto w-full max-w-lg">
          <div className="overflow-hidden rounded-xl shadow-float">
            <Image
              src="/images/login-hero.png"
              alt="Pak Citizen Business dashboard preview"
              width={1024}
              height={1024}
              className="h-auto w-full object-cover"
              priority
            />
          </div>

          <div className="mt-5 rounded-xl border border-primary-dark/40 bg-tertiary p-4 shadow-float sm:mt-6 sm:p-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-label-md text-on-tertiary shadow-sm">
              <span className="size-2 rounded-full bg-primary" aria-hidden />
              One Platform. Every Business.
            </span>
            <h2 className="mt-3 text-headline-sm text-on-tertiary sm:mt-4 sm:text-headline-md">
              POS, Inventory &amp; Fleet Operations in PKR
            </h2>
            <p className="mt-2 text-body-md text-muted">
              Trusted by retail stores, restaurants, clinics, schools, and
              logistics teams across Karachi, Lahore, and Islamabad.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
