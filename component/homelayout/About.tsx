"use client";

import Image from "next/image";
import Link from "next/link";
import { FiActivity, FiArrowRight, FiCheck, FiHeart } from "react-icons/fi";
import ScrollReveal from "../common/ScrollReveal";
import { site, type HealthcareAboutData, type SectionProps } from "@/data";

export default function About({
  data,
  className = "",
  showButton = true,
  showExtraDesc = false,
}: SectionProps<HealthcareAboutData> & {
  showButton?: boolean;
  showExtraDesc?: boolean;
}) {
  const content = data ?? site.about;
  const extraDesc = (content as typeof content & { desc2?: string }).desc2;

  return (
    <section
      className={`overflow-x-clip bg-[#ffffff] pt-8 md:pt-12 ${className}`}
    >
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-[540px_1fr] lg:gap-x-[60px]">
        {/*  Images (blue areas)  */}
        <ScrollReveal direction="left" distance={32} duration={750}>
          <div className="group relative mx-auto aspect-[540/460] w-full max-w-[540px]">
            {/* main */}
            <div className="absolute left-0 top-0 h-[93.5%] w-[74%] overflow-hidden rounded-3xl bg-gradient-to-br from-[#0c7a86] via-[#0c6f82] to-[#0b5f78] shadow-[0_24px_60px_rgba(11,95,120,0.2)]">
              <FiActivity
                aria-hidden="true"
                strokeWidth={1.6}
                className="absolute left-[56%] top-1/2 -translate-x-1/2 -translate-y-1/2 text-[90px] text-white/35 sm:text-[110px]"
              />
              <Image
                src={content.images.main}
                alt={content.images.mainAlt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            </div>
            {/* secondary */}
            <div className="absolute bottom-0 right-0 h-[60%] w-[45.5%] rounded-[20px] bg-white p-1.5 shadow-[0_20px_50px_rgba(11,37,69,0.18)] transition-transform duration-500 group-hover:-translate-y-2 sm:p-2">
              <div className="relative h-full w-full overflow-hidden rounded-[13px] bg-gradient-to-br from-[#1fa7b3] to-[#52bdc8]">
                <FiHeart
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[56px] text-white/45 sm:text-[72px]"
                />
                <Image
                  src={content.images.secondary}
                  alt={content.images.secondaryAlt}
                  fill
                  sizes="(min-width: 1024px) 20vw, 45vw"
                  className="object-cover"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/*  Text  */}
        <ScrollReveal direction="right" distance={32} delay={100} duration={750}>
          <div>
            <ScrollReveal direction="up" distance={16} delay={140}>
              <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#0c7a86]">
                {content.badge}
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={20} delay={200}>
              <h2 className="mt-1 max-w-[600px] text-[30px] font-bold leading-[1.2] tracking-[-0.01em] text-[#0b2545] sm:text-[34px] lg:text-[38px]">
                {content.title}
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={18} delay={260}>
              <p className="mt-2 max-w-[590px] text-base leading-[1.65] text-[#546a7f] lg:text-[17px]">
                {content.desc}
              </p>
            </ScrollReveal>

            {showExtraDesc && extraDesc && (
              <ScrollReveal direction="up" distance={18} delay={320}>
                <p className="mt-4 max-w-[590px] text-base leading-[1.65] text-[#546a7f] lg:text-[17px]">
                  {extraDesc}
                </p>
              </ScrollReveal>
            )}

            <ul className="mt-6 space-y-3">
              {content.points.map((point, idx) => (
                <li key={point}>
                  <ScrollReveal
                    direction="up"
                    distance={16}
                    delay={340 + idx * 80}
                    duration={550}
                  >
                    <span className="flex items-center gap-3 text-base text-[#0b2545] lg:text-[17px]">
                      <FiCheck className="shrink-0 text-xl text-[#0c7a86]" />
                      {point}
                    </span>
                  </ScrollReveal>
                </li>
              ))}
            </ul>

            {showButton && (
              <ScrollReveal
                direction="up"
                distance={16}
                delay={340 + content.points.length * 80}
              >
                <Link
                  href={content.button.href}
                  className="group/btn mt-8 inline-flex h-[49px] items-center gap-2.5 rounded-lg bg-[#0c7a86] px-6 text-[15.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#09646e] hover:shadow-[0_12px_28px_rgba(12,122,134,0.35)]"
                >
                  {content.button.label}
                  <FiArrowRight className="text-lg transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Link>
              </ScrollReveal>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}