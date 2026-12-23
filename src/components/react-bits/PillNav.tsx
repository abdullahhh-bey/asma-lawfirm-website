"use client";

import { services } from "@/lib/site";
import { slugify } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type NavItem = {
  href: string;
  label: string;
  ur: string;
};

export default function PillNav({
  items,
  lang,
}: {
  items: readonly NavItem[];
  lang: "en" | "ur";
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [hovered, setHovered] = useState<string | null>(null);
  const [pressed, setPressed] = useState<string | null>(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const current = hovered ?? (pathname.startsWith("/services") ? "/services" : pathname);

  useEffect(() => {
    items.forEach((item) => router.prefetch(item.href));
    services.forEach((service) => router.prefetch(`/services/${slugify(service.title)}`));
  }, [items, router]);

  return (
    <nav
      className="relative hidden items-center gap-0.5 lg:flex"
      aria-label="Main"
      onMouseLeave={() => {
        setHovered(null);
        setServicesOpen(false);
      }}
    >
      {items.map((item) => {
        const active =
          item.href === "/services"
            ? pathname.startsWith("/services")
            : pathname === item.href;
        const lit = current === item.href;
        const label = lang === "ur" ? item.ur : item.label;
        const isServices = item.href === "/services";

        return (
          <div
            key={item.href}
            className="group relative"
            onMouseEnter={() => {
              setHovered(item.href);
              setServicesOpen(isServices);
            }}
          >
            <Link
              href={item.href}
              prefetch
              onFocus={() => {
                setHovered(item.href);
                setServicesOpen(isServices);
              }}
              onPointerDown={() => setPressed(item.href)}
              onPointerUp={() => setPressed(null)}
              className="relative whitespace-nowrap rounded-full px-2.5 py-2 text-[13.5px] font-medium outline-none"
            >
              {lit ? (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-[rgba(0,52,38,0.08)]"
                  transition={{ type: "spring", stiffness: 460, damping: 36, mass: 0.7 }}
                />
              ) : null}
              <motion.span
                className="relative z-10 inline-block"
                animate={{
                  y: pressed === item.href ? 1 : lit ? -1 : 0,
                  scale: pressed === item.href ? 0.97 : 1,
                  color: lit || active ? "#003426" : "#4d5a55",
                }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                {label}
              </motion.span>
              {lit ? (
                <motion.span
                  layoutId="nav-gold"
                  className="absolute inset-x-2.5 bottom-1 h-[2px] rounded-full bg-[#c4a46a]"
                  transition={{ type: "spring", stiffness: 460, damping: 36, mass: 0.7 }}
                />
              ) : null}
            </Link>
            {isServices ? (
              <div
                className={`absolute left-1/2 top-full z-50 mt-3 w-[540px] -translate-x-1/2 rounded-[22px] border border-line bg-white/95 p-4 shadow-[var(--shadow)] backdrop-blur-xl transition-all duration-200 ${
                  servicesOpen
                    ? "visible translate-y-0 opacity-100"
                    : "invisible translate-y-2 opacity-0 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100"
                }`}
              >
                <div className="grid grid-cols-2 gap-1">
                  {services.map((service) => (
                    <Link
                      key={service.title}
                      href={`/services/${slugify(service.title)}`}
                      className="rounded-xl px-3 py-2.5 text-sm text-forest transition-colors duration-300 hover:bg-mint"
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
                <Link
                  href="/services"
                  className="mt-2 block rounded-xl px-3 py-2 text-sm font-semibold text-sage hover:bg-mint"
                >
                  View all practice areas
                </Link>
              </div>
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}
