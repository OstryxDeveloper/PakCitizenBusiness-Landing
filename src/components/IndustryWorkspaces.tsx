"use client";

import Link from "next/link";
import { Fragment, useState, type ReactNode } from "react";

type StatTone = "surface" | "peach";

type Insight =
  | {
      kind: "donut";
      title: string;
      detail: string;
      percent: number;
    }
  | {
      kind: "bars";
      title: string;
      detail: string;
    }
  | {
      kind: "progress";
      title: string;
      detail: string;
      percent: number;
    }
  | {
      kind: "sparkline";
      title: string;
      detail: string;
    };

type Industry = {
  id: string;
  title: string;
  highlights: string[];
  workspace: string;
  subtitle: string;
  stats: [
    { label: string; value: string; tone: StatTone },
    { label: string; value: string; tone: StatTone },
  ];
  insight: Insight;
  modules: string[];
  tags: string[];
  note?: string;
  icon: ReactNode;
};

const INDUSTRIES: Industry[] = [
  {
    id: "restaurant",
    title: "Restaurant",
    highlights: ["Table management", "Kitchen display", "Recipe inventory"],
    workspace: "Restaurant Workspace",
    subtitle: "Dine-in, takeaway & kitchen sync",
    stats: [
      { label: "Today's Sales", value: "Rs 2,48,000", tone: "surface" },
      { label: "Open Orders", value: "18 Tables", tone: "peach" },
    ],
    insight: {
      kind: "bars",
      title: "Hourly Sales",
      detail: "Peak 8–10 PM",
    },
    modules: [
      "Table management & floor plan",
      "Menu & category management",
      "Order management & kitchen display",
      "Food modifiers & add-ons",
      "Recipe & ingredient inventory",
      "Delivery & takeaway orders",
      "Reservations & kitchen printing",
      "Staff scheduling",
    ],
    tags: ["Dine-in", "Takeaway", "Delivery", "KDS"],
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M7 3v7a2 2 0 0 0 2 2v9"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M7 3c0 2.5-2 3-2 5.5V10M7 3c0 2.5 2 3 2 5.5V10"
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
    title: "Education",
    highlights: ["Fee challans in PKR", "Student attendance", "Campus ledger"],
    workspace: "Education Workspace",
    subtitle: "Students, classes & fee collection",
    stats: [
      { label: "Fees Collected", value: "Rs 8,45,000", tone: "surface" },
      { label: "Students", value: "1,240", tone: "peach" },
    ],
    insight: {
      kind: "donut",
      title: "Monthly Fee Collection",
      detail: "86% paid vs 14% pending",
      percent: 86,
    },
    modules: [
      "Student records & admissions",
      "Teacher & staff management",
      "Classes, courses & timetables",
      "Attendance & examinations",
      "Results & report cards",
      "Fee management & payment records",
      "Parent & student portals",
      "Certificates & academic records",
    ],
    tags: ["Admissions", "Attendance", "Fee Challans", "Report Cards"],
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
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
    title: "Hotel",
    highlights: [
      "Room reservations",
      "Housekeeping status",
      "Guest folio billing",
    ],
    workspace: "Hotel Workspace",
    subtitle: "Rooms, guests & housekeeping",
    stats: [
      { label: "Occupancy", value: "82%", tone: "surface" },
      { label: "Check-ins Today", value: "14", tone: "peach" },
    ],
    insight: {
      kind: "donut",
      title: "Room Status Split",
      detail: "Available · Occupied · Cleaning",
      percent: 68,
    },
    modules: [
      "Room types & room inventory",
      "Availability & reservations",
      "Guest profiles & booking records",
      "Check-in & check-out",
      "Housekeeping & room status",
      "Room service & guest billing",
      "Maintenance requests",
    ],
    tags: ["Reservations", "Housekeeping", "Guest Folio", "Room Service"],
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M3 18V9a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v9"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M15 12h4a2 2 0 0 1 2 2v4M3 18h18"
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
    title: "Healthcare",
    highlights: [
      "OPD appointments",
      "Pharmacy batch stock",
      "Patient billing",
    ],
    workspace: "Healthcare Workspace",
    subtitle: "Patients, doctors & appointments",
    stats: [
      { label: "Appointments Today", value: "46", tone: "surface" },
      { label: "Patients Seen", value: "38", tone: "peach" },
    ],
    insight: {
      kind: "bars",
      title: "Appointments per Doctor",
      detail: "Dr. Ayesha · Dr. Tariq · Dr. Sana",
    },
    modules: [
      "Patient records & profiles",
      "Appointment scheduling",
      "Doctor schedules & rooms",
      "Prescriptions & lab requests",
      "Pharmacy & billing",
      "Visit history & follow-ups",
    ],
    tags: ["OPD", "Prescriptions", "Lab Requests", "Pharmacy"],
    note: "Privacy and compliance controls vary by jurisdiction",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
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
    title: "Cleaning & Maintenance",
    highlights: ["Crew dispatch", "Recurring contracts", "Supply checklists"],
    workspace: "Cleaning Workspace",
    subtitle: "Jobs, crews & recurring services",
    stats: [
      { label: "Jobs Today", value: "23", tone: "surface" },
      { label: "Crews Active", value: "6", tone: "peach" },
    ],
    insight: {
      kind: "progress",
      title: "Job Completion Progress",
      detail: "19 of 23 jobs completed",
      percent: 83,
    },
    modules: [
      "Service catalogue & customer bookings",
      "Quotations & job scheduling",
      "Employee assignment & job tracking",
      "Recurring services",
      "Equipment management",
      "Job completion reports & customer invoicing",
    ],
    tags: ["Bookings", "Quotations", "Crew Dispatch", "Recurring Jobs"],
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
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
    title: "Construction",
    highlights: [
      "Site material tracking",
      "Contractor payouts",
      "BOQ cost control",
    ],
    workspace: "Construction Workspace",
    subtitle: "Projects, sites & budgets",
    stats: [
      { label: "Active Projects", value: "7", tone: "surface" },
      { label: "Budget Used", value: "Rs 42,00,000", tone: "peach" },
    ],
    insight: {
      kind: "bars",
      title: "Budget vs Actual Spend",
      detail: "Site A · Site B · Site C",
    },
    modules: [
      "Project & site management",
      "Contractor & material management",
      "Equipment management",
      "Project budgeting & purchase orders",
      "Work scheduling & progress reports",
      "Project expense tracking",
    ],
    tags: ["Sites", "Contractors", "Purchase Orders", "Progress Reports"],
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M14.5 4.5 19 9l-3.2 3.2-4.5-4.5L14.5 4.5Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M8 11.5 4.5 15l4 4L12 15.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M11.5 8.5 8 12"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "logistics",
    title: "Logistics",
    highlights: [
      "Fleet route dispatch",
      "Fuel & toll ledger",
      "Waybill tracking",
    ],
    workspace: "Logistics Workspace",
    subtitle: "Fleet, dispatch & delivery tracking",
    stats: [
      { label: "Deliveries Today", value: "64", tone: "surface" },
      { label: "Vehicles On Route", value: "19", tone: "peach" },
    ],
    insight: {
      kind: "donut",
      title: "Delivery Status",
      detail: "Delivered · In Transit · Pending",
      percent: 62,
    },
    modules: [
      "Fleet & driver management",
      "Shipment & route tracking",
      "Dispatch board & assignments",
      "Proof of delivery capture",
      "Fuel, toll & trip settlements",
    ],
    tags: ["Fleet", "Dispatch", "Route Tracking", "Proof of Delivery"],
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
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
    title: "Salon & Beauty",
    highlights: [
      "Chair bookings",
      "Stylist commissions",
      "Retail product POS",
    ],
    workspace: "Salon Workspace",
    subtitle: "Appointments, staff & memberships",
    stats: [
      { label: "Bookings Today", value: "31", tone: "surface" },
      { label: "Commission Due", value: "Rs 38,500", tone: "peach" },
    ],
    insight: {
      kind: "bars",
      title: "Service Revenue",
      detail: "Hair · Skin · Bridal · Retail",
    },
    modules: [
      "Appointment booking & service catalogue",
      "Staff scheduling",
      "Customer profiles & service history",
      "Packages & memberships",
      "Commission management",
      "POS & product inventory",
    ],
    tags: ["Appointments", "Packages", "Commissions", "Retail POS"],
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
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
    title: "Manufacturing",
    highlights: [
      "Bill of materials",
      "Batch production",
      "Raw stock alerts",
    ],
    workspace: "Manufacturing Workspace",
    subtitle: "Production, materials & quality",
    stats: [
      { label: "Work Orders", value: "12", tone: "surface" },
      { label: "Finished Goods", value: "3,450 units", tone: "peach" },
    ],
    insight: {
      kind: "sparkline",
      title: "Production vs Target",
      detail: "97% of daily batch target",
    },
    modules: [
      "Raw material management",
      "Bill of materials",
      "Production planning & work orders",
      "Manufacturing cost tracking",
      "Quality control",
      "Finished goods & warehouse management",
    ],
    tags: ["BOM", "Work Orders", "Quality Control", "Warehouse"],
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 20V10l5 3V10l5 3V6h6v14H4Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M16 9V6.5A1.5 1.5 0 0 1 17.5 5H19"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "services",
    title: "Professional Services",
    highlights: [
      "Retainer invoicing",
      "Project milestones",
      "Client portal",
    ],
    workspace: "Professional Services Workspace",
    subtitle: "Clients, projects & invoicing",
    stats: [
      { label: "Billable Hours", value: "312", tone: "surface" },
      { label: "Invoices Due", value: "Rs 6,20,000", tone: "peach" },
    ],
    insight: {
      kind: "progress",
      title: "Project Progress",
      detail: "Retainers · Audits · Advisory",
      percent: 72,
    },
    modules: [
      "Client & lead management",
      "Project & task management",
      "Contracts & document records",
      "Timesheets & service quotations",
      "Invoicing & client communication",
    ],
    tags: ["Clients", "Timesheets", "Quotations", "Invoicing"],
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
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
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

function Donut({ percent }: { percent: number }) {
  const size = 56;
  const stroke = 8;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const value = Math.min(100, Math.max(0, percent)) / 100;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--surface-variant)"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--primary)"
        strokeWidth={stroke}
        strokeDasharray={`${c * value} ${c * (1 - value)}`}
        strokeLinecap="butt"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--secondary)"
        strokeWidth={stroke}
        strokeDasharray={`${c * 0.12} ${c * 0.88}`}
        strokeDashoffset={-c * value}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        opacity={0.9}
      />
    </svg>
  );
}

