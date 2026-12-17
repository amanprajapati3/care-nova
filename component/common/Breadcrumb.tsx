"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiChevronRight } from "react-icons/fi";
import ScrollReveal from "./ScrollReveal";

export interface BannerBreadcrumbButton {
  label: string;
  href: string;
}

export interface BannerBreadcrumbCrumb {
  label: string;
  href: string;
}

export interface BannerBreadcrumbProps {
  title: string;
  highlightedWord?: string;
  description?: string;
  homeLabel?: string;
  homeHref?: string;
  current: string;
  parent?: BannerBreadcrumbCrumb;
  image: string;
  imageAlt?: string;
  button?: BannerBreadcrumbButton;
  className?: string;
}

export default function BannerBreadcrumb({
  title,
  highlightedWord,
  description,
  homeLabel = "Home",
  homeHref = "/",
  current,
  parent,
  image,
  imageAlt = title,
  button,
  className = "",
}: BannerBreadcrumbProps) {
  const renderTitle = () => {
    if (!highlightedWord || !title.includes(highlightedWord)) {
      return <span>{title}</span>;
    }

    const parts = title.split(highlightedWord);
    return (
      <>
        {parts[0]}
        <span className="text-[#0c7a86]">{highlightedWord}</span>
        {parts.slice(1).join(highlightedWord)}
      </>
    );
  };

  return (
    <section
      className={`relative overflow-x-clip bg-gradient-to-br from-[#e7f3f5] via-[#eef8f9] to-[#fdfdfd] ${className}`}
    >
      <div className="relative mx-auto flex min-h-[300px] max-w-[1440px] flex-col justify-between lg:min-h-[365px] lg:flex-row lg:items-center">
        {/* Left Content Column */}
        <div className="relative z-20 w-full px-5 py-9 sm:px-8 md:px-12 lg:w-[48%] lg:py-11 lg:pl-[7.5%] lg:pr-6">
          {/* Breadcrumb: Home > Parent > Current */}
          <ScrollReveal
            direction="left"
            distance={20}
            duration={600}
            threshold={0.01}
          >
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex flex-wrap items-center gap-2 text-[13.5px] font-semibold text-[#18334e]"
            >
              <Link
                href={homeHref}
                className="transition-colors duration-200 hover:text-[#0c7a86]"
              >
                {homeLabel}
              </Link>
              <FiChevronRight className="text-xs text-[#2b547e]" />
              {parent && (
                <>
                  <Link
                    href={parent.href}
                    className="transition-colors duration-200 hover:text-[#0c7a86]"
                  >
                    {parent.label}
                  </Link>
                  <FiChevronRight className="text-xs text-[#2b547e]" />
                </>
              )}
              <span className="font-bold text-[#072238]">{current}</span>
            </nav>
          </ScrollReveal>

          {/* Main Heading */}
          <ScrollReveal
            direction="left"
            distance={24}
            delay={90}
            duration={650}
            threshold={0.01}
          >
            <h1 className="max-w-[490px] text-[36px] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#072238] sm:text-[44px] lg:text-[48px]">
              {renderTitle()}
            </h1>
          </ScrollReveal>

          {/* Optional CTA Pill Button */}
          {button && (
            <ScrollReveal
              direction="up"
              distance={16}
              delay={180}
              duration={600}
              threshold={0.01}
            >
              <div className="mt-5">
                <Link
                  href={button.href}
                  className="group inline-flex h-[44px] items-center justify-center gap-2 rounded-full bg-[#0b7a78] px-6 text-[14px] font-semibold text-white shadow-[0_10px_24px_rgba(11,122,120,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#086361] hover:shadow-[0_14px_28px_rgba(11,122,120,0.35)]"
                >
                  <span>{button.label}</span>
                  <FiArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </ScrollReveal>
          )}
        </div>

        {/* Right Image & Curved Shapes */}
        <ScrollReveal
          direction="right"
          distance={28}
          delay={100}
          duration={700}
          threshold={0.01}
          className="relative h-[240px] w-full overflow-hidden sm:h-[295px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[57%]"
        >
          <div className="relative h-full w-full">
            {/* Base Image */}
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 57vw, 100vw"
              className="object-cover object-center"
            />

            {/* Subtle cyan/teal atmospheric tint on the right visual */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#d8ebee]/55 via-[#52bdc8]/10 to-[#0c7a86]/15"
            />

            {/* Sweeping Curved Left Overlay matching the reference */}
            <svg
              aria-hidden="true"
              viewBox="0 0 260 400"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-y-0 -left-[1px] z-20 h-full w-[95px] sm:w-[145px] lg:w-[215px]"
            >
              <path
                d="M0,0 L235,0 C115,125 110,275 165,400 L0,400 Z"
                fill="#e9f4f6"
                fillOpacity="0.82"
              />
              <path
                d="M0,0 L165,0 C75,130 75,270 115,400 L0,400 Z"
                fill="#eef7f9"
                fillOpacity="0.65"
              />
            </svg>

            {/* Bottom-Right Deep Teal Curved Shape */}
            <svg
              aria-hidden="true"
              viewBox="0 0 320 220"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -bottom-[1px] -right-[1px] z-20 h-[115px] w-[170px] sm:h-[145px] sm:w-[225px] lg:h-[175px] lg:w-[275px]"
            >
              <path
                d="M320,18 C215,58 142,128 96,220 L320,220 Z"
                fill="#067370"
                fillOpacity="0.94"
              />
            </svg>
          </div>
        </ScrollReveal>
      </div>

      {/* Bottom White Curved Wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        className="pointer-events-none relative z-30 -mb-[1px] block h-[22px] w-full sm:h-[30px] lg:h-[36px]"
      >
        <path
          d="M0,48 C460,64 1020,52 1440,6 L1440,64 L0,64 Z"
          fill="#ffffff"
        />
      </svg>
    </section>
  );
}