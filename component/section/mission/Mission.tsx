"use client";

import Image from "next/image";
import Link from "next/link";
import { FaRegEye, FaRegHeart, FaRocket, FaUsers } from "react-icons/fa";
import { FiArrowRight, FiAward, FiShield } from "react-icons/fi";
import { HiOutlineLightBulb } from "react-icons/hi";
import ScrollReveal from "@/component/common/ScrollReveal";
import { site, type HealthcareMissionVisionData, type SectionProps } from "@/data";

function CardBadgeIcon({ name }: { name: string }) {
  switch (name) {
    case "rocket":
      return (
        <FaRocket className="h-5 w-5 text-white transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 md:h-10 md:w-10" />
      );
    case "eye":
      return (
        <FaRegEye className="h-5 w-5 text-white transition-transform duration-300 group-hover:scale-110 md:h-10 md:w-10" />
      );
    default:
      return (
        <FaRocket className="h-5 w-5 text-white transition-transform duration-300 group-hover:scale-110" />
      );
  }
}

function ValueIcon({ name }: { name: string }) {
  const cls =
    "h-6 w-6 text-[#0c7a86] transition-all duration-300 group-hover:scale-110 group-hover:text-white md:h-8 md:w-8";

  switch (name) {
    case "heart":
      return <FaRegHeart className={cls} />;
    case "shield":
      return <FiShield className={cls} />;
    case "bulb":
      return <HiOutlineLightBulb className={cls} />;
    case "users":
      return <FaUsers className={cls} />;
    case "award":
      return <FiAward className={cls} />;
    default:
      return <FaRegHeart className={cls} />;
  }
}

export default function MissionVision({
  data,
  className = "",
}: SectionProps<HealthcareMissionVisionData>) {
  const content = data ?? site.missionVision;

  return (
    <section
      className={`relative overflow-x-clip bg-white py-8 md:py-12 ${className}`}
    >
      {/* Subtle dotted grid accent top-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-6 hidden h-28 w-28 opacity-35 sm:block lg:right-12 lg:top-10"
        style={{
          backgroundImage: "radial-gradient(#52bdc8 1.5px, transparent 1.5px)",
          backgroundSize: "12px 12px",
        }}
      />

      {/* Soft bottom-right teal curve accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[#52bdc8]/15 blur-2xl"
      />

      <div className="relative mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <ScrollReveal direction="up" distance={22} duration={650}>
          <div className="mx-auto max-w-[560px] text-center">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#0c7a86]">
              {content.badge}
            </p>
            <h2 className="mt-0 text-[30px] font-bold leading-tight tracking-[-0.01em] text-[#0b2545] sm:text-[34px] lg:text-[38px]">
              {content.title}
            </h2>
            {content.description && (
              <p className="mx-auto mt-1 max-w-[520px] text-base leading-relaxed text-[#546a7f] lg:text-[17px]">
                {content.description}
              </p>
            )}
          </div>
        </ScrollReveal>

        {/* Mission & Vision Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-7">
          {content.cards.map((card, idx) => (
            <ScrollReveal
              key={card.id}
              direction={idx % 2 === 0 ? "left" : "right"}
              distance={28}
              delay={idx * 120}
              duration={700}
              className="h-full"
            >
              <article className="group relative flex h-full flex-col items-center gap-6 rounded-[28px] border border-white bg-gradient-to-br from-white via-[#f3fbfb] to-[#e6f5f5] p-5 shadow-[0_14px_36px_rgba(12,122,134,0.08)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#52bdc8]/70 hover:shadow-[0_22px_48px_rgba(12,122,134,0.16)] sm:flex-row sm:p-6">
                {/* Circular Image with Teal Ring & Floating Dark-Teal Icon Badge */}
                <div className="relative shrink-0">
                  <div className="relative h-[168px] w-[168px] rounded-full bg-gradient-to-tr from-[#52bdc8] via-[#9be0de] to-[#0c7a86] p-[5px] shadow-[0_10px_24px_rgba(12,122,134,0.18)] transition-transform duration-300 ease-out group-hover:scale-105 sm:h-[180px] sm:w-[180px]">
                    <div className="h-full w-full overflow-hidden rounded-full bg-white">
                      <Image
                        src={card.image}
                        alt={card.imageAlt}
                        fill
                        sizes="(min-width: 640px) 180px, 168px"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                      />
                    </div>
                  </div>

                  <span className="absolute bottom-1 right-1 flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-white bg-gradient-to-br from-[#0d6e6a] to-[#063e44] shadow-[0_8px_20px_rgba(6,24,44,0.28)] transition-all duration-300 group-hover:scale-110 group-hover:from-[#0c7a86] group-hover:to-[#52bdc8] md:h-20 md:w-20">
                    <CardBadgeIcon name={card.icon} />
                  </span>
                </div>

                {/* Card Text Content */}
                <div className="flex flex-1 flex-col text-center sm:text-left">
                  <div>
                    <span className="inline-block rounded-full bg-[#ccf0ed] px-3.5 py-1 text-[12px] font-bold text-[#096d65] transition-colors duration-300 group-hover:bg-[#0c7a86] group-hover:text-white">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="mt-3 text-[22px] font-extrabold leading-[1.22] text-[#06182c] transition-colors duration-300 group-hover:text-[#0c7a86] sm:text-[24px]">
                    {card.title}
                  </h3>

                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#4e667b] sm:text-[14.5px]">
                    {card.description}
                  </p>

                  <div className="mt-4">
                    <Link
                      href={card.href}
                      className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#085f5b] transition-colors duration-200 hover:text-[#0c7a86]"
                    >
                      <span>{card.linkLabel}</span>
                      <FiArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Values Sub-Section ("What Drives Us / Our Values") */}
        <div className="mt-14 lg:mt-16">
          <ScrollReveal direction="up" distance={20} duration={650}>
            <div className="text-center">
              <div className="inline-flex items-center gap-3">
                <span className="rounded-full px-4 text-[14px] font-bold uppercase tracking-wide text-[#0a6d65]">
                  {content.valuesSection.badge}
                </span>
              </div>

              <h3 className="text-[28px] font-bold tracking-[-0.02em] text-[#06182c] sm:text-[34px]">
                {content.valuesSection.title}
              </h3>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
            {content.valuesSection.items.map((val, idx) => (
              <ScrollReveal
                key={val.id}
                direction="up"
                distance={20}
                delay={idx * 75}
                duration={600}
                className="h-full"
              >
                <div className="group flex h-full flex-col items-center rounded-[22px] border border-white bg-gradient-to-b from-white to-[#f1f9f9] px-4 py-6 text-center shadow-[0_10px_28px_rgba(12,122,134,0.07)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#52bdc8]/70 hover:bg-white hover:shadow-[0_18px_36px_rgba(12,122,134,0.15)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#cceae7] bg-[#e5f5f4] transition-all duration-300 group-hover:scale-110 group-hover:border-[#0c7a86] group-hover:bg-gradient-to-br group-hover:from-[#129b8e] group-hover:to-[#0c7a86] group-hover:shadow-[0_8px_20px_rgba(12,122,134,0.28)] md:h-16 md:w-16">
                    <ValueIcon name={val.icon} />
                  </div>

                  <h4 className="mt-3.5 text-[16px] font-bold text-[#06182c] transition-colors duration-300 group-hover:text-[#0c7a86]">
                    {val.title}
                  </h4>

                  <p className="mt-1 text-[13px] leading-snug text-[#546a7f]">
                    {val.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}