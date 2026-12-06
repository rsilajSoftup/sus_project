"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Mark } from "./mark";

const links = [
  { href: "/vehicles", label: "Vehicles" },
  { href: "/owners", label: "Owners" },
  { href: "/impact", label: "Impact" },
  { href: "/pilot", label: "Pilot" },
  { href: "/document", label: "Document" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-line/80 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Mark />
          <span className="leading-tight">
            <span className="block font-display text-lg tracking-tight text-navy">neighbour wheels</span>
            <span className="block text-[11px] uppercase tracking-[0.16em] text-teal-mid">Housing-community pilot</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-1.5 text-sm ${
                  active ? "bg-navy text-cream" : "text-ink hover:bg-cream-deep"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/vehicles/corolla"
            className="ml-2 rounded-full bg-teal px-4 py-1.5 text-sm text-white hover:bg-teal-mid"
          >
            Book a car
          </Link>
        </nav>
        <button
          type="button"
          className="rounded-full border border-line px-3 py-1.5 text-sm text-navy md:hidden"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <nav className="flex flex-col gap-1 border-t border-line px-5 py-3 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-2 py-2 text-sm text-ink hover:bg-cream-deep"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/vehicles/corolla"
            className="rounded-full bg-teal px-4 py-2 text-center text-sm text-white"
            onClick={() => setOpen(false)}
          >
            Book a car
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
