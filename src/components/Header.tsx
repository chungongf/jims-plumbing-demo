"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { PhoneIcon } from "@/components/ServiceIcons";
import { BUSINESS, NAV_LINKS } from "@/lib/site";

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/" || pathname === "";
  }
  return pathname === href || pathname === href.replace(/\/$/, "");
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy text-white shadow-md">
      <div className="bg-navy-deep">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/80">
            <span className="sm:hidden">East Orlando</span>
            <span className="hidden sm:inline">Orlando plumbing & irrigation</span>
          </p>
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="tap-target inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-cta px-3 py-1.5 text-sm font-bold text-white transition-colors hover:bg-cta-hover"
          >
            <PhoneIcon className="h-4 w-4" />
            <span className="sm:hidden">{BUSINESS.phoneDisplay}</span>
            <span className="hidden sm:inline">Call {BUSINESS.phoneDisplay}</span>
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:py-3">
        <Link href="/" className="flex min-h-11 items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal text-lg font-extrabold">
            JP
          </span>
          <span className="leading-tight">
            <span className="block font-heading text-base font-extrabold sm:text-lg">
              Jim&apos;s Plumbing & Irrigation
            </span>
            <span className="block text-xs text-white/75">East Orlando • 32807</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`tap-target inline-flex items-center rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                isActive(pathname, link.href)
                  ? "bg-white/15 text-white"
                  : "text-white/85 hover:bg-white/10 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="tap-target inline-flex items-center justify-center rounded-lg border border-white/20 px-3 text-sm font-bold lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav id="mobile-nav" className="border-t border-white/10 px-4 py-3 lg:hidden" aria-label="Mobile">
          <ul className="grid gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`tap-target flex items-center rounded-lg px-3 py-3 text-base font-semibold ${
                    isActive(pathname, link.href) ? "bg-white/15" : "hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
