"use client";

import {
  BookOpen,
  Home,
  Info,
  Menu,
  Search,
  Stethoscope,
  UserRound,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils/cn";

const dockLinks = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/vets", icon: Search, label: "Vets" },
  { href: "/about", icon: Info, label: "About" },
  { href: "/articles", icon: BookOpen, label: "Articles" },
] as const;

const menuLinks = [
  ...dockLinks,
  { href: "/apply-as-vet", icon: Stethoscope, label: "Join as a Vet" },
  { href: "/login", icon: UserRound, label: "Log in" },
  { href: "/register", icon: UserRound, label: "Join Now" },
] as const;

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MobilePublicNav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <div className="mobile-nav-safe pointer-events-none fixed inset-x-3 z-[120] lg:hidden">
      <button
        aria-label="Close navigation menu"
        className={cn(
          "pointer-events-auto fixed inset-0 -z-10 bg-[#10231a]/15 backdrop-blur-[2px] transition-opacity duration-300",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={() => setIsOpen(false)}
        tabIndex={isOpen ? 0 : -1}
        type="button"
      />
      <div
        aria-hidden={!isOpen}
        className={cn(
          "pointer-events-auto mb-3 origin-bottom overflow-hidden rounded-[2rem] border border-black/5 bg-white/95 shadow-[0_20px_40px_rgba(0,0,0,0.10)] backdrop-blur-xl transition-all duration-300 ease-out",
          isOpen
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible pointer-events-none translate-y-3 scale-[0.98] opacity-0",
        )}
        id="mobile-public-menu"
      >
        <div className="grid max-h-[calc(100svh-6.5rem)] grid-cols-2 gap-2 overflow-y-auto overscroll-contain p-3">
          {menuLinks.map((item) => {
            const Icon = item.icon;
            const isActive = isActivePath(pathname, item.href);

            return (
              <Link
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition",
                  isActive
                    ? "bg-[#0f8a5f] text-white"
                    : "bg-[#f2f6f3] text-[#53635a] hover:bg-[#e4f1ea] hover:text-[#0d6f4d]",
                )}
                href={item.href}
                key={item.href}
                onClick={() => setIsOpen(false)}
              >
                <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      <nav
        aria-label="Mobile public navigation"
        className="pointer-events-auto grid grid-cols-5 items-center gap-1 rounded-full border border-[#dbe4df] bg-white/94 p-1.5 shadow-[0_18px_36px_rgba(16,35,26,0.16)] backdrop-blur-xl"
      >
        {dockLinks.map((item) => {
          const Icon = item.icon;
          const isActive = isActivePath(pathname, item.href);

          return (
            <Link
              aria-current={isActive ? "page" : undefined}
              aria-label={item.label}
              className={cn(
                "flex min-w-0 items-center justify-center rounded-full px-2 py-3 transition",
                isActive
                  ? "bg-[#0f8a5f] text-white shadow-lg shadow-[#0f8a5f]/20"
                  : "text-[#65736b] hover:bg-[#e4f1ea] hover:text-[#0d6f4d]",
              )}
              href={item.href}
              key={item.href}
              onClick={() => setIsOpen(false)}
            >
              <Icon aria-hidden="true" className="h-5 w-5" />
            </Link>
          );
        })}

        <button
          aria-expanded={isOpen}
          aria-controls="mobile-public-menu"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className={cn(
            "flex min-w-0 items-center justify-center rounded-full px-2 py-3 transition",
            isOpen
              ? "bg-[#10231a] text-white"
              : "text-[#65736b] hover:bg-[#e4f1ea] hover:text-[#0d6f4d]",
          )}
          onClick={() => setIsOpen((current) => !current)}
          type="button"
        >
          {isOpen ? (
            <X aria-hidden="true" className="h-5 w-5" />
          ) : (
            <Menu aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </nav>
    </div>
  );
}
