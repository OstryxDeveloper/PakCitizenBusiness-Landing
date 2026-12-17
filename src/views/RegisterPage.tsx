"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import Icon from "@/components/Icon";
import LogoMark from "@/components/LogoMark";

export default function RegisterPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "");
    const phone = String(form.get("phone") ?? "");
    sessionStorage.setItem("pcb_email", email);
    sessionStorage.setItem("pcb_phone", phone);
    setError("");
    router.push("/verify");
  }

  return (
    <div className="flex min-h-full min-w-0 flex-1 flex-col bg-background">
      <header className="flex items-center justify-between gap-3 px-4 py-4 sm:px-8 sm:py-5 md:px-10">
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

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <span className="hidden text-body-md text-muted md:inline">
            Already registered?
          </span>
          <Link
            href="/login"
            className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-surface-elevated px-3.5 text-label-md text-on-background transition-state hover:bg-tertiary sm:px-4"
          >
            Login
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-start justify-center px-4 py-5 sm:items-center sm:px-8 sm:py-10 md:px-10 md:py-12">
        <div className="w-full min-w-0 max-w-lg rounded-xl border border-border bg-surface-elevated p-4 shadow-float sm:p-6 md:p-8">
          <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full bg-tertiary px-3 py-1.5 text-label-md text-on-tertiary sm:px-3.5">
            <span className="size-2 shrink-0 rounded-full bg-primary" aria-hidden />
            <span className="min-w-0">15-Day Free Trial — No Card Needed</span>
          </span>

          <h1 className="mt-3.5 font-display text-[22px] leading-tight font-bold tracking-tight text-on-surface-elevated sm:mt-5 sm:text-[32px]">
            Create your business account
          </h1>
          <p className="mt-1.5 text-body-sm text-muted sm:mt-2 sm:text-body-lg">
            Set up your owner profile to unlock all modules in PKR.
          </p>

          <form className="mt-5 space-y-3.5 sm:mt-7 sm:space-y-4" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="owner-name"
                className="mb-2 block text-label-md text-on-surface-elevated"
              >
                Owner name
              </label>
              <input
                id="owner-name"
                name="ownerName"
                type="text"
                autoComplete="name"
                placeholder="e.g. Muhammad Bilal Qureshi"
                className="input-field bg-surface"
                required
              />
            </div>

            <div>
              <label
                htmlFor="business-email"
                className="mb-2 block text-label-md text-on-surface-elevated"
              >
                Business email
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted">
                  <Icon name="mail" size={20} opticalSize={20} />
                </span>
                <input
                  id="business-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="bilal@almadinatraders.pk"
                  className="input-field bg-surface pl-11"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-label-md text-on-surface-elevated"
              >
                Phone number (Pakistan)
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted">
                  <Icon name="call" size={20} opticalSize={20} />
                </span>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  placeholder="03004567890"
                  className="input-field bg-surface pl-11"
                  value={phone}
                  onChange={(event) =>
                    setPhone(event.target.value.replace(/\D/g, ""))
                  }
                  onKeyDown={(event) => {
                    if (
                      event.key.length === 1 &&
                      !/[0-9]/.test(event.key) &&
                      !event.ctrlKey &&
                      !event.metaKey
                    ) {
                      event.preventDefault();
                    }
                  }}
                  pattern="[0-9]+"
                  required
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="min-w-0">
                <label
                  htmlFor="password"
                  className="mb-2 block text-label-md text-on-surface-elevated"
                >
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Min. 8 characters"
                  className="input-field bg-surface"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  minLength={8}
                  required
                />
              </div>
              <div className="min-w-0">
                <label
                  htmlFor="confirm-password"
                  className="mb-2 block text-label-md text-on-surface-elevated"
                >
                  Confirm password
                </label>
                <input
                  id="confirm-password"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Re-enter password"
                  className="input-field bg-surface"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  minLength={8}
                  required
                />
              </div>
            </div>

            {error ? (
              <p className="rounded-md bg-danger-container px-3 py-2 text-body-sm text-on-danger-container">
                {error}
              </p>
            ) : null}

            <button type="submit" className="btn-primary mt-1.5 h-11 w-full gap-2 sm:mt-2 sm:h-12">
              Continue to verification
              <Icon name="arrow_forward" className="text-[18px]" />
            </button>
          </form>

          <p className="mt-5 text-center text-body-sm text-muted">
            By registering, you agree to our{" "}
            <Link href="/terms" className="underline underline-offset-2 hover:text-on-background">
              Terms of Service
            </Link>{" "}
            and isolated tenant{" "}
            <Link
              href="/privacy"
              className="underline underline-offset-2 hover:text-on-background"
            >
              Data Privacy Policy
            </Link>
            .
          </p>
        </div>
      </main>

      <footer className="px-4 py-4 text-center text-body-sm text-muted sm:px-8 md:px-10">
        © PAK CITIZEN BUSINESS · Built for Pakistan
      </footer>
    </div>
  );
}
