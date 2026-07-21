"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/site";
import { Container } from "./ui";
import { MenuToggleIcon, ChevronDown, ArrowRight } from "./icons";
import { Logomark } from "./Logomark";

/**
 * Site header.
 *
 * Deliberately quiet. An earlier pass added a condensing bar, a featured
 * mega-menu panel and a scroll-progress rule; together they made the header
 * compete with the page. What survived is the part that earns its space:
 * a current-section marker, so the visitor knows where they are.
 *
 * Height is constant — see the note below for why shrinking it is a trap.
 */
export function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /**
   * Hover intent. Without a delay, dragging the cursor across the nav opens
   * all four menus in sequence, which is what made the header feel frantic.
   */
  const openAfterIntent = (label: string) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setOpen(label), 120);
  };
  const cancelIntent = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
  };
  useEffect(() => cancelIntent, []);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() ?? "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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

  /**
   * Close both menus on navigation.
   *
   * Adjusted during render rather than in an effect: syncing this with
   * `useEffect` + `setState` causes a cascading render on every route change.
   * React supports this pattern explicitly — it re-renders immediately without
   * committing the intermediate state to the DOM.
   */
  const [routeAtOpen, setRouteAtOpen] = useState(pathname);
  if (routeAtOpen !== pathname) {
    setRouteAtOpen(pathname);
    setOpen(null);
    setMobileOpen(false);
  }

  /** Is this nav group the section the visitor is currently in? */
  const groupActive = (label: string) => {
    const group = nav.find((g) => g.label === label);
    return group?.items.some((i) => pathname.startsWith(i.href)) ?? false;
  };
  const impactActive = pathname.startsWith("/case-study");

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-paper/95 backdrop-blur transition-[box-shadow,background-color] duration-300 ${
          scrolled ? "border-b border-line shadow-[0_1px_0_0_rgba(0,0,0,0.02)]" : "border-b border-transparent"
        }`}
        onMouseLeave={() => { cancelIntent(); setOpen(null); }}
      >
      <Container>
        {/*
          Height is deliberately CONSTANT.

          The obvious version of this pattern shrinks the bar on scroll, and
          that is what 21st.dev's navbars do — but this header is sticky, so
          changing its height reflows the document and shoves every page up by
          16px mid-scroll. check:motion caught exactly that. Scroll state is
          expressed through the border, backdrop and logo instead, none of
          which affect layout.
        */}
        <div className="flex h-16 items-center justify-between md:h-20">
          <Link href="/" className="group flex items-center gap-2.5 text-lg tracking-tight">
            <Logomark />
            <span>
              ThoughtsWin
              <span className="text-muted"> Systems</span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-7 lg:flex">
            {nav.map((group) => {
              const active = groupActive(group.label);
              const isOpen = open === group.label;
              return (
                <div key={group.label} className="py-2">
                  <button
                    className={`relative inline-flex items-center gap-1 py-1 text-base transition-colors duration-300 ${
                      isOpen || active
                        ? "text-accent-deep"
                        : "text-muted hover:text-accent-deep"
                    }`}
                    onMouseEnter={() => openAfterIntent(group.label)}
                    onFocus={() => setOpen(group.label)}
                    onClick={() => setOpen(isOpen ? null : group.label)}
                    aria-expanded={isOpen}
                  >
                    {group.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                    {/* Current-section marker: a rule that stays put, distinct
                        from the hover sweep so the two never read the same. */}
                    <span
                      aria-hidden
                      className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-300 ${
                        active || isOpen ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </button>
                </div>
              );
            })}

            <Link
              href="/case-study/"
              className={`relative py-1 text-base transition-colors duration-300 ${
                impactActive ? "text-accent-deep" : "text-muted hover:text-accent-deep"
              }`}
              onMouseEnter={() => { cancelIntent(); setOpen(null); }}
            >
              Impact
              <span
                aria-hidden
                className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-300 ${
                  impactActive ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </Link>

            <Link
              href="/contact-us/"
              className="btn-sweep border border-accent bg-accent px-4 py-2.5 text-base text-ink transition-colors duration-300 hover:border-accent-deep hover:bg-transparent hover:text-accent-deep"
              onMouseEnter={() => { cancelIntent(); setOpen(null); }}
            >
              Get Started
            </Link>
          </nav>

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

      {/* Desktop mega-menu, with a featured panel giving the section a point of
          entry rather than presenting every link at equal weight. */}
      {open && (
        <div className="menu-in absolute inset-x-0 top-full hidden border-y border-line bg-mist lg:block">
          <Container>
            <div className="grid grid-cols-2 gap-x-10 gap-y-6 py-9 xl:grid-cols-3">
              {nav
                .find((g) => g.label === open)
                ?.items.map((item, i) => {
                  const current = pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`menu-in group border-t pt-4 transition-colors duration-300 ${
                        current ? "border-accent" : "border-line hover:border-accent"
                      }`}
                      style={{ animationDelay: `${0.03 + i * 0.025}s` }}
                    >
                      <span
                        className={`block text-lg transition-colors duration-300 ${
                          current ? "text-accent-deep" : "group-hover:text-accent-deep"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="mt-1 block text-base text-muted">
                        {item.description}
                      </span>
                    </Link>
                  );
                })}
            </div>
          </Container>
        </div>
      )}

      </header>

      {/*
        Mobile drawer — rendered OUTSIDE <header>.

        The header carries `backdrop-filter` (backdrop-blur), which per spec
        makes it the containing block for any `position: fixed` descendant. A
        drawer nested inside it therefore resolved `top-14 bottom-0` against the
        64px header, collapsing to 8px — the menu was present but invisible.
        Kept a sibling so `fixed` resolves against the viewport as intended.
      */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className="menu-in fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-line bg-paper lg:hidden"
        >
          <Container className="py-8">
            {nav.map((group) => (
              <div key={group.label} className="mb-8">
                <p className="text-eyebrow mb-3 text-accent-deep">{group.label}</p>
                <div className="flex flex-col">
                  {group.items.map((item) => {
                    const current = pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`group flex items-center justify-between border-t py-3 text-lg ${
                          current ? "border-accent text-accent-deep" : "border-line"
                        }`}
                      >
                        {item.label}
                        <ArrowRight
                          size={16}
                          className="text-muted transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="mb-8">
              <p className="text-eyebrow mb-3 text-accent-deep">Impact</p>
              <Link
                href="/case-study/"
                className={`group flex items-center justify-between border-t py-3 text-lg ${
                  impactActive ? "border-accent text-accent-deep" : "border-line"
                }`}
              >
                Case Studies
                <ArrowRight
                  size={16}
                  className="text-muted transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>

            <Link
              href="/contact-us/"
              className="block border border-accent bg-accent px-5 py-3.5 text-center text-base text-ink"
            >
              Get Started
            </Link>
          </Container>
        </div>
      )}
    </>
  );
}
