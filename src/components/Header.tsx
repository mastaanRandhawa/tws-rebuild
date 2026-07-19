"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { Container } from "./ui";
import { MenuToggleIcon, ChevronDown, ArrowRight } from "./icons";
import { Logomark } from "./Logomark";
import { ScrollProgress } from "./ScrollProgress";

export function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 bg-paper transition-shadow ${
        scrolled ? "border-b border-line" : "border-b border-transparent"
      }`}
      onMouseLeave={() => setOpen(null)}
    >
      <Container>
        <div className="flex h-16 items-center justify-between md:h-20">
          <Link
            href="/"
            className="group flex items-center gap-2.5 text-lg tracking-tight"
            onClick={() => setMobileOpen(false)}
          >
            <Logomark />
            <span>
              ThoughtsWin
              <span className="text-muted"> Systems</span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-8 lg:flex">
            {nav.map((group) => (
              <div key={group.label} className="py-2">
                <button
                  className={`link-sweep inline-flex items-center gap-1 text-base transition-colors duration-300 ${
                    open === group.label ? "text-accent-deep" : "text-muted hover:text-accent-deep"
                  }`}
                  onMouseEnter={() => setOpen(group.label)}
                  onFocus={() => setOpen(group.label)}
                  onClick={() =>
                    setOpen(open === group.label ? null : group.label)
                  }
                  aria-expanded={open === group.label}
                >
                  {group.label}
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      open === group.label ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
            ))}
            <Link
              href="/case-study/"
              className="link-sweep text-base text-muted transition-colors duration-300 hover:text-accent-deep"
              onMouseEnter={() => setOpen(null)}
            >
              Impact
            </Link>
            <Link
              href="/contact-us/"
              className="btn-sweep border border-accent bg-accent px-4 py-2.5 text-base text-ink transition-colors duration-300 hover:bg-transparent hover:text-accent-deep hover:border-accent-deep"
              onMouseEnter={() => setOpen(null)}
            >
              Get Started
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button
            className="-mr-2 p-2 transition-colors hover:text-accent-deep lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          >
            <MenuToggleIcon open={mobileOpen} />
          </button>
        </div>
      </Container>

      <ScrollProgress />

      {/* Desktop mega-menu */}
      {open && (
        <div className="menu-in absolute inset-x-0 top-full hidden border-y border-line bg-mist lg:block">
          <Container>
            <div className="grid grid-cols-2 gap-x-10 gap-y-6 py-10 xl:grid-cols-3">
              {nav
                .find((g) => g.label === open)
                ?.items.map((item, i) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="menu-in group border-t-2 border-line pt-4 transition-colors duration-300 hover:border-accent"
                    style={{ animationDelay: `${0.04 + i * 0.035}s` }}
                    onClick={() => setOpen(null)}
                  >
                    <span className="block text-xl transition-colors duration-300 group-hover:text-accent-deep">
                      {item.label}
                    </span>
                    <span className="mt-1 block text-base text-muted">
                      {item.description}
                    </span>
                  </Link>
                ))}
            </div>
          </Container>
        </div>
      )}

      {/* Mobile drawer */}
      {mobileOpen && (
        <div id="mobile-nav" className="menu-in fixed inset-x-0 top-16 bottom-0 overflow-y-auto border-t border-line bg-paper lg:hidden">
          <Container className="py-8">
            {nav.map((group) => (
              <div key={group.label} className="mb-8">
                <p className="text-eyebrow mb-3 text-accent-deep">{group.label}</p>
                <div className="flex flex-col">
                  {group.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group flex items-center justify-between border-t border-line py-3 text-lg"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                      <ArrowRight size={16} className="text-muted transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <div className="mb-8">
              <p className="text-eyebrow mb-3 text-accent-deep">Impact</p>
              <Link
                href="/case-study/"
                className="group flex items-center justify-between border-t border-line py-3 text-lg"
                onClick={() => setMobileOpen(false)}
              >
                Case Studies
                <ArrowRight size={16} className="text-muted transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
            <Link
              href="/contact-us/"
              className="block border border-accent bg-accent px-5 py-3.5 text-center text-base text-ink"
              onClick={() => setMobileOpen(false)}
            >
              Get Started
            </Link>
          </Container>
        </div>
      )}
    </header>
  );
}
