"use client";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers";
import { firm, nav } from "@/lib/site";
import { Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Header() {
  const pathname = usePathname();
  const { lang, toggle } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <div className="bg-forest text-[13px] text-[#e5f4ee]">
        <div className="container-site flex items-center justify-between gap-4 py-2">
          <a href={firm.phoneHref} className="inline-flex items-center gap-2 transition-opacity duration-300 hover:opacity-80">
            <Phone size={14} />
            {firm.phone}
          </a>
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${firm.email}`}
              className="hidden transition-opacity duration-300 hover:opacity-80 sm:inline"
            >
              {firm.email}
            </a>
            <button
              type="button"
              onClick={toggle}
              className="rounded-full border border-white/20 px-3 py-1 text-xs tracking-wide transition-colors duration-300 hover:border-gold hover:text-gold-soft"
            >
              {lang === "en" ? "اردو" : "English"}
            </button>
          </div>
        </div>
      </div>
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-500 ${
          scrolled
            ? "border-line/80 bg-ivory/90 shadow-[0_10px_30px_rgba(0,52,38,0.06)] backdrop-blur-xl"
            : "border-transparent bg-ivory/70 backdrop-blur-md"
        }`}
      >
        <div className="container-site flex items-center justify-between gap-4 py-3">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.webp"
              alt="Asma Law Associates"
              width={72}
              height={40}
              className="h-11 w-auto rounded-full bg-black object-contain"
              priority
            />
            <span className="leading-tight">
              <span className="block font-[family-name:var(--font-cormorant)] text-[1.35rem] font-semibold text-forest">
                {firm.name}
              </span>
              <span className="block text-[11px] uppercase tracking-[0.18em] text-sage">
                {firm.tagline}
              </span>
            </span>
          </Link>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-[14px] font-medium transition-colors duration-300 ${
                    active ? "text-forest" : "text-muted hover:text-forest"
                  }`}
                >
                  {lang === "ur" ? item.ur : item.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-500 ${
                      active ? "w-full" : "w-0"
                    }`}
                  />
                </Link>
              );
            })}
            <Button asChild>
              <Link href="/contact#contact-form">Book a Consultation</Link>
            </Button>
          </nav>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white lg:hidden"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        <AnimatePresence>
          {open ? (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-line bg-white lg:hidden"
            >
              <div className="container-site flex flex-col gap-2 py-4">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-xl px-3 py-3 text-forest transition-colors duration-300 hover:bg-mint"
                  >
                    {lang === "ur" ? item.ur : item.label}
                  </Link>
                ))}
                <Button asChild className="mt-2">
                  <Link href="/contact#contact-form">Book a Consultation</Link>
                </Button>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  );
}
