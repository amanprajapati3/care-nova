"use client";

import Link from "next/link";
import {
  FiBriefcase,
  FiClock,
  FiHeart,
  FiMapPin,
  FiTrendingUp,
  FiUserCheck,
} from "react-icons/fi";
import ScrollReveal from "@/component/common/ScrollReveal";
import { site, type HealthcareCareersData, type SectionProps } from "@/data";

type BenefitItem = HealthcareCareersData["benefits"]["items"][number];

function renderBenefitIcon(icon: BenefitItem["icon"]) {
  switch (icon) {
    case "growth":
      return <FiTrendingUp className="h-7 w-7 text-[#0c7a86]" />;
    case "balance":
      return <FiClock className="h-7 w-7 text-[#0c7a86]" />;
    case "culture":
      return <FiUserCheck className="h-7 w-7 text-[#0c7a86]" />;
    case "heart":
    default:
      return <FiHeart className="h-7 w-7 text-[#0c7a86]" />;
  }
}

function AnimatedDottedArrow() {
  return (
    <svg
      viewBox="0 0 64 24"
      fill="none"
      className="h-6 w-14 overflow-visible text-[#0c7a86]"
      aria-hidden="true"
    >
      <line
        x1="2"
        y1="12"
        x2="50"
        y2="12"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="3 6"
        className="animate-dotted-line"
      />
      <path
        d="M45 6.5L53 12L45 17.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-dotted-head"
      />
    </svg>
  );
}

