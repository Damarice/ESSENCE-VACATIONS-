"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { site } from "@/data/site";
import type { NavItem } from "@/lib/nav";

export function Navbar({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileSub, setMobileSub] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setOpen(false);
    setOpenMenu(null);
    setMobileSub(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setOpen(false);
        setMobileSub(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const active = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-navy/10 bg-ivory/95 text-navy shadow-sm backdrop-blur-md transition-all duration-500">
      <nav aria-label="Main" className="mx-auto flex h-20 max-w-[1380px] items-center justify-between px-5 md:px-8">
        <Link href="/" className="flex h-16 items-center" aria-label={`${site.name} home`}>
          <Image
            src="/brand/essence-logo-transparent.png"
            alt={`${site.name} logo`}
            width={1131}
            height={553}
            className="h-[3.8rem] w-auto"
          />
        </Link>

        <ul className="hidden items-center gap-5 xl:flex">
          {items.map((item) => {
            const hasMenu = !!item.menu?.length;
            const isOpen = openMenu === item.label;
            return (
              <li
                key={item.href}
                className="relative"
                onMouseEnter={() => setOpenMenu(hasMenu ? item.label : null)}
                onMouseLeave={() => setOpenMenu(null)}
                onFocus={() => setOpenMenu(hasMenu ? item.label : null)}
                onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenMenu(null); }}
              >
                <Link
                  href={item.href}
                  aria-current={active(item.href) ? "page" : undefined}
                  aria-haspopup={hasMenu ? "true" : undefined}
                  aria-expanded={hasMenu ? isOpen : undefined}
                  className={`flex items-center gap-1 py-7 text-xs font-semibold uppercase tracking-[0.12em] transition-colors hover:text-safari ${active(item.href) || isOpen ? "text-safari underline decoration-gold underline-offset-8" : "text-navy"}`}
                >
                  {item.label}
                  {hasMenu && <ChevronDown className={`h-3 w-3 transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden />}
                </Link>
                <AnimatePresence>
                  {hasMenu && isOpen && (
                    <motion.div initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: reduceMotion ? 0 : 0.2 }} className="absolute left-1/2 top-full -translate-x-1/2">
                      <ul className="max-h-[70vh] min-w-[17rem] overflow-y-auto border-t-2 border-gold bg-navy px-5 py-4 text-white shadow-luxury">
                        {item.menu!.map((menuItem) => (
                          <li key={menuItem.href}>
                            <Link href={menuItem.href} aria-current={pathname === menuItem.href ? "page" : undefined} className={`block py-2 text-xs uppercase tracking-[0.12em] transition-colors hover:text-gold ${pathname === menuItem.href ? "text-gold" : ""}`}>
                              {menuItem.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <Link href="/plan-your-trip" className="hidden bg-gold px-5 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:bg-white md:inline-block">Plan Your Journey</Link>
          <button type="button" className="p-2.5 xl:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((value) => !value)}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={reduceMotion ? false : { opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: reduceMotion ? 0 : 0.3 }} className="fixed inset-x-0 top-20 h-[calc(100svh-5rem)] overflow-y-auto bg-ivory px-6 py-6 text-navy xl:hidden">
            <ul>
              {items.map((item) => {
                const hasMenu = !!item.menu?.length;
                const expanded = mobileSub === item.label;
                return (
                  <li key={item.href} className="border-b border-navy/10">
                    <div className="flex items-center justify-between">
                      <Link href={item.href} className="flex-1 py-4 font-heading text-2xl">{item.label}</Link>
                      {hasMenu && (
                        <button type="button" onClick={() => setMobileSub(expanded ? null : item.label)} aria-expanded={expanded} aria-label={`${expanded ? "Collapse" : "Expand"} ${item.label} menu`} className="p-3">
                          <ChevronDown className={`h-5 w-5 transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden />
                        </button>
                      )}
                    </div>
                    <AnimatePresence initial={false}>
                      {hasMenu && expanded && (
                        <motion.ul initial={reduceMotion ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.25 }} className="overflow-hidden pb-3 pl-3">
                          {item.menu!.map((menuItem) => (
                            <li key={menuItem.href}><Link href={menuItem.href} className="block py-2 text-sm text-navy/75">{menuItem.label}</Link></li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
            <Link href="/plan-your-trip" className="mt-6 flex justify-center bg-gold px-5 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-navy">Plan Your Journey</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
