"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type KeyboardEvent,
} from "react";
import Icon from "@/components/Icon";
import LogoMark from "@/components/LogoMark";

const CODE_LENGTH = 6;

export default function VerifyPage() {
  const router = useRouter();
  const [digits, setDigits] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const [seconds, setSeconds] = useState(45);
  const [email, setEmail] = useState("bilal@almadinatraders.pk");
  const [phone, setPhone] = useState("+92 300 4567890");
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    const storedEmail = sessionStorage.getItem("pcb_email");
    const storedPhone = sessionStorage.getItem("pcb_phone");
    if (storedEmail) setEmail(storedEmail);
    if (storedPhone) setPhone(storedPhone);
  }, []);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = window.setInterval(() => {
      setSeconds((value) => value - 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [seconds]);

  function focusIndex(index: number) {
    inputsRef.current[index]?.focus();
  }

  function updateDigit(index: number, value: string) {
    const char = value.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[index] = char;
    setDigits(next);
    if (char && index < CODE_LENGTH - 1) focusIndex(index + 1);
  }

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      focusIndex(index - 1);
    }
    if (event.key === "ArrowLeft" && index > 0) focusIndex(index - 1);
    if (event.key === "ArrowRight" && index < CODE_LENGTH - 1) focusIndex(index + 1);
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, CODE_LENGTH);
    if (!pasted) return;
    const next = Array(CODE_LENGTH).fill("");
    pasted.split("").forEach((char, i) => {
      next[i] = char;
    });
    setDigits(next);
    focusIndex(Math.min(pasted.length, CODE_LENGTH - 1));
  }

  function handleResend() {
    if (seconds > 0) return;
    setSeconds(45);
    setDigits(Array(CODE_LENGTH).fill(""));
    focusIndex(0);
  }

  function handleVerify() {
    if (digits.join("").length < CODE_LENGTH) return;
    router.push("/setup");
  }

  const timerLabel =
    seconds > 0
      ? `Resend code (0:${String(seconds).padStart(2, "0")})`
      : "Resend code";

  return (
    <div className="flex min-h-full flex-1 flex-col bg-background">
      <header className="flex items-center justify-between px-6 py-5 sm:px-10">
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
          className="inline-flex items-center gap-2 text-body-md text-muted transition-state hover:text-on-background"
        >
          <Icon name="arrow_back" className="text-[18px]" />
          Back to registration
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-6 py-8 sm:px-10">
        <div className="w-full max-w-md rounded-xl border border-border bg-surface-elevated p-6 text-center shadow-float sm:p-8">
          <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-tertiary text-primary">
            <Icon name="mark_email_read" className="text-[28px]" />
          </span>

          <h1 className="mt-5 font-display text-[28px] leading-tight font-bold tracking-tight text-on-surface-elevated">
            Verify your account
          </h1>
          <p className="mt-3 text-body-md text-muted">
            We sent a 6-digit verification code to{" "}
            <span className="font-semibold text-on-surface-elevated">{email}</span>{" "}
            and{" "}
            <span className="font-semibold text-on-surface-elevated">{phone}</span>.
          </p>

          <div className="mt-7 flex justify-center gap-2 sm:gap-3">
            {digits.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  inputsRef.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? "one-time-code" : "off"}
                maxLength={1}
                value={digit}
                aria-label={`Digit ${index + 1}`}
                onChange={(event) => updateDigit(index, event.target.value)}
                onKeyDown={(event) => handleKeyDown(index, event)}
                onPaste={handlePaste}
                className={`size-11 rounded-md border bg-surface text-center font-display text-headline-sm text-on-surface outline-none transition-state sm:size-12 ${
                  digit
                    ? "border-primary ring-2 ring-primary-90"
                    : "border-border focus:border-primary focus:ring-2 focus:ring-primary-90"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleVerify}
            disabled={digits.join("").length < CODE_LENGTH}
            className="btn-primary mt-7 h-12 w-full gap-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Verify &amp; start setup
            <Icon name="arrow_forward" className="text-[18px]" />
          </button>

          <div className="mt-5 flex items-center justify-between gap-3 text-body-sm">
            <span className="text-muted">Didn&apos;t receive it?</span>
            <button
              type="button"
              onClick={handleResend}
              disabled={seconds > 0}
              className={`font-semibold transition-state ${
                seconds > 0
                  ? "cursor-default text-primary-dark"
                  : "text-primary-dark hover:opacity-80"
              }`}
            >
              {timerLabel}
            </button>
          </div>
        </div>
      </main>

      <footer className="px-6 py-5 text-center text-body-sm text-muted sm:px-10">
        © PAK CITIZEN BUSINESS · Isolated Tenant Verification
      </footer>
    </div>
  );
}
