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
    <div className="flex min-h-full flex-1">
      {/* Form column */}
      <section className="flex w-full flex-col bg-background lg:w-[48%]">
        <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-10 sm:py-5">
          <Link href="/" className="flex items-center gap-3">
            <LogoMark />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[15px] font-bold tracking-wide text-on-background uppercase">
                Pak Citizen
              </span>
              <span className="mt-0.5 text-[11px] font-semibold tracking-[0.08em] text-primary-dark uppercase">
                Business
              </span>
            </span>
          </Link>
          <Link
            href="/trial"
            className="text-label-md text-primary-dark transition-state hover:opacity-80"
          >
            Start 15-day free trial
          </Link>
        </div>

        <div className="flex flex-1 flex-col justify-center px-4 py-8 sm:px-10 lg:px-14">
          <div className="mx-auto w-full max-w-md">
            <h1 className="font-display text-[32px] leading-tight font-bold tracking-tight text-on-background sm:text-[40px]">
              Welcome back
            </h1>
            <p className="mt-2 text-body-lg text-muted">
              Sign in to manage your POS, inventory, and PKR ledger.
            </p>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-2 block text-label-md text-on-background"
                >
                  Email or mobile number
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute top-[calc(50%+4px)] left-3.5 -translate-y-1/2 text-muted">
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
                <div className="mb-2 flex items-center justify-between gap-3">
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
                  <span className="pointer-events-none absolute top-[calc(50%+4px)] left-3.5 -translate-y-1/2 text-muted">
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
                    className="absolute top-[calc(50%+3px)] right-3 -translate-y-1/2 text-muted transition-state hover:text-on-background"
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

              <label className="flex cursor-pointer items-center gap-3">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={keepSignedIn}
                  onClick={() => setKeepSignedIn((value) => !value)}
                  className={`flex size-5 shrink-0 items-center justify-center rounded-full transition-state ${
                    keepSignedIn
                      ? "bg-primary text-white"
                      : "border border-border bg-surface-elevated"
                  }`}
                >
                  {keepSignedIn ? (
                    <Icon name="check" size={16} opticalSize={20} weight={700} />
                  ) : null}
                </button>
                <span className="text-body-md text-on-background">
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

              <button type="submit" className="btn-primary h-12 w-full gap-2">
                Sign in to workspace
                <Icon name="arrow_forward" className="text-[18px]" />
              </button>
            </form>

            <p className="mt-6 text-center text-body-md text-muted">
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

        <div className="flex flex-col gap-2 px-6 py-5 text-body-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p>© PAK CITIZEN BUSINESS</p>
          <p>PKR Billing · Isolated Tenant Security</p>
        </div>
      </section>

      {/* Marketing panel */}
      <aside className="hidden flex-1 flex-col justify-center bg-surface px-10 py-12 lg:flex xl:px-16">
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

          <div className="mt-6 rounded-xl border border-primary-dark/40 bg-tertiary p-5 shadow-float sm:p-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-label-md text-on-tertiary shadow-sm">
              <span className="size-2 rounded-full bg-primary" aria-hidden />
              One Platform. Every Business.
            </span>
            <h2 className="mt-4 text-headline-md text-on-tertiary">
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
