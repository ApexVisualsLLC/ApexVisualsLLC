import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { services } from "@/lib/services";

const links = [
  { href: "/work", label: "Work" },
  { href: "/work/jellystone-zion", label: "Jellystone Zion" },
  { href: "/work/west-desert-karting", label: "West Desert Karting" },
  { href: "/services", label: "Services & Pricing" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/blog", label: "Guides" },
  { href: "/areas/utah-county", label: "Service Area" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border pb-24 md:pb-0">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-10">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Image src="/apex-visuals-logo-stacked.png" alt="Apex Visuals LLC" width={960} height={766} sizes="176px" className="w-44" />
            <p className="mt-6 text-sm leading-relaxed text-fg-muted">
              FAA Part 107 certified drone photography and cinematic video for businesses,
              agents and builders across Provo, Orem, Lehi and Utah County.
            </p>
          </div>

          <nav aria-label="Footer services" className="text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-fg-faint">Services</p>
            <ul className="mt-4 space-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-fg-muted hover:text-fg">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer pages" className="text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-fg-faint">Explore</p>
            <ul className="mt-4 space-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-fg-muted hover:text-fg">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <address className="text-sm not-italic text-fg-muted">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-fg-faint">Contact</p>
            <p className="mt-4 text-fg">{site.name}</p>
            <p>
              {site.city}, {site.regionName}
            </p>
            <p className="mt-2">
              <a href={`mailto:${site.email}`} className="hover:text-fg">
                {site.email}
              </a>
            </p>
            <p>
              <a href={`tel:${site.phone.replace(/-/g, "")}`} className="hover:text-fg">
                {site.phoneDisplay}
              </a>{" "}
              <span className="whitespace-nowrap text-xs">{site.phoneNote}</span>
            </p>
            <p className="mt-2">
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-fg"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
                </svg>
                {site.instagram.handle}
              </a>
            </p>
            <p className="mt-2">
              <a href={site.youtube.url} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
                YouTube {site.youtube.handle}
              </a>
            </p>
            <p className="mt-2">FAA Part 107 Certified</p>
          </address>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-fg-faint md:flex-row md:items-center md:justify-between">
          <p>&copy; {year} Apex Visuals LLC. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <Link href="/policies" className="hover:text-fg">
              Terms & Policies
            </Link>
            <p>
              Serving {site.serviceArea.slice(0, 8).join(", ")} and all of Utah County.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
