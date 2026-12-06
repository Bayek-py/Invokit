"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

const MAIN_LINKS = [
  { href: "/invoice-generator/", label: "Invoice Generator" },
  { href: "/invoice-templates/", label: "Templates" },
  { href: "/guides/", label: "Guides" },
];

const TAX_LINKS = [
  { href: "/estimate-generator/", label: "Estimate Generator" },
  { href: "/receipt-generator/", label: "Receipt Generator" },
  { href: "/tools/gst-calculator/", label: "GST Calculator" },
  { href: "/tools/vat-calculator/", label: "VAT / Sales Tax" },
  { href: "/tools/abn-lookup/", label: "ABN Lookup" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const toolsRef = useRef<HTMLDivElement>(null);
  const [lastPath, setLastPath] = useState(pathname);

  // Close menus after client-side navigation (state adjusted during render, not in an effect).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
    setToolsOpen(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setToolsOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (toolsRef.current && !toolsRef.current.contains(e.target as Node)) setToolsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname === href.slice(0, -1) || (href !== "/invoice-generator/" && pathname.startsWith(href));
  const linkClass = (href: string) =>
    `text-sm transition-colors ${
      isActive(href)
        ? "text-[var(--foreground)] font-medium"
        : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
    }`;

  return (
    <header className="border-b border-[var(--border)] bg-white sticky top-0 z-50">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:bg-white focus:px-3 focus:py-2 focus:rounded-md focus:shadow"
      >
        Skip to content
      </a>
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
        aria-label="Main navigation"
      >
        <Link href="/" className="flex items-center gap-2" aria-label="InvoKit home">
          <span className="w-8 h-8 bg-[var(--brand)] rounded-lg flex items-center justify-center" aria-hidden="true">
            <span className="text-white font-bold text-sm">IK</span>
          </span>
          <span className="font-semibold text-xl text-[var(--foreground)]">InvoKit</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {MAIN_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)} aria-current={isActive(l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
          <div
            ref={toolsRef}
            className="relative"
            onMouseEnter={() => setToolsOpen(true)}
            onMouseLeave={() => setToolsOpen(false)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setToolsOpen(false);
            }}
          >
            <button
              type="button"
              className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors flex items-center gap-1"
              aria-expanded={toolsOpen}
              aria-controls="tax-tools-menu"
              // Keyboard (detail 0) toggles; a mouse click while hovering keeps it open.
              onClick={(e) => setToolsOpen((o) => (e.detail === 0 ? !o : true))}
            >
              Tools
              <ChevronDown size={14} aria-hidden="true" />
            </button>
            <div
              id="tax-tools-menu"
              className={`absolute top-full left-0 pt-2 w-52 z-50 ${toolsOpen ? "block" : "hidden"}`}
            >
              <ul className="bg-white border border-[var(--border)] rounded-xl shadow-lg py-1">
                {TAX_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="block px-4 py-2.5 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/invoice-generator/"
            className="bg-[var(--brand)] text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-[var(--brand-dark)] transition-colors whitespace-nowrap"
          >
            Create Invoice
          </Link>
          <button
            type="button"
            className="md:hidden p-2 -mr-2 text-[var(--foreground)]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" className={`md:hidden border-t border-[var(--border)] bg-white ${mobileOpen ? "block" : "hidden"}`}>
        <ul className="px-4 py-3 space-y-1">
          {[...MAIN_LINKS, ...TAX_LINKS].map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="block px-3 py-2.5 rounded-lg text-[var(--foreground)] hover:bg-[var(--muted)]"
                aria-current={isActive(l.href) ? "page" : undefined}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
