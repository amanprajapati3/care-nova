"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FaStar } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import ScrollReveal from "../common/ScrollReveal";
import { site, type HealthcareTestimonialData, type SectionProps } from "@/data";

export default function Testimonial({
  data,
  className = "",
  gridOnDesktop = false,
}: SectionProps<HealthcareTestimonialData> & { gridOnDesktop?: boolean }) {
  const content = data ?? site.testimonial;
  const items = content.testimonialItems;

  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(items.length > 1);

  const syncScrollState = () => {
    const el = trackRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanPrev(scrollLeft > 4);
    setCanNext(scrollLeft + clientWidth < scrollWidth - 4);
    const cards = Array.from(el.children) as HTMLElement[];
    if (!cards.length) return;
    let closestIdx = 0;
    let minDiff = Infinity;
    cards.forEach((card, idx) => {
      const diff = Math.abs(card.offsetLeft - scrollLeft);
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
  }, [items.length]);

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(index, items.length - 1));
    const targetCard = el.children[clamped] as HTMLElement | undefined;
    if (!targetCard) return;
    el.scrollTo({ left: targetCard.offsetLeft, behavior: "smooth" });
  };

  return (
    <section className={`overflow-x-clip bg-white pt-8 md:pt-12 ${className}`}>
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

        <div className="relative mt-10 lg:mt-12">
          {!gridOnDesktop && (
            <>
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex - 1)}
                disabled={!canPrev}
                aria-label="Previous testimonial"
                className="absolute -left-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#d8e8ec] bg-white text-[#0b2545] shadow-[0_8px_24px_rgba(11,37,69,0.12)] transition-all duration-300 hover:border-[#0c7a86] hover:bg-[#0c7a86] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#d8e8ec] disabled:hover:bg-white disabled:hover:text-[#0b2545] md:flex lg:-left-5"
              >
                <FiChevronLeft className="text-xl" />
              </button>
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex + 1)}
                disabled={!canNext}
                aria-label="Next testimonial"
                className="absolute -right-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#d8e8ec] bg-white text-[#0b2545] shadow-[0_8px_24px_rgba(11,37,69,0.12)] transition-all duration-300 hover:border-[#0c7a86] hover:bg-[#0c7a86] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#d8e8ec] disabled:hover:bg-white disabled:hover:text-[#0b2545] md:flex lg:-right-5"
              >
                <FiChevronRight className="text-xl" />
              </button>
            </>
          )}

          <div
            ref={trackRef}
            onScroll={syncScrollState}
            className={
              gridOnDesktop
                ? "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                : "flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            }
          >
            {items.map((item, idx) => (
              <ScrollReveal
                key={item.id}
                direction="up"
                distance={24}
                delay={idx * 90}
                duration={600}
                className={
                  gridOnDesktop
                    ? "h-full"
                    : "w-full shrink-0 snap-start md:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]"
                }
              >
                <div className="group flex h-full w-full flex-col rounded-2xl border border-[#d8e8ec] bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(12,122,134,0.14)] lg:p-[30px]">
                  <div className="flex gap-1 text-[18px] text-[#c9b08c]">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <FaStar
                        key={i}
                        className="transition-transform duration-300 group-hover:scale-110"
                        style={{ transitionDelay: `${i * 40}ms` }}
                      />
                    ))}
                  </div>
                  <p className="mt-5 text-base leading-[1.75] text-[#0b2545] lg:text-[17px]">
                    “{item.quote}”
                  </p>
                  <div className="mt-auto flex items-center gap-3 pt-7">
                    <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#0c7a86] to-[#1596a8] text-sm font-bold text-white">
                      {item.initial}
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="44px"
                        className="object-cover"
                        onError={(e) => (e.currentTarget.style.display = "none")}
                      />
                    </span>
                    <div>
                      <p className="text-[15.5px] font-bold text-[#0b2545]">{item.name}</p>
                      <p className="text-[13.5px] text-[#546a7f]">{item.role}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {!gridOnDesktop && (
          <div
            className="mt-6 flex items-center justify-center gap-2 md:hidden"
            role="tablist"
            aria-label="Testimonial slides"
          >
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToIndex(idx)}
                  aria-label={`Go to testimonial ${idx + 1}`}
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
        )}
      </div>
    </section>
  );
}