import Image from "next/image";
import Link from "next/link";
import { FaTrophy } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import ScrollReveal from "./ScrollReveal";
import { site, type HealthcareCtaBannerData, type SectionProps } from "@/data";

const DEFAULT_IMAGE = {
  src: "/img3.webp",
  alt: "Modern multi-story hospital building exterior",
};

const DEFAULT_BADGE = {
  value: "10+ Years",
  label: "of Excellence",
};

export default function CtaBanner({
  data,
  className = "",
}: SectionProps<HealthcareCtaBannerData>) {
  const content = data ?? site.ctaBanner;

  const image =
    "image" in content && content.image && typeof content.image === "object"
      ? (content.image as { src: string; alt: string })
      : DEFAULT_IMAGE;

  const badge =
    "badge" in content && content.badge && typeof content.badge === "object"
      ? (content.badge as { value: string; label: string })
      : DEFAULT_BADGE;

  return (
    <section
      className={`overflow-x-clip bg-white px-4 py-8 sm:px-6 lg:px-8 lg:py-12 ${className}`}
    >
      <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[26px] bg-gradient-to-r from-[#064e54] via-[#075c61] to-[#0a7a7c] shadow-[0_20px_50px_-15px_rgba(6,78,84,0.3)]">
        <div className="grid min-h-[270px] grid-cols-1 lg:min-h-[250px] lg:grid-cols-12">
          {/* Left: Hospital Photo + Bottom-Left Badge */}
          <div className="relative min-h-[230px] sm:min-h-[240px] lg:col-span-6 lg:min-h-full">
            <ScrollReveal
              direction="left"
              distance={28}
              duration={700}
              className="h-full w-full"
            >
              <div className="relative h-full min-h-[230px] w-full sm:min-h-[240px] lg:min-h-full">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-center"
                />

                {/* Soft teal bottom-left tint */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(6,78,84,0.04) 45%, rgba(12,155,148,0.45) 100%)",
                  }}
                />
              </div>
            </ScrollReveal>

            {/* Floating Excellence Badge */}
            <ScrollReveal direction="up" distance={18} delay={200} duration={600}>
              <div className="absolute bottom-4 left-4 z-20 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-[0_12px_28px_rgba(6,40,48,0.22)] sm:bottom-5 sm:left-5 sm:px-4 sm:py-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#e6f5f4] text-[#0b8a82]">
                  <FaTrophy className="text-[18px]" />
                </div>
                <div className="leading-tight">
                  <p className="text-[14px] font-bold text-[#0b2545] sm:text-[15px]">
                    {badge.value}
                  </p>
                  <p className="mt-0.5 text-[11.5px] font-medium text-[#546a7f] sm:text-[12px]">
                    {badge.label}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Content Column */}
          <div className="relative z-10 flex flex-col justify-center px-6 py-8 text-white sm:px-10 sm:py-10 lg:col-span-6 lg:py-11 lg:pl-10 lg:pr-12">
            <ScrollReveal direction="right" distance={28} delay={100} duration={700}>
              <h2 className="text-[26px] font-bold leading-[1.2] tracking-[-0.015em] text-white sm:text-[32px] lg:text-[34px]">
                {content.title}
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="right" distance={24} delay={180} duration={650}>
              <p className="mt-3.5 max-w-[500px] text-[14.5px] leading-[1.65] text-white/85 sm:text-[15.5px]">
                {content.description}
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={16} delay={260} duration={600}>
              <div className="mt-6">
                <Link
                  href={content.button.href}
                  className="group inline-flex h-[46px] items-center gap-2 rounded-full bg-white px-6 text-[14.5px] font-semibold text-[#075c61] shadow-[0_10px_24px_rgba(0,0,0,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e8f7f6] hover:shadow-[0_14px_28px_rgba(0,0,0,0.22)]"
                >
                  <span>{content.button.label}</span>
                  <FiArrowRight className="text-[16px] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Curved teal sweep separating the left image and right content on desktop */}
        <svg
          viewBox="0 0 1200 320"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] hidden h-full w-full lg:block"
        >
          <path
            d="M 470,0 Q 625,165 495,320 L 1200,320 L 1200,0 Z"
            fill="#075c61"
            fillOpacity="0.96"
          />
          <path
            d="M 470,0 Q 625,165 495,320"
            fill="none"
            stroke="#5eead4"
            strokeOpacity="0.22"
            strokeWidth="2"
          />
        </svg>

        {/* Subtle soft mint/cyan corner accents matching the card edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -right-10 h-36 w-36 rounded-full bg-[#67e8f9]/20 blur-2xl"
        />
      </div>
    </section>
  );
}