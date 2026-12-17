"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import ScrollReveal from "../common/ScrollReveal";
import { site, type HealthcareDoctorsData, type SectionProps } from "@/data";

const avatarGradients = [
  "from-[#0c7a86] to-[#1596a8]",
  "from-[#0b5f78] to-[#22a8b4]",
  "from-[#13899a] to-[#38a6ae]",
  "from-[#2a9aa5] to-[#4cc0cb]",
];

const socialMeta = {
  facebook: {
    Icon: FaFacebookF,
    label: "Facebook",
    colorClass: "text-[#1877F2] hover:bg-[#1877F2] hover:text-white",
  },
  x: {
    Icon: FaXTwitter,
    label: "X",
    colorClass: "text-[#111827] hover:bg-[#111827] hover:text-white",
  },
  linkedin: {
    Icon: FaLinkedinIn,
    label: "LinkedIn",
    colorClass: "text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white",
  },
  instagram: {
    Icon: FaInstagram,
    label: "Instagram",
    colorClass: "text-[#E4405F] hover:bg-[#E4405F] hover:text-white",
  },
} as const;

export default function Doctors({
  data,
  className = "",
  showButton = true,
  gridOnDesktop = false,
}: SectionProps<HealthcareDoctorsData> & { showButton?: boolean; gridOnDesktop?: boolean }) {
  const content = data ?? site.doctors;
  const doctors = content.doctors;

  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(doctors.length > 1);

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
  }, [doctors.length]);

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(index, doctors.length - 1));
    const targetCard = el.children[clamped] as HTMLElement | undefined;
    if (!targetCard) return;
    el.scrollTo({ left: targetCard.offsetLeft, behavior: "smooth" });
  };

  return (
    <section className={`overflow-x-clip bg-white py-10 lg:py-14 ${className}`}>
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
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex - 1)}
              disabled={!canPrev}
              aria-label="Previous doctor"
              className="absolute -left-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#d8e8ec] bg-white text-[#0b2545] shadow-[0_8px_24px_rgba(11,37,69,0.12)] transition-all duration-300 hover:border-[#0c7a86] hover:bg-[#0c7a86] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#d8e8ec] disabled:hover:bg-white disabled:hover:text-[#0b2545] md:flex lg:-left-5"
            >
              <FiChevronLeft className="text-xl" />
            </button>
          )}

          <div
            ref={trackRef}
            onScroll={syncScrollState}
            className={
              gridOnDesktop
                ? "flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0"
                : "flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            }
          >
            {doctors.map((doc, i) => (
              <ScrollReveal
                key={doc.id}
                direction="up"
                distance={24}
                delay={i * 85}
                duration={600}
                className={`w-full shrink-0 snap-start sm:w-[calc((100%-24px)/2)] ${
                  gridOnDesktop ? "h-full lg:w-auto" : "lg:w-[calc((100%-72px)/4)]"
                }`}
              >
                <div className="group relative flex h-full w-full min-h-[430px] flex-col overflow-hidden rounded-3xl border border-[#d8e8ec] bg-white shadow-[0_10px_30px_rgba(11,37,69,0.06)] transition-all duration-500 ease-out hover:-translate-y-2 hover:scale-[1.015] hover:border-[#0c7a86]/60 hover:shadow-[0_35px_80px_-25px_rgba(12,122,134,0.55)] hover:ring-4 hover:ring-[#0c7a86]/10">
                  <span className="absolute left-0 top-0 z-30 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-[#0c7a86] via-[#52bdc8] to-[#0b2545] transition-transform duration-500 ease-out group-hover:scale-x-100" />

                  <Link
                    href={doc.href}
                    aria-label={doc.name}
                    className={`relative block h-[210px] w-full overflow-hidden bg-gradient-to-br ${avatarGradients[i % avatarGradients.length]}`}
                  >
                    <span className="absolute inset-0 flex items-center justify-center text-[46px] font-bold text-white/80">
                      {doc.initials}
                    </span>
                    <Image
                      src={doc.image}
                      alt={doc.name}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-1"
                      onError={(e) => (e.currentTarget.style.display = "none")}
                    />
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06182c]/60 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-45" />
                    <span className="absolute right-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#0b2545]/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white shadow-[0_8px_20px_rgba(6,24,44,0.25)] backdrop-blur transition-all duration-500 group-hover:bg-[#0c7a86]">
                      <span className="text-white/60">{doc.experiencePrefix ?? "EXP"}</span>
                      {doc.experience}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col px-6 pb-6 pt-6 text-left">
                    <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#0c7a86] transition-colors duration-300 group-hover:text-[#52bdc8]">
                      {doc.specialty}
                    </p>
                    <h3 className="mt-2 text-[20px] font-bold leading-tight text-[#0b2545] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#0c7a86]">
                      {doc.name}
                    </h3>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {doc.social.map((item) => {
                        const meta =
                          socialMeta[item.name as keyof typeof socialMeta] ??
                          socialMeta.linkedin;
                        const Icon = meta.Icon;
                        return (
                          <a
                            key={item.name}
                            href={item.href}
                            aria-label={`${doc.name} on ${meta.label}`}
                            target={item.href.startsWith("http") ? "_blank" : undefined}
                            rel={
                              item.href.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e3edf0] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-transparent hover:shadow-[0_10px_20px_rgba(11,37,69,0.18)] ${meta.colorClass}`}
                          >
                            <Icon className="h-4 w-4" />
                          </a>
                        );
                      })}
                    </div>

                    <Link
                      href={doc.href}
                      className="group/button mt-auto inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0c7a86] text-[15px] font-semibold text-white shadow-[0_12px_26px_rgba(12,122,134,0.22)] transition-all duration-500 hover:-translate-y-1 hover:bg-[#0b2545] hover:shadow-[0_18px_34px_rgba(11,37,69,0.28)]"
                    >
                      {doc.buttonLabel}
                      <FiArrowRight className="text-base transition-transform duration-300 group-hover/button:translate-x-1.5" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {!gridOnDesktop && (
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              disabled={!canNext}
              aria-label="Next doctor"
              className="absolute -right-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#d8e8ec] bg-white text-[#0b2545] shadow-[0_8px_24px_rgba(11,37,69,0.12)] transition-all duration-300 hover:border-[#0c7a86] hover:bg-[#0c7a86] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#d8e8ec] disabled:hover:bg-white disabled:hover:text-[#0b2545] md:flex lg:-right-5"
            >
              <FiChevronRight className="text-xl" />
            </button>
          )}
        </div>

        <div
          className={`mt-6 flex items-center justify-center gap-2 ${gridOnDesktop ? "lg:hidden" : "md:hidden"}`}
          role="tablist"
          aria-label="Doctor slides"
        >
          {doctors.map((doc, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-label={`Go to ${doc.name}`}
                aria-selected={isActive}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  isActive ? "w-7 bg-[#0c7a86]" : "w-2.5 bg-[#0c7a86]/25 hover:bg-[#0c7a86]/50"
                }`}
              />
            );
          })}
        </div>

        {showButton && (
          <ScrollReveal direction="up" distance={16} delay={150} duration={600}>
            <div className="mt-10 text-center">
              <Link
                href={content.button.href}
                className="inline-flex h-[52px] items-center justify-center rounded-lg border-2 border-[#0c7a86] bg-white px-7 text-base font-semibold text-[#0c7a86] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0c7a86] hover:text-white"
              >
                {content.button.label}
              </Link>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}