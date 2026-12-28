"use client";

import Link from "next/link";
import { useRef, useState } from "react";

type NavLink = { href: string; label: string };
export type NavItem = NavLink & { children?: NavLink[] };

export function isInside(item: NavItem, pathname: string) {
  return [item.href, ...(item.children ?? []).map((c) => c.href)].some(
    (href) => pathname === href || pathname.startsWith(`${href}/`)
  );
}

/* A menu word that opens its page when clicked and lists the pages under it. The list opens on
   hover, or with the small arrow for touch and keyboard. */
export default function NavDropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const arrow = useRef<HTMLButtonElement>(null);
  const listId = `menu-${item.label.toLowerCase()}`;

  return (
    <div
      className="relative flex items-center"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        arrow.current?.focus();
      }}
    >
      <Link
        href={item.href}
        onClick={() => setOpen(false)}
        aria-current={pathname === item.href ? "page" : undefined}
        className={`text-sm tracking-wide transition-colors ${
          isInside(item, pathname)
            ? "font-semibold text-fg [text-shadow:0_0_16px_rgba(244,243,240,0.65)]"
            : "font-medium text-fg/70 hover:text-fg"
        }`}
      >
        {item.label}
      </Link>
      <button
        ref={arrow}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`More ${item.label} pages`}
        className="flex h-11 w-6 items-center justify-center text-fg/60 hover:text-fg"
      >
        <svg viewBox="0 0 12 12" className={`h-2.5 w-2.5 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
          <path d="M2 4l4 4 4-4" />
        </svg>
      </button>

      {/* The padding on top keeps the list open while the mouse moves down to it. */}
      <div id={listId} hidden={!open} className="absolute left-1/2 top-full -translate-x-1/2 pt-2">
        <ul className="min-w-56 rounded-2xl border border-border bg-bg/95 p-2 shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-md">
          {item.children?.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === child.href ? "page" : undefined}
                className={`block whitespace-nowrap rounded-xl px-4 py-2.5 text-sm transition-colors hover:bg-fg/10 hover:text-fg ${
                  pathname === child.href ? "font-semibold text-fg" : "text-fg/75"
                }`}
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