function HourlyBars() {
  const bars = [28, 40, 48, 36, 55, 68, 82, 74, 50, 38];
  return (
    <div className="flex h-10 items-end gap-1" aria-hidden>
      {bars.map((h, i) => (
        <span
          key={i}
          className="w-1.5 rounded-sm"
          style={{
            height: `${h}%`,
            backgroundColor: i % 2 === 0 ? "var(--primary)" : "var(--secondary)",
          }}
        />
      ))}
    </div>
  );
}

function Sparkline() {
  return (
    <svg
      viewBox="0 0 96 40"
      className="h-10 w-24 shrink-0"
      fill="none"
      aria-hidden
    >
      <path
        d="M0 28 H96"
        stroke="var(--outline-variant)"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <path
        d="M0 32 C12 30 18 26 28 22 C40 16 46 24 56 18 C68 11 78 10 96 6"
        stroke="var(--primary)"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M0 32 C12 30 18 26 28 22 C40 16 46 24 56 18 C68 11 78 10 96 6 V40 H0 Z"
        fill="var(--primary)"
        fillOpacity="0.12"
      />
    </svg>
  );
}

function InsightCard({ insight }: { insight: Insight }) {
  return (
    <div className="mt-3 flex items-center justify-between gap-3 rounded-lg bg-surface p-3.5">
      <div className="min-w-0">
        <p className="text-label-md text-muted">{insight.title}</p>
        <p className="mt-1 text-title-md text-on-surface">{insight.detail}</p>
      </div>

      {insight.kind === "donut" ? <Donut percent={insight.percent} /> : null}
      {insight.kind === "bars" ? <HourlyBars /> : null}
      {insight.kind === "sparkline" ? <Sparkline /> : null}
      {insight.kind === "progress" ? (
        <div className="flex w-24 flex-col gap-1.5" aria-hidden>
          <div className="h-2 overflow-hidden rounded-full bg-surface-variant">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${insight.percent}%` }}
            />
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-surface-variant">
            <div
              className="h-full rounded-full bg-secondary"
              style={{ width: `${Math.max(insight.percent - 8, 40)}%` }}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}

function IndustryTab({
  industry,
  selected,
  onSelect,
}: {
  industry: Industry;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      onClick={onSelect}
      className={`relative w-full cursor-pointer rounded-xl border p-4 text-left transition-[border-color,background-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.2,0,0,1)] sm:p-5 ${
        selected
          ? "scale-[1.01] border-primary bg-tertiary shadow-float"
          : "scale-100 border-border bg-surface-elevated hover:border-primary-90 hover:bg-primary-95"
      }`}
    >
      <span
        className={`absolute top-4 right-4 text-primary-dark transition-opacity duration-300 ${
          selected ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="M5 12h14M13 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      <span
        className={`mb-3 flex size-9 items-center justify-center rounded-full transition-[background-color,color] duration-300 ${
          selected
            ? "bg-primary-dark text-on-primary-dark"
            : "bg-tertiary text-primary-dark"
        }`}
      >
        {industry.icon}
      </span>
      <p className="pr-6 text-title-lg text-on-surface-elevated">
        {industry.title}
      </p>
      <ul className="mt-2 space-y-1">
        {industry.highlights.map((item) => (
          <li key={item} className="flex items-start gap-2 text-body-sm text-muted">
            <span className="mt-1.5 size-1 shrink-0 rounded-full bg-muted" />
            {item}
          </li>
        ))}
      </ul>
    </button>
  );
}

function IndustryDetailPanel({
  active,
  className = "",
  animate = false,
}: {
  active: Industry;
  className?: string;
  animate?: boolean;
}) {
  return (
    <aside
      key={active.id}
      className={`rounded-xl border border-border bg-surface-elevated p-5 shadow-float sm:p-6 ${
        animate ? "industry-panel-enter" : ""
      } ${className}`}
      role="tabpanel"
      aria-label={active.workspace}
    >
      <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
        <div className="flex items-start gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-dark text-on-primary-dark">
            {active.icon}
          </span>
          <div>
            <h3 className="text-headline-sm text-on-surface-elevated">
              {active.workspace}
            </h3>
            <p className="mt-0.5 text-body-sm text-muted">{active.subtitle}</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-success-container px-2.5 py-1 text-label-sm text-on-success-container">
          Active
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {active.stats.map((stat) => (
          <div
            key={stat.label}
            className={`rounded-lg p-3 ${
              stat.tone === "peach" ? "bg-tertiary" : "bg-surface"
            }`}
          >
            <p className="text-label-md text-muted">{stat.label}</p>
            <p className="mt-1 font-display text-title-lg tabular-pkr text-on-surface">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <InsightCard insight={active.insight} />

      <div className="mt-5">
        <p className="text-title-md text-on-surface-elevated">Included Modules</p>
        <ul className="mt-3 space-y-2.5">
          {active.modules.map((module) => (
            <li
              key={module}
              className="flex items-start gap-2.5 text-body-md text-on-surface-elevated"
            >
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
              {module}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {active.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-tertiary px-3 py-1 text-label-md text-on-tertiary"
          >
            {tag}
          </span>
        ))}
      </div>

      {active.note ? (
        <p className="mt-3 text-body-sm text-muted italic">{active.note}</p>
      ) : null}

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
        <p className="text-body-sm text-muted">Included in Premium</p>
        <Link
          href="#features"
          className="text-label-md text-primary-dark transition-state hover:opacity-80"
        >
          See all features
        </Link>
      </div>

      <Link
        href="/trial"
        className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary text-label-lg text-white transition-state hover:opacity-90"
      >
        Start 15-Day Free Trial
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M5 12h14M13 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Link>
    </aside>
  );
}

export default function IndustryWorkspaces() {
  const [activeId, setActiveId] = useState(INDUSTRIES[0].id);
  const active = INDUSTRIES.find((item) => item.id === activeId) ?? INDUSTRIES[0];

  function selectIndustry(id: string) {
    setActiveId(id);
    if (typeof window === "undefined" || window.matchMedia("(min-width: 1020px)").matches) {
      return;
    }
    window.requestAnimationFrame(() => {
      document
        .getElementById(`industry-panel-${id}`)
        ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  return (
    <section className="border-y-[3px] border-border bg-surface/60">
      <div className="mx-auto w-full max-w-content px-page py-14 sm:py-16 lg:py-20">
        <h2 className="text-headline-lg text-on-background sm:text-display-md">
          Built for your industry.
        </h2>

        {/* < 1020px: tap card to expand detail underneath */}
        <div
          className="mt-8 flex flex-col gap-3 min-[1020px]:hidden"
          role="tablist"
          aria-label="Industries"
        >
          {INDUSTRIES.map((industry) => {
            const selected = industry.id === activeId;
            return (
              <Fragment key={industry.id}>
                <IndustryTab
                  industry={industry}
                  selected={selected}
                  onSelect={() => selectIndustry(industry.id)}
                />
                <div
                  id={`industry-panel-${industry.id}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
                    selected ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div
                      className={`transition-opacity duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
                        selected
                          ? "opacity-100"
                          : "pointer-events-none opacity-0"
                      }`}
                    >
                      <IndustryDetailPanel
                        active={industry}
                        animate={selected}
                      />
                    </div>
                  </div>
                </div>
              </Fragment>
            );
          })}
        </div>

        {/* ≥ 1020px: cards left, detail panel right — updates on hover */}
        <div className="mt-10 hidden items-start gap-8 min-[1020px]:grid min-[1020px]:grid-cols-[1.35fr_1fr]">
          <div className="grid gap-3 sm:grid-cols-2" role="tablist" aria-label="Industries">
            {INDUSTRIES.map((industry) => (
              <div
                key={industry.id}
                onMouseEnter={() => setActiveId(industry.id)}
                onFocusCapture={() => setActiveId(industry.id)}
              >
                <IndustryTab
                  industry={industry}
                  selected={industry.id === activeId}
                  onSelect={() => setActiveId(industry.id)}
                />
              </div>
            ))}
          </div>

          <IndustryDetailPanel
            active={active}
            animate
            className="sticky top-24"
          />
        </div>
      </div>
    </section>
  );
}
