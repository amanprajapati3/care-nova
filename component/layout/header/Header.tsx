"use client";

import Image from "next/image";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiChevronDown, FiMenu, FiPhone, FiX } from "react-icons/fi";
import { site, type HealthcareHeaderData, type SectionProps } from "@/data";
import TopBar from "./TopBar";

// Nav items can optionally have `children` in the JSON -> dropdown works automatically
type NavChild = { label: string; href: string };
type NavItem = { label: string; href: string; children?: NavChild[] };

export default function Header({
  data,
  className = "",
}: SectionProps<HealthcareHeaderData>) {
  const content = data ?? site.header;
  const nav = content.nav as NavItem[];
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock body scroll when the drawer is open, close on Esc / when resized to desktop
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : href !== "#" && pathname.startsWith(href);
  const itemActive = (item: NavItem) =>
    isActive(item.href) || !!item.children?.some((c) => isActive(c.href));

  const logo = (
    <Link href="/" onClick={closeMobile} className="flex shrink-0 items-center">
      <Image src={content.site.logo.light} alt={content.site.siteName} width={180} height={54} priority className="h-[44px] w-auto object-contain sm:h-[54px]" />
    </Link>
  );

  const underline =
    "after:absolute after:-bottom-[10px] after:left-0 after:h-[2px] after:bg-[#0c7a86] after:transition-all after:duration-300";

  return (
    <>
      <TopBar className={className} />

      {/* ---------- Main header (sticky) ---------- */}
      <header
        className={`sticky top-0 z-50 border-b border-[#e3edf0] bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-[0_8px_24px_rgba(11,37,69,0.08)]" : ""
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-4 sm:h-[80px] sm:px-6">
          {logo}

          {/* Desktop nav */}
          <nav className="ml-12 hidden flex-1 lg:block">
            <ul className="flex items-center gap-8">
              {nav.map((item) => (
                <li key={item.label} className="group relative">
                  {item.children && item.children.length > 0 ? (
                    <>
                      <button
                        type="button"
                        className={`relative flex items-center gap-1 py-2 text-[15px] font-semibold transition-colors duration-300 hover:text-[#0c7a86] ${underline} ${
                          itemActive(item)
                            ? "text-[#0c7a86] after:w-full"
                            : "text-[#0b2545] after:w-0 group-hover:after:w-full"
                        }`}
                      >
                        {item.label}
                        <FiChevronDown className="text-base transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
                      </button>

                      <div className="invisible absolute left-0 top-full z-50 pt-4 opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                        <ul className="w-60 translate-y-2 rounded-xl border border-[#e3edf0] bg-white p-2 shadow-[0_20px_50px_rgba(11,37,69,0.14)] transition-transform duration-300 group-hover:translate-y-0 group-focus-within:translate-y-0">
                          {item.children.map((child) => (
                            <li key={child.label}>
                              <Link
                                href={child.href}
                                className={`block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors duration-200 hover:bg-[#e9f5f6] hover:text-[#0c7a86] ${
                                  isActive(child.href)
                                    ? "bg-[#e9f5f6] text-[#0c7a86]"
                                    : "text-[#0b2545]"
                                }`}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={`relative block py-2 text-[15px] font-semibold transition-colors duration-300 hover:text-[#0c7a86] ${underline} ${
                        itemActive(item)
                          ? "text-[#0c7a86] after:w-full"
                          : "text-[#0b2545] after:w-0 hover:after:w-full"
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* CTA (desktop) */}
          <Link
            href={content.site.ctaButton.href}
            className="hidden h-12 items-center rounded-lg bg-[#0c7a86] px-6 text-[15.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#09646e] hover:shadow-[0_10px_24px_rgba(12,122,134,0.35)] lg:inline-flex"
          >
            {content.site.ctaButton.label}
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#d6e6ea] text-2xl text-[#0b2545] transition-colors hover:bg-[#e9f5f6] lg:hidden"
          >
            <FiMenu />
          </button>
        </div>
      </header>

      {/* ---------- Mobile overlay ---------- */}
      <div
        onClick={closeMobile}
        className={`fixed inset-0 z-[60] bg-[#0b2545]/60 transition-opacity duration-300 lg:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* ---------- Mobile drawer (from left) ---------- */}
      <aside
        className={`fixed left-0 top-0 z-[70] flex h-full w-[310px] max-w-[88%] flex-col bg-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[72px] items-center justify-between border-b border-[#e3edf0] px-4">
          {logo}
          <button
            type="button"
            aria-label="Close menu"
            onClick={closeMobile}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d6e6ea] text-xl text-[#0b2545]"
          >
            <FiX />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-3">
          <ul>
            {nav.map((item) => {
              const isOpen = openDropdown === item.label;
              return (
                <li key={item.label} className="border-b border-[#eef3f5]">
                  {item.children && item.children.length > 0 ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                        className={`flex w-full items-center justify-between py-3.5 text-left text-[15.5px] font-semibold ${
                          itemActive(item) || isOpen ? "text-[#0c7a86]" : "text-[#0b2545]"
                        }`}
                      >
                        {item.label}
                        <FiChevronDown
                          className={`text-xl transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <div
                        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <ul className="overflow-hidden">
                          {item.children.map((child) => (
                            <li key={child.label}>
                              <Link
                                href={child.href}
                                onClick={closeMobile}
                                className="block py-2.5 pl-4 text-sm font-medium text-[#546a7f] transition-colors hover:text-[#0c7a86]"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                          <li className="h-2" />
                        </ul>
                      </div>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={closeMobile}
                      className={`block py-3.5 text-[15.5px] font-semibold transition-colors hover:text-[#0c7a86] ${
                        itemActive(item) ? "text-[#0c7a86]" : "text-[#0b2545]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="space-y-3 border-t border-[#e3edf0] p-4">
          <Link
            href={content.site.ctaButton.href}
            onClick={closeMobile}
            className="flex h-12 items-center justify-center rounded-lg bg-[#0c7a86] text-[15.5px] font-semibold text-white"
          >
            {content.site.ctaButton.label}
          </Link>
          <a
            href={site.topBar.phone.href}
            className="flex items-center justify-center gap-2 text-sm font-medium text-[#546a7f]"
          >
            <FiPhone />
            {site.topBar.phone.label}
          </a>
        </div>
      </aside>
    </>
  );
}