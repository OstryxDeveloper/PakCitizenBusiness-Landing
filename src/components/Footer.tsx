import Link from "next/link";
import Icon from "@/components/Icon";
import LogoMark from "@/components/LogoMark";

const PRODUCT_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Security", href: "#security" },
] as const;

const INDUSTRY_LINKS = [
  { label: "Retail & Wholesale", href: "#industries" },
  { label: "Restaurants & Hotels", href: "#industries" },
  { label: "Clinics & Education", href: "#industries" },
  { label: "Logistics & Fleet", href: "#industries" },
] as const;

const SUPPORT_LINKS = [
  { label: "FAQ", href: "#faq" },
  { label: "Lahore & Karachi Sales", href: "mailto:sales@pakcitizen.business" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
] as const;

function FooterLinkGroup({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="text-label-md tracking-wide text-white uppercase">{title}</p>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-body-md text-white/65 transition-state hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mt-auto bg-secondary text-on-secondary">
      <div className="mx-auto grid w-full max-w-content gap-10 px-page py-12 sm:py-14 lg:grid-cols-[1.2fr_1.8fr] lg:gap-16">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <LogoMark />
            <span className="flex flex-col leading-none">
              <span className="font-display text-headline-sm text-white uppercase">
                Pak Citizen
              </span>
              <span className="mt-0.5 text-label-sm tracking-widest text-primary uppercase">
                Business
              </span>
            </span>
          </Link>

          <p className="mt-4 max-w-sm text-body-md text-white/65">
            Universal business management SaaS built for Pakistani enterprises,
            billed in PKR.
          </p>

          <div className="mt-5 flex items-center gap-2.5">
            <a
              href="https://pakcitizen.business"
              className="flex size-10 items-center justify-center rounded-full bg-secondary-20 text-white/70 transition-state hover:bg-white/10 hover:text-white"
              aria-label="Website"
            >
              <Icon name="language" className="text-[20px]" />
            </a>
            <a
              href="#demo"
              className="flex size-10 items-center justify-center rounded-full bg-secondary-20 text-white/70 transition-state hover:bg-white/10 hover:text-white"
              aria-label="Watch demo"
            >
              <Icon name="play_circle" className="text-[20px]" />
            </a>
            <a
              href="mailto:sales@pakcitizen.business"
              className="flex size-10 items-center justify-center rounded-full bg-secondary-20 text-white/70 transition-state hover:bg-white/10 hover:text-white"
              aria-label="Contact sales"
            >
              <Icon name="mail" className="text-[20px]" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <FooterLinkGroup title="Product" links={PRODUCT_LINKS} />
          <FooterLinkGroup title="Industries" links={INDUSTRY_LINKS} />
          <div className="col-span-2 sm:col-span-1">
            <FooterLinkGroup title="Support" links={SUPPORT_LINKS} />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-content flex-col gap-2 px-page py-4 text-body-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© PAK CITIZEN BUSINESS. All rights reserved.</p>
          <p>Built for Pakistan · Billed in PKR</p>
        </div>
      </div>
    </footer>
  );
}
