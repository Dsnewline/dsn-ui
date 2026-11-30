"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Boxes,
  ChevronLeft,
  ChevronRight,
  Github,
  Home,
  Menu,
  Palette,
  Search,
  X,
  type LucideIcon,
} from "@dsnewline/icons";
import { Button, Dialog, DialogContentBase, DialogOverlay, DialogPortal, DialogTitle } from "@dsnewline/ui";
import { Suspense, useEffect, useRef, useState } from "react";
import { cn } from "@dsnewline/utils";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { LocaleToggle } from "./locale-toggle";
import { CommandMenu } from "./command-menu";
import { VersionSwitcher } from "./version-switcher";
import { DocsSidebarPanel } from "./docs-sidebar";
import { DSN_UI_VERSION } from "@/lib/version";

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const isRu = locale === "ru";

  const homeHref = `/${locale}`;
  const docsHref = `/${locale}/docs/introduction`;

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const updateNavScroll = () => {
    const el = navRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  };

  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    updateNavScroll();
    el.addEventListener("scroll", updateNavScroll, { passive: true });
    const ro = new ResizeObserver(updateNavScroll);
    ro.observe(el);
    window.addEventListener("resize", updateNavScroll);
    return () => {
      el.removeEventListener("scroll", updateNavScroll);
      ro.disconnect();
      window.removeEventListener("resize", updateNavScroll);
    };
  }, []);

  const links: {
    href: string;
    label: string;
    icon: LucideIcon;
    exact?: boolean;
    match?: (path: string) => boolean;
  }[] = [
    {
      href: homeHref,
      label: isRu ? "Главная" : "Home",
      icon: Home,
      exact: true,
    },
    {
      href: docsHref,
      label: isRu ? "Документация" : "Docs",
      icon: BookOpen,
      match: (path) =>
        path.includes("/docs") &&
        !path.startsWith(`/${locale}/docs/components`) &&
        !path.startsWith(`/${locale}/docs/icons`) &&
        !path.startsWith(`/${locale}/docs/design-tokens`),
    },
    {
      href: `/${locale}/docs/components/button`,
      label: isRu ? "Компоненты" : "Components",
      icon: Boxes,
      match: (path) =>
        path.startsWith(`/${locale}/docs/components`) || path.startsWith(`/${locale}/docs/icons`),
    },
    {
      href: `/${locale}/docs/design-tokens`,
      label: isRu ? "Токены" : "Tokens",
      icon: Palette,
    },
  ];

  const scrollNav = (dir: -1 | 1) => {
    navRef.current?.scrollBy({ left: dir * 140, behavior: "smooth" });
  };

  return (
    <>
      <header
        className={cn(
          "flex h-11 shrink-0 items-center gap-1 rounded-[var(--docs-shell-radius)] border border-border bg-[var(--docs-surface)] px-1.5 shadow-[var(--shadow-xs)] sm:h-12 sm:gap-2 sm:px-2",
        )}
      >
        {/* Left */}
        <div className="flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-2">
          <Link
            href={homeHref}
            className="inline-flex shrink-0 items-center px-1"
            aria-label="DSN UI home"
          >
            <Logo size={24} />
          </Link>
          <div className="hidden min-[420px]:block">
            <Suspense
              fallback={
                <Button
                  variant="outline"
                  size="sm"
                  className="ml-auto h-7 shrink-0 border-border bg-transparent px-1.5 text-[11px] font-medium leading-none text-muted-foreground"
                  disabled
                >
                  v{DSN_UI_VERSION}
                </Button>
              }
            >
              <VersionSwitcher locale={locale} />
            </Suspense>
          </div>
        </div>

        {/* Center nav — desktop/tablet; hamburger only below md */}
        <div className="relative hidden min-w-0 flex-1 items-center md:flex">
          {canScrollLeft ? (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="absolute left-0 z-10 size-7 bg-[var(--docs-surface)]"
              aria-label={isRu ? "Влево" : "Scroll left"}
              onClick={() => scrollNav(-1)}
            >
              <ChevronLeft className="size-4" />
            </Button>
          ) : null}
          <nav
            ref={navRef}
            className={cn(
              "dsn-scroll flex min-w-0 flex-1 items-center justify-center gap-0.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
              canScrollLeft && "pl-7",
              canScrollRight && "pr-7",
            )}
            aria-label="Primary"
          >
            {links.map((link) => {
              const Icon = link.icon;
              const active = link.match
                ? link.match(pathname)
                : link.exact
                  ? pathname === link.href
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[6px] px-2.5 text-[13px] leading-none transition-colors",
                    active
                      ? "bg-[var(--docs-nav-active)] font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Icon className="size-3.5 shrink-0 opacity-80" />
                  <span className="whitespace-nowrap">{link.label}</span>
                </Link>
              );
            })}
          </nav>
          {canScrollRight ? (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="absolute right-0 z-10 size-7 bg-[var(--docs-surface)]"
              aria-label={isRu ? "Вправо" : "Scroll right"}
              onClick={() => scrollNav(1)}
            >
              <ChevronRight className="size-4" />
            </Button>
          ) : null}
        </div>

        {/* Right actions */}
        <div className="ml-auto flex shrink-0 items-center gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            className="size-8 shrink-0 overflow-hidden text-muted-foreground hover:text-foreground"
            aria-label={t.nav.search}
            onClick={() => setCmdOpen(true)}
          >
            <Search className="size-4" />
          </Button>
          <LocaleToggle locale={locale} />
          <ThemeToggle />
          <Button
            asChild
            variant="ghost"
            size="icon-sm"
            className="size-8 shrink-0 overflow-hidden text-muted-foreground hover:text-foreground"
            aria-label="GitHub"
          >
            <a href="https://github.com/Dsnewline/dsn-ui" target="_blank" rel="noreferrer">
              <Github className="size-4" />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className="size-8 shrink-0 overflow-hidden md:hidden"
            aria-label={menuOpen ? (isRu ? "Закрыть меню" : "Close menu") : isRu ? "Открыть меню" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="size-4" />
          </Button>
        </div>
      </header>

      <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
        <DialogPortal>
          <DialogOverlay className="md:hidden" />
          <DialogContentBase
            data-slot="docs-mobile-nav"
            className={cn(
              "fixed z-[var(--z-modal)] flex max-h-[min(82vh,720px)] w-auto flex-col overflow-hidden p-0 outline-none md:hidden",
              "inset-x-2.5 bottom-2.5 sm:inset-x-3 sm:bottom-3",
              "rounded-[var(--docs-shell-radius)] border border-border bg-[var(--docs-sidebar)] shadow-[var(--shadow-lg)]",
            )}
          >
            <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-2.5">
              <DialogTitle className="text-[13px] font-semibold">
                {isRu ? "Меню" : "Menu"}
              </DialogTitle>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="size-8 [&_svg]:size-4"
                aria-label={isRu ? "Закрыть" : "Close"}
                onClick={() => setMenuOpen(false)}
              >
                <X />
              </Button>
            </div>
            <DocsSidebarPanel
              locale={locale}
              onNavigate={() => setMenuOpen(false)}
              className="min-h-0 flex-1"
            />
          </DialogContentBase>
        </DialogPortal>
      </Dialog>

      <Suspense fallback={null}>
        <CommandMenu locale={locale} open={cmdOpen} onOpenChange={setCmdOpen} />
      </Suspense>
    </>
  );
}
