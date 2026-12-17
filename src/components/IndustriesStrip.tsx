import Icon from "@/components/Icon";

const INDUSTRIES = [
  { label: "Retail", icon: "storefront" },
  { label: "Restaurant", icon: "restaurant" },
  { label: "School", icon: "school" },
  { label: "Hotel", icon: "bed" },
  { label: "Clinic", icon: "medical_services" },
  { label: "Salon", icon: "content_cut" },
  { label: "Logistics", icon: "local_shipping" },
  { label: "Manufacturing", icon: "precision_manufacturing" },
] as const;

function IndustryChip({
  label,
  icon,
}: {
  label: string;
  icon: string;
}) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-surface-elevated px-3.5 py-2 text-title-md text-on-surface-elevated shadow-float">
      <Icon name={icon} className="text-[14px] text-primary" />
      {label}
    </span>
  );
}

export default function IndustriesStrip() {
  return (
    <section
      id="industries"
      className="border-y border-border bg-surface/70"
      aria-label="Industries"
    >
      {/* < 1020px: label on top + duplicated chips auto-scroll */}
      <div className="min-[1020px]:hidden">
        <div className="mx-auto w-full max-w-content px-page pt-5 pb-3 sm:pt-6">
          <p className="text-body-md text-muted">
            Built for every Pakistani industry:
          </p>
        </div>
        <div className="overflow-hidden pb-5 sm:pb-6" aria-hidden>
          <div className="industries-marquee-track gap-2.5 pr-2.5">
            {[...INDUSTRIES, ...INDUSTRIES].map((industry, index) => (
              <IndustryChip
                key={`${industry.label}-${index}`}
                label={industry.label}
                icon={industry.icon}
              />
            ))}
          </div>
        </div>
        <ul className="sr-only">
          {INDUSTRIES.map((industry) => (
            <li key={industry.label}>{industry.label}</li>
          ))}
        </ul>
      </div>

      {/* 1020–1299px: label on first line, chips wrap (no scroll) */}
      <div className="mx-auto hidden w-full max-w-content px-page py-5 min-[1020px]:block min-[1300px]:hidden sm:py-6">
        <p className="text-body-md text-muted">
          Built for every Pakistani industry:
        </p>
        <ul className="mt-3 flex flex-wrap items-center justify-end gap-2.5 sm:gap-3">
          {INDUSTRIES.map((industry) => (
            <li key={industry.label}>
              <IndustryChip label={industry.label} icon={industry.icon} />
            </li>
          ))}
        </ul>
      </div>

      {/* ≥ 1300px: label + chips on one row */}
      <div className="mx-auto hidden w-full max-w-content items-center gap-5 px-page py-7 min-[1300px]:flex">
        <p className="shrink-0 text-body-md text-muted">
          Built for every Pakistani industry:
        </p>
        <ul className="ml-auto flex flex-wrap items-center justify-end gap-3">
          {INDUSTRIES.map((industry) => (
            <li key={industry.label}>
              <IndustryChip label={industry.label} icon={industry.icon} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