export default function CareersSection({
  data,
  className = "",
}: SectionProps<HealthcareCareersData>) {
  const content = data ?? site.careers;

  return (
    <div className={className}>
      {/* Infinite dotted arrow animations */}
      <style jsx>{`
        @keyframes dottedDashFlow {
          0% {
            stroke-dashoffset: 18;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }

        @keyframes dottedHeadNudge {
          0%,
          100% {
            transform: translateX(0px);
            opacity: 0.7;
          }
          50% {
            transform: translateX(3px);
            opacity: 1;
          }
        }

        .animate-dotted-line {
          animation: dottedDashFlow 0.9s linear infinite;
        }

        .animate-dotted-head {
          animation: dottedHeadNudge 1.2s ease-in-out infinite;
        }
      `}</style>

      {/* Band 1: WHY CARENOVA - Build a meaningful career with us */}
      <section className="overflow-x-clip bg-white py-9 sm:py-11 lg:py-12">
        <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={22} duration={650}>
            <div className="mx-auto max-w-[620px] text-center">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.18em] text-[#0c7a86]">
                {content.benefits.badge}
              </p>
              <h2 className="mt-1 text-[28px] font-bold leading-tight tracking-[-0.015em] text-[#0b2545] sm:text-[34px] lg:text-[38px]">
                {content.benefits.title}
              </h2>
              <p className="mx-auto mt-1.5 max-w-[540px] text-[15px] leading-relaxed text-[#546a7f]">
                {content.benefits.description}
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {content.benefits.items.map((item, idx) => (
              <ScrollReveal
                key={item.id}
                direction="up"
                distance={24}
                delay={idx * 80}
                duration={600}
                className="h-full"
              >
                <div className="group relative h-full overflow-hidden rounded-[20px] border border-[#dcecef] bg-white p-6 shadow-[0_8px_24px_rgba(6,24,44,0.04)] transition-all duration-300 ease-out hover:-translate-y-2 hover:border-[#0c7a86] hover:bg-gradient-to-b hover:from-white hover:to-[#eff9fa] hover:shadow-[0_20px_42px_rgba(12,122,134,0.18)]">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#0c7a86] to-[#52bdc8] transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e6f4f5] ring-1 ring-[#52bdc8]/30 transition-all duration-300 group-hover:rotate-3 group-hover:scale-110 group-hover:bg-[#0c7a86] group-hover:shadow-[0_10px_22px_rgba(12,122,134,0.3)] [&_svg]:transition-colors [&_svg]:duration-300 group-hover:[&_svg]:text-white">
                    {renderBenefitIcon(item.icon)}
                  </div>
                  <h3 className="text-[17px] font-bold text-[#0b2545] transition-colors duration-200 group-hover:text-[#0c7a86]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5c7287] group-hover:text-[#3d556b]">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Band 2: OPEN POSITIONS - Current openings */}
      <section className="overflow-x-clip bg-[#f3fafb] py-9 sm:py-11 lg:py-12">
        <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={22} duration={650}>
            <div className="mx-auto max-w-[600px] text-center">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.18em] text-[#0c7a86]">
                {content.openings.badge}
              </p>
              <h2 className="mt-1 text-[28px] font-bold leading-tight tracking-[-0.015em] text-[#0b2545] sm:text-[34px] lg:text-[38px]">
                {content.openings.title}
              </h2>
              <p className="mx-auto mt-1.5 max-w-[520px] text-[15px] leading-relaxed text-[#546a7f]">
                {content.openings.description}
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-8 flex flex-col gap-3">
            {content.openings.jobs.map((job, idx) => {
              const jobHref = `${content.openings.basePath}/${job.slug}`;

              return (
                <ScrollReveal
                  key={job.id}
                  direction="up"
                  distance={18}
                  delay={idx * 65}
                  duration={550}
                >
                  <div className="group flex flex-col justify-between gap-4 rounded-[14px] border border-[#e1eef1] bg-white px-5 py-4 shadow-[0_6px_20px_rgba(6,24,44,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#52bdc8] hover:shadow-[0_12px_28px_rgba(12,122,134,0.1)] sm:px-6 lg:flex-row lg:items-center">
                    <div className="lg:w-[32%]">
                      <Link
                        href={jobHref}
                        className="text-[16px] font-bold text-[#0b2545] transition-colors duration-200 group-hover:text-[#0c7a86]"
                      >
                        {job.title}
                      </Link>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-[13.5px] text-[#5c7287] sm:gap-6 lg:flex-1 lg:justify-between lg:pr-8">
                      <span className="inline-flex min-w-[140px] items-center gap-2">
                        <FiBriefcase className="h-4 w-4 shrink-0 text-[#0c7a86]" />
                        <span>{job.department}</span>
                      </span>

                      <span className="inline-flex min-w-[95px] items-center gap-2">
                        <FiMapPin className="h-4 w-4 shrink-0 text-[#0c7a86]" />
                        <span>{job.location}</span>
                      </span>

                      <span className="inline-flex items-center rounded-full bg-[#e6f5f6] px-3 py-1 text-[11.5px] font-semibold text-[#0c7a86]">
                        {job.type}
                      </span>
                    </div>

                    <div className="shrink-0">
                      <Link
                        href={jobHref}
                        className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-[#0b7a78] px-5 text-[13px] font-semibold text-white shadow-[0_6px_16px_rgba(11,122,120,0.2)] transition-all duration-300 hover:bg-[#086361] sm:w-auto"
                      >
                        {content.openings.applyLabel}
                      </Link>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 3: HIRING PROCESS - How it works */}
      <section className="overflow-x-clip bg-white py-9 sm:py-11 lg:py-12">
        <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={22} duration={650}>
            <div className="mx-auto max-w-[600px] text-center">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.18em] text-[#0c7a86]">
                {content.process.badge}
              </p>
              <h2 className="mt-1 text-[28px] font-bold leading-tight tracking-[-0.015em] text-[#0b2545] sm:text-[34px] lg:text-[38px]">
                {content.process.title}
              </h2>
              <p className="mx-auto mt-1.5 max-w-[520px] text-[15px] leading-relaxed text-[#546a7f]">
                {content.process.description}
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-1 items-center gap-6 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:gap-2">
            {content.process.steps.map((item, idx) => {
              const hasNext = idx < content.process.steps.length - 1;

              return (
                <div key={item.step} className="contents">
                  <ScrollReveal
                    direction="up"
                    distance={22}
                    delay={idx * 85}
                    duration={600}
                    className="h-full"
                  >
                    <div className="group flex h-full flex-col items-center rounded-2xl p-4 text-center transition-all duration-300 hover:bg-[#f4fbfc]">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0b7a78] text-[18px] font-bold text-white shadow-[0_10px_22px_rgba(11,122,120,0.25)] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#0c7a86]">
                        {item.step}
                      </div>
                      <h3 className="mt-3.5 text-[16px] font-bold text-[#0b2545]">
                        {item.title}
                      </h3>
                      <p className="mt-1 max-w-[210px] text-[13px] leading-relaxed text-[#5c7287]">
                        {item.description}
                      </p>
                    </div>
                  </ScrollReveal>

                  {hasNext && (
                    <div
                      aria-hidden="true"
                      className="hidden items-center justify-center lg:flex"
                    >
                      <AnimatedDottedArrow />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}