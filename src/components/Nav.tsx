"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Magnetic from "@/components/Magnetic";
import NavDropdown, { isInside, type NavItem } from "@/components/NavDropdown";

/* Every public page is reachable from here, so nothing is only in the footer. */
const links: NavItem[] = [
  {
    href: "/work",
    label: "Work",
    children: [
      { href: "/work", label: "All Work" },
      { href: "/work/jellystone-zion", label: "Jellystone Zion" },
      { href: "/work/west-desert-karting", label: "West Desert Karting" },
    ],
  },
  {
    href: "/services",
    label: "Services",
    children: [
      { href: "/services", label: "Services & Pricing" },
      { href: "/services/brand-films", label: "Brand Films" },
      { href: "/services/resorts-and-campgrounds", label: "Resorts & Campgrounds" },
      { href: "/services/social-media-content", label: "Social Media Videos" },
      { href: "/services/real-estate-drone-photography", label: "Real Estate" },
      { href: "/services/construction-progress", label: "Construction Progress" },
    ],
  },
  {
    href: "/about",
    label: "About",
    children: [
      { href: "/about", label: "About Russell" },
      { href: "/faq", label: "FAQ" },
      { href: "/blog", label: "Guides" },
      { href: "/areas/utah-county", label: "Service Area" },
    ],
  },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? "bg-bg/90 backdrop-blur-md border-b border-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <Link href="/" className="shrink-0" aria-label="Apex Visuals LLC home">
          <Image
            src="/apex-visuals-logo-wide.png"
            alt="Apex Visuals LLC"
            width={1212}
            height={192}
            sizes="240px"
            priority
            className="h-8 w-auto xl:h-[38px]"
          />
        </Link>

        <nav className="hidden lg:flex lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:items-center lg:gap-8">
          {links.map((link) => {
            const active = isInside(link, pathname);
            if (link.children) return <NavDropdown key={link.href} item={link} pathname={pathname} />;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm tracking-wide transition-colors ${
                  active
                    ? "font-semibold text-fg [text-shadow:0_0_16px_rgba(244,243,240,0.65)]"
                    : "font-medium text-fg/70 hover:text-fg"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Magnetic className="ml-auto mr-4 hidden md:inline-block lg:mr-0">
          <Link
            href="/book"
            className="inline-block rounded-full bg-fg px-5 py-2.5 text-sm font-semibold tracking-wide text-bg transition-opacity hover:opacity-85"
          >
            START A PROJECT
          </Link>
        </Magnetic>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
          className="flex h-10 w-10 items-center justify-center lg:hidden"
        >
          <span className="relative block h-4 w-6">
            <span
              className={`absolute left-0 top-0 block h-[1.5px] w-6 bg-fg transition-transform duration-300 ${
                menuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 bottom-0 block h-[1.5px] w-6 bg-fg transition-transform duration-300 ${
                menuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {menuOpen && (
        <nav className="flex max-h-[calc(100svh-73px)] flex-col gap-1 overflow-y-auto border-t border-border bg-bg px-6 pb-6 pt-2 md:px-10 lg:hidden">
          {links.map((link) => {
            const current = isInside(link, pathname);
            return (
              <div key={link.href} className="border-b border-border py-2">
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={`block py-2 text-lg font-semibold ${
                    current ? "text-fg [text-shadow:0_0_16px_rgba(244,243,240,0.65)]" : "text-fg/85"
                  }`}
                >
                  {link.label}
                </Link>
                {link.children && (
                  <ul className="grid grid-cols-2 gap-x-4 pb-1">
                    {/* The first one is the page the bigger link above already opens. */}
                    {link.children.slice(1).map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={closeMenu}
                          aria-current={pathname === child.href ? "page" : undefined}
                          className={`flex min-h-11 items-center text-sm leading-tight ${
                            pathname === child.href ? "font-semibold text-fg" : "text-fg/70"
                          }`}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
          <Link
            href="/book"
            onClick={closeMenu}
            className="mt-4 shrink-0 rounded-full bg-fg px-5 py-3 text-center text-sm font-semibold tracking-wide text-bg"
          >
            START A PROJECT
          </Link>
        </nav>
      )}
    </header>
  );
}
