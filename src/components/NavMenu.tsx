"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState, type ReactNode } from "react";

type Item = { href: string; label: string };

/** Primary navigation. On narrow screens it collapses into a disclosure button. */
export function NavMenu({
  items,
  label,
  openLabel,
  closeLabel,
  children,
}: {
  items: Item[];
  label: string;
  openLabel: string;
  closeLabel: string;
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const id = useId();

  // Close after navigating, and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="menu-button__bars" aria-hidden="true" data-open={open} />
        {open ? closeLabel : openLabel}
      </button>
      <div id={id} className="nav" data-open={open}>
        <nav aria-label={label}>
          <ul className="nav__list">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="nav__link" aria-current={pathname === item.href ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {children}
      </div>
    </>
  );
}
