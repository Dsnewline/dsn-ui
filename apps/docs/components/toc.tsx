"use client";

import { useEffect, useState } from "react";
import { cn } from "@dsnewline/utils";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";

export type TocItem = { id: string; title: string };

export function TableOfContents({ locale, items }: { locale: Locale; items: TocItem[] }) {
  const t = getDictionary(locale);
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    if (!items.length) return;

    const root =
      (document.querySelector("[data-docs-scroll]") as HTMLElement | null) ??
      (document.querySelector("main .dsn-scroll") as HTMLElement | null);

    const getScrollTop = () => (root ? root.scrollTop : window.scrollY);
    const getViewportHeight = () => (root ? root.clientHeight : window.innerHeight);

    const updateActive = () => {
      const offset = getScrollTop() + 96;
      let current = items[0]?.id;

      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = root
          ? el.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop
          : el.offsetTop;
        if (top <= offset) current = item.id;
      }

      const scrollEl = root ?? document.documentElement;
      const nearBottom =
        scrollEl.scrollHeight - getScrollTop() - getViewportHeight() < 80;
      if (nearBottom) {
        current = items[items.length - 1]?.id;
      }

      if (current) setActive(current);
    };

    updateActive();
    const target: HTMLElement | Window = root ?? window;
    target.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      target.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [items]);

  if (!items.length) return null;

  return (
    <aside className="sticky top-4">
      <p className="mb-2 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
        {t.docs.onThisPage}
      </p>
      <ul className="space-y-1.5 border-l border-border">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={cn(
                "-ml-px block border-l-2 pl-3 text-[12px] transition-colors",
                active === item.id
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
              onClick={() => setActive(item.id)}
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
