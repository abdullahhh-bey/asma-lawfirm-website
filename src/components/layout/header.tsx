"use client";

import Magnet from "@/components/react-bits/Magnet";
import PillNav from "@/components/react-bits/PillNav";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers";
import { firm, nav, services } from "@/lib/site";
import { slugify } from "@/lib/utils";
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
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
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
        className={`sticky top-0 z-50 overflow-visible border-b transition-all duration-500 ${
          scrolled
            ? "border-line/80 bg-ivory/90 shadow-[0_10px_30px_rgba(0,52,38,0.06)] backdrop-blur-xl"
            : "border-transparent bg-ivory/70 backdrop-blur-md"
        }`}
      >
        <div className="container-site flex items-center justify-between gap-4 py-3">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo.webp"
              alt="Asma Law Associates"
              width={120}
              height={66}
              className="h-10 w-auto object-contain"
              style={{ height: 38, width: "auto", overflow: "visible" }}
              priority
            />
            <span className="leading-tight">
              <span className="block whitespace-nowrap font-[family-name:var(--font-cormorant)] text-[1.25rem] font-semibold text-forest xl:text-[1.35rem]">
                {firm.name}
              </span>
              <span className="hidden whitespace-nowrap text-[11px] uppercase tracking-[0.18em] text-sage xl:block">
                {firm.tagline}
              </span>
            </span>
          </Link>
          <div className="hidden items-center gap-3 lg:flex">
            <PillNav items={nav} lang={lang} />
            <Magnet axis="x">
              <Button asChild>
                <Link href="/contact#contact-form">Book a Consultation</Link>
              </Button>
            </Magnet>
          </div>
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
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-line bg-white lg:hidden"
            >
              <div className="container-site flex flex-col gap-2 py-4">
                {nav.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index, duration: 0.28 }}
                  >
                    {item.href === "/services" ? (
                      <div>
                        <button
                          type="button"
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left transition-colors duration-300 ${
                            pathname.startsWith("/services")
                              ? "bg-mint text-forest"
                              : "text-forest hover:bg-mint"
                          }`}
                          onClick={() => setServicesOpen((value) => !value)}
                        >
                          {lang === "ur" ? item.ur : item.label}
                          <span className="text-sage">{servicesOpen ? "−" : "+"}</span>
                        </button>
                        {servicesOpen ? (
                          <div className="mt-1 grid gap-1 pl-3">
                            {services.map((service) => (
                              <Link
                                key={service.title}
                                href={`/services/${slugify(service.title)}`}
                                className="rounded-lg px-3 py-2 text-sm text-forest hover:bg-mint"
                              >
                                {service.title}
                              </Link>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        className={`block rounded-xl px-3 py-3 transition-colors duration-300 ${
                          pathname === item.href
                            ? "bg-mint text-forest"
                            : "text-forest hover:bg-mint"
                        }`}
                      >
                        {lang === "ur" ? item.ur : item.label}
                      </Link>
                    )}
                  </motion.div>
                ))}
                <Magnet axis="x" wrapperClassName="mt-2 w-full">
                  <Button asChild className="w-full">
                    <Link href="/contact#contact-form">Book a Consultation</Link>
                  </Button>
                </Magnet>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  );
}
