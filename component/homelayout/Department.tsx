"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  FiActivity,
  FiArrowRight,
  FiEye,
  FiHeart,
  FiShield,
  FiUser,
  FiZap,
} from "react-icons/fi";
import ScrollReveal from "../common/ScrollReveal";
import { site, type HealthcareDepartmentsData, type SectionProps } from "@/data";

// icons are matched by card order (same order as the JSON): Cardiology, Neurology,
// Ophthalmology, Pediatrics, Diagnostics, General Medicine
const icons = [FiHeart, FiZap, FiEye, FiUser, FiActivity, FiShield];

export default function Departments({
  data,
  className = "",
  gridOnDesktop = false,
}: SectionProps<HealthcareDepartmentsData> & { gridOnDesktop?: boolean }) {
  const content = data ?? site.departments;
  const departments = content.departments;

  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const syncScrollState = () => {
    const el = trackRef.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    if (!cards.length) return;

    let closestIdx = 0;
    let minDiff = Infinity;
    cards.forEach((card, idx) => {
      const diff = Math.abs(card.offsetLeft - el.scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  };

  useEffect(() => {
    syncScrollState();
    window.addEventListener("resize", syncScrollState);
    return () => window.removeEventListener("resize", syncScrollState);
  }, [departments.length]);

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(index, departments.length - 1));
    const targetCard = el.children[clamped] as HTMLElement | undefined;
    if (!targetCard) return;
    el.scrollTo({ left: targetCard.offsetLeft, behavior: "smooth" });
  };

  return (
    <section className={`overflow-x-clip bg-white pt-8 lg:pt-12 ${className}`}>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <ScrollReveal direction="up" distance={22} duration={650}>
          <div className="mx-auto max-w-[560px] text-center">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#0c7a86]">
              {content.badge}
            </p>
            <h2 className="mt-1 text-[30px] font-bold leading-tight tracking-[-0.01em] text-[#0b2545] sm:text-[34px] lg:text-[38px]">
              {content.title}
            </h2>
            {content.description && (
              <p className="mx-auto mt-1 max-w-[520px] text-base leading-relaxed text-[#546a7f] lg:text-[17px]">
                {content.description}
              </p>
            )}
          </div>
        </ScrollReveal>

        <div
          ref={trackRef}
          onScroll={syncScrollState}
          className={`mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${gridOnDesktop ? "lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0" : ""}`}
        >
          {departments.map((item, i) => {
            const Icon = icons[i] ?? FiHeart;
            return (
              <ScrollReveal
                key={item.id}
                direction="up"
                distance={24}
                delay={i * 80}
                duration={600}
                className={`w-full shrink-0 snap-start sm:w-[calc((100%-24px)/2)] ${gridOnDesktop ? "h-full lg:w-auto" : ""}`}
              >
                <Link
                  href={item.href}
                  className="group flex h-full w-full flex-col rounded-2xl border border-[#d8e8ec] bg-white p-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0c7a86]/40 hover:shadow-[0_18px_40px_rgba(12,122,134,0.12)] sm:p-5"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-[14px] bg-[#e6f4f5] text-[26px] text-[#0c7a86] transition-all duration-300 group-hover:bg-[#0c7a86] group-hover:text-white">
                    <Icon />
                  </span>
                  <h3 className="mt-2 text-[20px] font-semibold text-[#0b2545] lg:text-[21px]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[15.5px] leading-[1.6] text-[#546a7f]">
                    {item.desc}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-3 text-sm font-bold text-[#0c7a86]">
                    {item.label}
                    <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1.5" />
                  </span>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>

        <div
          className={`mt-6 flex items-center justify-center gap-2 ${gridOnDesktop ? "lg:hidden" : "md:hidden"}`}
          role="tablist"
          aria-label="Department slides"
        >
          {departments.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-label={`Go to ${item.title}`}
                aria-selected={isActive}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-7 bg-[#0c7a86]"
                    : "w-2.5 bg-[#0c7a86]/25 hover:bg-[#0c7a86]/50"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}