"use client";

import Image from "next/image";

import { useEffect, useRef, useState } from "react";
import { site, type HealthcareStatsData, type SectionProps } from "@/data";

const DEFAULT_HEADING = "Trusted by Millions for Better Healthcare";
const DEFAULT_IMAGE = {
  src: "/img3.webp",
  alt: "Modern hospital patient room with medical care equipment",
};

function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function CountUp({
  value,
  suffix,
  start,
}: {
  value: string;
  suffix: string;
  start: boolean;
}) {
  const [current, setCurrent] = useState(0);

  const cleaned = value.replace(/,/g, "").trim();
  const target = Number.parseFloat(cleaned) || 0;
  const decimals = cleaned.includes(".") ? cleaned.split(".")[1].length : 0;

  useEffect(() => {
    if (!start) return;
    const duration = 1800;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setCurrent(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [start, target]);

  const formatted =
    decimals > 0
      ? current.toLocaleString("en-US", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      : Math.round(current).toLocaleString("en-US");

  return (
    <>
      {formatted}
      {suffix}
    </>
  );
}

export default function Stats({ data, className = "" }: SectionProps<HealthcareStatsData>) {
  const content = data ?? site.stats;
  const { ref, inView } = useInView<HTMLElement>();

  const heading =
    "heading" in content && typeof content.heading === "string"
      ? content.heading
      : DEFAULT_HEADING;

  const image =
    "image" in content && content.image && typeof content.image === "object"
      ? (content.image as { src: string; alt: string })
      : DEFAULT_IMAGE;

  return (
    <section
      ref={ref}
      className={`bg-white px-4 pt-8 sm:px-6 lg:px-8 md:pt-12 ${className}`}
    >
      <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[24px] bg-[#06182c] shadow-[0_20px_50px_-15px_rgba(6,24,44,0.35)]">
        {/* Right-side medical image with smooth navy gradient blend */}
        <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[55%]">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-center opacity-35 lg:opacity-75" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #06182c 0%, rgba(6,24,44,0.92) 28%, rgba(6,24,44,0.48) 65%, rgba(6,24,44,0.22) 100%)",
            }}
          />
        </div>

        {/* Main heading and 4-column stats row */}
        <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
          <h2
            className={`max-w-xl text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-white transition-all duration-700 sm:text-[32px] lg:text-[38px] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            {heading}
          </h2>

          <div className="mt-8 grid grid-cols-2 divide-white/15 sm:mt-10 lg:max-w-[740px] lg:grid-cols-4 lg:divide-x">
            {content.items.map((item, i) => (
              <div
                key={item.id}
                className={`group flex flex-col items-center justify-center px-3 py-3 text-center transition-all duration-700 sm:px-5 ${
                  i % 2 === 1 ? "border-l border-white/15 lg:border-l-0" : ""
                } ${i >= 2 ? "border-t border-white/15 pt-5 lg:border-t-0 lg:pt-3" : ""} ${
                  inView ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                }`}
                style={{ transitionDelay: `${120 + i * 110}ms` }}
              >
                <p className="text-[28px] font-bold leading-none tracking-[-0.01em] text-white transition-transform duration-300 group-hover:scale-105 sm:text-[34px] lg:text-[38px]">
                  <CountUp value={item.number} suffix={item.suffix} start={inView} />
                </p>
                <p className="mt-2 text-[13px] font-medium text-slate-300 sm:text-[14px]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}