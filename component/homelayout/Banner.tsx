"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCheck, FiHeart, FiShield } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { site, type HealthcareBannerData, type SectionProps } from "@/data";
import ScrollReveal from "../common/ScrollReveal";

export default function Banner({
  data,
  className = "",
}: SectionProps<HealthcareBannerData>) {
  const content = data ?? site.banner;
  const banner = content[0];
  const primary = banner.buttons[0];
  const secondary = banner.buttons[1];

  return (
    <section
      className={`relative overflow-x-clip bg-gradient-to-br from-[#f1fafb] via-[#e6f5f6] to-[#dff1f3] pb-24 pt-12 lg:pb-[90px] lg:pt-[74px] ${className}`}
    >
      <style jsx>{`
        @keyframes bannerFloat {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-6px);
          }
        }
        .animate-float-badge {
          animation: bannerFloat 3.6s ease-in-out infinite;
        }
        .animate-float-card-1 {
          animation: bannerFloat 4.4s ease-in-out infinite;
        }
        .animate-float-card-2 {
          animation: bannerFloat 5s ease-in-out 0.8s infinite;
        }
      `}</style>

      <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.08fr_1fr] lg:gap-6">
        {/*  Left: content  */}
        <ScrollReveal
          direction="left"
          distance={28}
          threshold={0.01}
          duration={700}
        >
          <div>
            <ScrollReveal direction="up" distance={16} delay={80} threshold={0.01}>
              <span className="animate-float-badge inline-flex items-center gap-2 rounded-full border border-[#d6e6ea] bg-white px-4 py-2 text-[13px] font-semibold text-[#0c7a86] shadow-[0_8px_24px_rgba(12,122,134,0.08)] sm:text-[13.5px]">
                <FiShield className="text-[15px]" />
                {banner.badge.label}
              </span>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={22} delay={160} threshold={0.01}>
              <h1 className="mt-7 max-w-[660px] text-[40px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#0b2545] sm:text-5xl lg:mt-8 lg:text-[58px]">
                {banner.title}{" "}
                <span className="text-[#0c7a86]">{banner.highlightedTitle}</span>{" "}
                {banner.titleEnd}
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={20} delay={240} threshold={0.01}>
              <p className="mt-6 max-w-[490px] text-[16.5px] leading-[1.65] text-[#546a7f] lg:mt-7 lg:text-[19px]">
                {banner.desc}
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={18} delay={320} threshold={0.01}>
              <div className="mt-8 flex flex-wrap items-center gap-4 lg:mt-9">
                <Link
                  href={primary.href}
                  className="group inline-flex h-12 items-center gap-2.5 rounded-lg bg-[#0c7a86] px-6 text-[15.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#09646e] hover:shadow-[0_12px_28px_rgba(12,122,134,0.35)]"
                >
                  {primary.label}
                  <FiArrowRight className="text-lg transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href={secondary.href}
                  className="inline-flex h-12 items-center rounded-lg border-2 border-[#0c7a86] bg-white px-6 text-[15.5px] font-semibold text-[#0c7a86] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0c7a86] hover:text-white"
                >
                  {secondary.label}
                </Link>
              </div>
            </ScrollReveal>

            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-3 lg:mt-8">
              {banner.highlights.map((item, idx) => (
                <li key={item}>
                  <ScrollReveal
                    direction="up"
                    distance={16}
                    delay={380 + idx * 85}
                    duration={550}
                    threshold={0.01}
                  >
                    <span className="flex items-center gap-2 text-[14px] text-[#546a7f] lg:text-[15px]">
                      <FiCheck className="text-lg text-[#0c7a86]" />
                      {item}
                    </span>
                  </ScrollReveal>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        {/*  Right: image arch + floating cards  */}
        <ScrollReveal
          direction="right"
          distance={28}
          delay={120}
          threshold={0.01}
          duration={750}
        >
          <div className="relative mx-auto w-full max-w-[500px] lg:ml-auto lg:mr-0 lg:max-w-[490px]">
            {/* Arch (blue bg + image sits here) */}
            <div
              className="relative ml-auto aspect-[460/440] w-[calc(100%-24px)] overflow-hidden bg-gradient-to-br from-[#1596a8] via-[#0f7f95] to-[#0b5f78] shadow-[0_30px_70px_rgba(11,95,120,0.25)] lg:mr-[30px] lg:w-[460px]"
              style={{ borderRadius: "50% 50% 24px 24px / 52% 52% 24px 24px" }}
            >
              {/* Placeholder heart (shows until the image loads / if no image) */}
              <FiHeart
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[40%] text-[110px] text-white/35 sm:text-[130px]"
                strokeWidth={1.6}
              />
              <Image
                src={banner.heroImage}
                alt={banner.heroImageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 460px, 100vw"
                className="object-cover"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            </div>

            {/* Rating card */}
            <ScrollReveal direction="up" distance={18} delay={280} threshold={0.01}>
              <div className="animate-float-card-1 absolute right-0 top-[8%] w-[190px] rounded-2xl bg-white px-5 py-4 shadow-[0_18px_45px_rgba(11,37,69,0.15)] sm:top-[13%] sm:w-[231px] sm:px-6">
                <div className="flex items-center gap-2">
                  <span className="text-[26px] font-bold leading-none text-[#0b2545] sm:text-[29px]">
                    {banner.ratingCard.rating}
                  </span>
                  <FaStar className="text-lg text-[#c9b08c]" />
                </div>
                <p className="mt-1.5 text-[12.5px] text-[#546a7f] sm:text-[13px]">
                  {banner.ratingCard.label}
                </p>
              </div>
            </ScrollReveal>

            {/* Specialist Team card */}
            <ScrollReveal direction="up" distance={18} delay={380} threshold={0.01}>
              <div className="animate-float-card-2 hidden sm:block absolute -left-1 top-[56%] w-[215px] rounded-2xl bg-white px-5 py-4 shadow-[0_18px_45px_rgba(11,37,69,0.15)] sm:-left-8 sm:w-[265px] sm:px-6">
                <p className="text-[12px] text-[#546a7f] sm:text-[12.5px]">
                  {banner.specialistCard.label}
                </p>
                <p className="mt-1 text-[17px] font-bold text-[#0b2545] sm:text-[19px]">
                  {banner.specialistCard.count}
                </p>
                <p className="mt-1 text-[12.5px] font-semibold text-[#0c7a86] sm:text-[13px]">
                  {banner.specialistCard.department}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}