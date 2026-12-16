"use client";

import { useState } from "react";
import Icon from "@/components/Icon";

const FAQS = [
  {
    question: "What is included in the 15-day free trial?",
    answer:
      "You get full access to every Premium module—POS, inventory, customer & supplier ledgers, analytics, mobile app, and industry tools—with no credit card required.",
  },
  {
    question: "Can I switch between Basic and Premium plans later?",
    answer:
      "Yes. Upgrade or downgrade anytime from your owner portal. Changes apply on your next PKR billing cycle, and unused Premium days are credited fairly.",
  },
  {
    question: "How is my business data kept safe?",
    answer:
      "Each business runs in an isolated tenant workspace with encrypted backups, role-based access, and a full audit trail for invoices, stock changes, and cash drawer closes.",
  },
  {
    question: "How many team members can I add?",
    answer:
      "Premium includes 7 users (including the owner). Add extra seats individually or in discounted packs of 5, 10, or 20—owners or team members can pay.",
  },
  {
    question: "Which industries are supported?",
    answer:
      "Restaurant, education, hotel, healthcare, cleaning, construction, logistics, salon, manufacturing, professional services, and more—with modules tailored to each vertical.",
  },
  {
    question: "What payment methods do you accept in Pakistan?",
    answer:
      "Pay in PKR via bank transfer, card, and local wallets where available. Billing stays in Pakistani Rupees—no USD conversion surprises.",
  },
] as const;

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-background">
      <div className="mx-auto w-full max-w-content px-page py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-headline-lg text-on-background sm:text-display-md">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-body-lg text-muted">
            Everything you need to know before starting your 15-day free trial.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-3xl space-y-3 sm:mt-10">
          {FAQS.map((item, index) => {
            const open = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div
                key={item.question}
                className="rounded-xl border border-border bg-surface-elevated"
              >
                <button
                  id={buttonId}
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(open ? -1 : index)}
                >
                  <span className="text-title-lg text-on-surface-elevated">
                    {index + 1}. {item.question}
                  </span>
                  <span
                    className={`shrink-0 transition-transform duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)] ${
                      open
                        ? "rotate-180 text-primary"
                        : "rotate-0 text-muted"
                    }`}
                    aria-hidden
                  >
                    <Icon name="expand_more" className="text-[22px]" />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="grid transition-[grid-template-rows] duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)]"
                  style={{
                    gridTemplateRows: open ? "1fr" : "0fr",
                  }}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`px-5 pb-5 text-body-md text-muted transition-opacity duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)] sm:px-6 sm:pb-6 ${
                        open ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
