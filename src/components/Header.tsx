"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import LogoMark from "@/components/LogoMark";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Industries", href: "#industries" },
  { label: "Pricing", href: "#pricing" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
] as const;

const MENU_MS = 320;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [height, setHeight] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  useLayoutEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    if (open) {
      wasOpenRef.current = true;
      setHeight(el.scrollHeight);
      return;
    }

    // Initial mount — stay collapsed without animating
    if (!wasOpenRef.current) {
      setHeight(0);
      return;
    }

    // Lock height, then collapse next frame so the close transition runs
    setHeight(el.scrollHeight);
    let frame2 = 0;
    const frame1 = requestAnimationFrame(() => {
      frame2 = requestAnimationFrame(() => {
        setHeight(0);
        wasOpenRef.current = false;
      });
    });
    return () => {
      cancelAnimationFrame(frame1);
      cancelAnimationFrame(frame2);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!open) return;
    const el = panelRef.current;
    if (!el) return;

    const sync = () => setHeight(el.scrollHeight);
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    return () => observer.disconnect();
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="relative z-20 mx-auto flex h-16 w-full max-w-content items-center justify-between gap-3 px-page sm:h-[72px] sm:gap-4">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 transition-state hover:opacity-90 sm:gap-3"
          onClick={() => setOpen(false)}
        >
          <LogoMark className="size-9 sm:size-10" />
          <span className="flex min-w-0 flex-col leading-none">
            <span className="font-display text-[14px] font-bold tracking-wide text-on-background uppercase sm:text-headline-sm">
              Pak Citizen
            </span>
            <span className="mt-0.5 text-[10px] font-semibold tracking-widest text-primary-dark uppercase sm:text-label-sm">
              Business
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 xl:gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-body-md font-medium text-muted transition-state hover:text-on-background"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/login"
            className="inline-flex h-10 items-center justify-center rounded-md bg-surface-variant px-4 text-label-lg text-on-surface-variant transition-state hover:bg-secondary-90"
          >
            Login
          </Link>
          <Link
            href="/trial"
            className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-label-lg text-white transition-state hover:opacity-90"
          >
            Start 15–Day Free Trial
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-border text-on-background lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? "close" : "menu"} className="text-[22px]" />
        </button>
      </div>

      <button
        type="button"
        className={`fixed inset-0 z-10 cursor-default bg-secondary/25 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        style={{
          transition: open
            ? `opacity ${MENU_MS}ms cubic-bezier(0.2, 0, 0, 1)`
            : `opacity ${MENU_MS}ms cubic-bezier(0.3, 0, 1, 1)`,
        }}
        aria-label="Close menu"
        aria-hidden={!open}
        tabIndex={-1}
        onClick={() => setOpen(false)}
      />

      <div
        id="mobile-nav"
        className="absolute top-full right-0 left-0 z-20 overflow-hidden lg:hidden"
        style={{
          height,
          transition: open
            ? `height ${MENU_MS}ms cubic-bezier(0.2, 0, 0, 1)`
            : `height ${MENU_MS}ms cubic-bezier(0.3, 0, 1, 1)`,
        }}
        aria-hidden={!open}
      >
        <div
          ref={panelRef}
          className="border-b border-border bg-background px-page py-gutter-lg shadow-float"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                tabIndex={open ? 0 : -1}
                className="rounded-md px-3 py-2.5 text-body-md font-medium text-muted transition-state hover:bg-tertiary hover:text-on-background"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-gutter-md flex flex-col gap-2">
            <Link
              href="/login"
              tabIndex={open ? 0 : -1}
              className="inline-flex h-11 items-center justify-center rounded-md bg-surface-variant px-4 text-label-lg text-on-surface-variant"
              onClick={() => setOpen(false)}
            >
              Login
            </Link>
            <Link
              href="/trial"
              tabIndex={open ? 0 : -1}
              className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-4 text-label-lg text-white"
              onClick={() => setOpen(false)}
            >
              Start 15–Day Free Trial
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
