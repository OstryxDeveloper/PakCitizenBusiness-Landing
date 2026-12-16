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
    <div className="flex min-h-full flex-1 flex-col bg-background">
      <header className="flex items-center justify-between gap-3 px-4 py-4 sm:px-10 sm:py-5">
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

        <div className="flex items-center gap-3">
          <span className="hidden text-body-md text-muted sm:inline">
            Already registered?
          </span>
          <Link
            href="/login"
            className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-surface-elevated px-4 text-label-md text-on-background transition-state hover:bg-tertiary"
          >
            Login
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-6 sm:px-10 sm:py-12">
        <div className="w-full max-w-lg rounded-xl border border-border bg-surface-elevated p-5 shadow-float sm:p-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-tertiary px-3.5 py-1.5 text-label-md text-on-tertiary">
            <span className="size-2 rounded-full bg-primary" aria-hidden />
            15-Day Free Trial — No Card Needed
          </span>

          <h1 className="mt-5 font-display text-[28px] leading-tight font-bold tracking-tight text-on-surface-elevated sm:text-[32px]">
            Create your business account
          </h1>
          <p className="mt-2 text-body-lg text-muted">
            Set up your owner profile to unlock all modules in PKR.
          </p>

          <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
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
                <span className="pointer-events-none absolute top-[calc(50%+3px)] left-3.5 -translate-y-1/2 text-muted">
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
                <span className="pointer-events-none absolute top-[calc(50%+3px)] left-3.5 -translate-y-1/2 text-muted">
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

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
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
              <div>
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

            <button type="submit" className="btn-primary mt-2 h-12 w-full gap-2">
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

      <footer className="px-6 py-5 text-center text-body-sm text-muted sm:px-10">
        © PAK CITIZEN BUSINESS · Built for Pakistan
      </footer>
    </div>
  );
}
