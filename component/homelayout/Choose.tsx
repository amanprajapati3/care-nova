"use client";

import Link from "next/link";
import { FaHeartbeat, FaRegHeart, FaUsers, FaChartLine } from "react-icons/fa";
import { FiArrowRight, FiClock, FiMonitor } from "react-icons/fi";
import { LuHeartHandshake } from "react-icons/lu";
import ScrollReveal from "../common/ScrollReveal"
import { site, type HealthcareWhyChooseUsData, type SectionProps } from "@/data";

function FeatureIcon({ name }: { name: string }) {
  const iconClass =
    "h-6 w-6 text-[#0b7268] transition-all duration-300 group-hover:scale-110 group-hover:text-white";

  switch (name) {
    case "users":
      return <FaUsers className={iconClass} />;
    case "heart":
      return <FaRegHeart className={iconClass} />;
    case "hand-heart":
      return <LuHeartHandshake className={iconClass} />;
    case "monitor":
      return <FiMonitor className={iconClass} />;
    case "clock-shield":
      return <FiClock className={iconClass} />;
    case "chart":
      return <FaChartLine className={iconClass} />;
    default:
      return <FaRegHeart className={iconClass} />;
  }
}

export default function WhyChooseUs({
  data,
  className = "",
  showButton = true,
}: SectionProps<HealthcareWhyChooseUsData> & { showButton?: boolean }) {
  const content = data ?? site.whyChooseUs;

  const leftItems = content.items.filter((item) => item.side === "left");
  const rightItems = content.items.filter((item) => item.side === "right");

  return (
    <section
      className={`relative overflow-x-clip bg-gradient-to-b pt-8 md:pt-12 ${className}`}
    >
      <style jsx>{`
        @keyframes orbitCw {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        @keyframes orbitCcw {
          from {
            transform: translate(-50%, -50%) rotate(360deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(0deg);
          }
        }

        @keyframes dotPulse {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.95;
          }
          50% {
            transform: scale(1.25);
            opacity: 1;
          }
        }

        .orbit-small-cw {
          animation: orbitCw 16s linear infinite;
        }

        .orbit-large-ccw {
          animation: orbitCcw 22s linear infinite;
        }

        .dot-glow {
          animation: dotPulse 2.4s ease-in-out infinite;
        }
      `}</style>

      {/* Subtle dotted grid accent on top-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-6 hidden h-28 w-28 opacity-35 sm:block lg:right-12 lg:top-12"
        style={{
          backgroundImage: "radial-gradient(#76c7c0 1.5px, transparent 1.5px)",
          backgroundSize: "12px 12px",
        }}
      />

      <div className="relative mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal direction="up" distance={22} duration={650}>
          <div className="mx-auto max-w-[560px] text-center">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#0c7a86]">
              {content.badge}
            </p>
            <h2 className="mt-1 text-[30px] font-bold leading-tight tracking-[-0.01em] text-[#0b2545] sm:text-[34px] lg:text-[38px]">
              {content.titlePrefix}{" "}
              <span className="text-[#0c7a86]">{content.highlightedTitle}</span>
              {content.titleSuffix}
            </h2>
            {content.description && (
              <p className="mx-auto mt-1 max-w-[520px] text-base leading-relaxed text-[#546a7f] lg:text-[17px]">
                {content.description}
              </p>
            )}
          </div>
        </ScrollReveal>

        {/* Desktop Radial Diagram (lg and up) */}
        <div className="relative mt-20 hidden lg:block">
          {/* Outer Orbit Track + Two Larger Dots Moving Counter-Clockwise */}
          <div
            aria-hidden="true"
            className="orbit-large-ccw pointer-events-none absolute left-1/2 top-1/2 z-10 h-[440px] w-[440px] rounded-full border border-dashed border-[#9fd4d0]/75"
          >
            {/* Large Dot 1 (Top of outer orbit) */}
            <span className="dot-glow absolute -top-2.5 left-1/2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full bg-[#12b5a6]/25 shadow-[0_0_16px_rgba(18,181,166,0.75)]">
              <span className="h-3 w-3 rounded-full bg-[#0d9488] ring-2 ring-white" />
            </span>

            {/* Large Dot 2 (Bottom of outer orbit) */}
            <span className="dot-glow absolute -bottom-2.5 left-1/2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full bg-[#12b5a6]/25 shadow-[0_0_16px_rgba(18,181,166,0.75)]">
              <span className="h-3 w-3 rounded-full bg-[#0d9488] ring-2 ring-white" />
            </span>
          </div>

          {/* Inner Orbit Track + Highlighted Small Dots Moving Clockwise */}
          <div
            aria-hidden="true"
            className="orbit-small-cw pointer-events-none absolute left-1/2 top-1/2 z-10 h-[320px] w-[320px] rounded-full border border-dashed border-[#9fd4d0]/70"
          >
            {/* Small Dot 1 (Top) */}
            <span className="dot-glow absolute -top-2 left-1/2 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-[#52bdc8]/35 shadow-[0_0_12px_rgba(12,139,128,0.8)]">
              <span className="h-2 w-2 rounded-full bg-[#0c8b80] ring-1 ring-white" />
            </span>

            {/* Small Dot 2 (Right) */}
            <span className="dot-glow absolute -right-2 top-1/2 flex h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full bg-[#52bdc8]/35 shadow-[0_0_12px_rgba(12,139,128,0.8)]">
              <span className="h-2 w-2 rounded-full bg-[#0c8b80] ring-1 ring-white" />
            </span>

            {/* Small Dot 3 (Bottom) */}
            <span className="dot-glow absolute -bottom-2 left-1/2 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-[#52bdc8]/35 shadow-[0_0_12px_rgba(12,139,128,0.8)]">
              <span className="h-2 w-2 rounded-full bg-[#0c8b80] ring-1 ring-white" />
            </span>

            {/* Small Dot 4 (Left) */}
            <span className="dot-glow absolute -left-2 top-1/2 flex h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full bg-[#52bdc8]/35 shadow-[0_0_12px_rgba(12,139,128,0.8)]">
              <span className="h-2 w-2 rounded-full bg-[#0c8b80] ring-1 ring-white" />
            </span>
          </div>

          {/* Horizontal spoke guide line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[18%] right-[18%] top-1/2 z-0 h-px -translate-y-1/2 bg-[#b5dfdc]/70"
          />

          <div className="relative z-10 grid grid-cols-[1fr_236px_1fr] items-center gap-x-5">
            {/* Left Column: Text on left, circular icon badge on right of pill */}
            <div className="flex flex-col gap-6">
              {leftItems.map((item, idx) => (
                <ScrollReveal
                  key={item.id}
                  direction="left"
                  distance={28}
                  delay={idx * 100}
                  duration={650}
                >
                  <div
                    className={`group flex items-center justify-between rounded-full border border-white bg-white/95 py-2.5 pl-7 pr-2.5 shadow-[0_12px_32px_rgba(12,122,134,0.08)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#52bdc8]/70 hover:bg-white hover:shadow-[0_20px_42px_rgba(12,122,134,0.18)] ${
                      idx === 1 ? "mr-4" : "ml-6"
                    }`}
                  >
                    <div className="pr-4 text-left transition-transform duration-300 group-hover:translate-x-1">
                      <h3 className="text-[17px] font-bold leading-snug text-[#072238] transition-colors duration-300 group-hover:text-[#0c7a86]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[13.5px] leading-snug text-[#546a7f]">
                        {item.description}
                      </p>
                    </div>
                    <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full border border-[#d9efed] bg-gradient-to-br from-[#e7f7f6] to-[#cbeeed] shadow-inner transition-all duration-300 ease-out group-hover:scale-110 group-hover:border-[#0c7a86] group-hover:from-[#129b8e] group-hover:to-[#0c7a86] group-hover:shadow-[0_10px_24px_rgba(12,122,134,0.3)]">
                      <FeatureIcon name={item.icon} />
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Center Hub Circle */}
            <ScrollReveal direction="none" delay={140} duration={700}>
              <div className="group/hub mx-auto flex h-[224px] w-[224px] flex-col items-center justify-center rounded-full border-[6px] border-white/90 bg-gradient-to-br from-[#129b8e] via-[#0c7a71] to-[#075852] p-5 text-center text-white shadow-[0_22px_50px_rgba(11,114,104,0.3)] transition-all duration-500 ease-out hover:scale-[1.04] hover:shadow-[0_26px_58px_rgba(11,114,104,0.4)]">
                <FaHeartbeat className="h-11 w-11 text-white/95 transition-transform duration-500 group-hover/hub:scale-110" />
                <p className="mt-2.5 text-[18px] font-bold leading-tight">
                  {content.centerHub.title}
                </p>
                <p className="mt-0.5 text-[15px] font-medium text-white/90">
                  {content.centerHub.subtitle}
                </p>
              </div>
            </ScrollReveal>

            {/* Right Column: Circular icon badge on left of pill, text on right */}
            <div className="flex flex-col gap-6">
              {rightItems.map((item, idx) => (
                <ScrollReveal
                  key={item.id}
                  direction="right"
                  distance={28}
                  delay={idx * 100}
                  duration={650}
                >
                  <div
                    className={`group flex items-center justify-between rounded-full border border-white bg-white/95 py-2.5 pl-2.5 pr-7 shadow-[0_12px_32px_rgba(12,122,134,0.08)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#52bdc8]/70 hover:bg-white hover:shadow-[0_20px_42px_rgba(12,122,134,0.18)] ${
                      idx === 1 ? "ml-4" : "mr-6"
                    }`}
                  >
                    <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full border border-[#d9efed] bg-gradient-to-br from-[#e7f7f6] to-[#cbeeed] shadow-inner transition-all duration-300 ease-out group-hover:scale-110 group-hover:border-[#0c7a86] group-hover:from-[#129b8e] group-hover:to-[#0c7a86] group-hover:shadow-[0_10px_24px_rgba(12,122,134,0.3)]">
                      <FeatureIcon name={item.icon} />
                    </div>
                    <div className="pl-4 text-left transition-transform duration-300 group-hover:-translate-x-1">
                      <h3 className="text-[17px] font-bold leading-snug text-[#072238] transition-colors duration-300 group-hover:text-[#0c7a86]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[13.5px] leading-snug text-[#546a7f]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>

        {/* Tablet & Mobile Responsive Layout (< lg) */}
        <div className="mt-10 lg:hidden">
          <ScrollReveal direction="up" distance={20} duration={650}>
            <div className="group/hub mx-auto mb-8 flex h-[184px] w-[184px] flex-col items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-[#129b8e] via-[#0c7a71] to-[#075852] p-4 text-center text-white shadow-[0_18px_40px_rgba(11,114,104,0.25)] transition-transform duration-300 hover:scale-[1.03] sm:h-[200px] sm:w-[200px]">
              <FaHeartbeat className="h-9 w-9 text-white/95 transition-transform duration-300 group-hover/hub:scale-110 sm:h-10 sm:w-10" />
              <p className="mt-2 text-[16px] font-bold leading-tight sm:text-[17px]">
                {content.centerHub.title}
              </p>
              <p className="mt-0.5 text-[13.5px] font-medium text-white/90 sm:text-[14px]">
                {content.centerHub.subtitle}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {content.items.map((item, idx) => (
              <ScrollReveal
                key={item.id}
                direction="up"
                distance={20}
                delay={idx * 80}
                duration={600}
              >
                <div className="group flex items-center gap-4 rounded-2xl border border-white bg-white/95 p-4 shadow-[0_10px_26px_rgba(12,122,134,0.08)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#52bdc8]/70 hover:bg-white hover:shadow-[0_16px_34px_rgba(12,122,134,0.16)] sm:rounded-full sm:py-2.5 sm:pl-3 sm:pr-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#d9efed] bg-gradient-to-br from-[#e7f7f6] to-[#cbeeed] transition-all duration-300 group-hover:scale-110 group-hover:border-[#0c7a86] group-hover:from-[#129b8e] group-hover:to-[#0c7a86] sm:h-16 sm:w-16">
                    <FeatureIcon name={item.icon} />
                  </div>
                  <div className="text-left">
                    <h3 className="text-[16px] font-bold text-[#072238] transition-colors duration-300 group-hover:text-[#0c7a86]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] leading-snug text-[#546a7f]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Know More CTA Button */}
        {showButton && (
          <ScrollReveal direction="up" distance={16} delay={150} duration={600}>
            <div className="mt-11 text-center lg:mt-20">
              <Link
                href={content.button.href}
                className="group inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-[#0c7a86] px-7 text-[15px] font-semibold text-white shadow-[0_12px_28px_rgba(12,122,134,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#09646e] hover:shadow-[0_16px_34px_rgba(12,122,134,0.35)]"
              >
                <span>{content.button.label}</span>
                <FiArrowRight className="text-base transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}