"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { FiChevronDown, FiChevronUp, FiPhoneCall } from "react-icons/fi";
import ScrollReveal from "@/component/common/ScrollReveal";
import { site, type HealthcareFaqData, type SectionProps } from "@/data";

export default function Faq({
  data,
  className = "",
}: SectionProps<HealthcareFaqData>) {
  const content = data ?? site.faq;
  const [selectedCategory, setSelectedCategory] = useState<string>(
    content.categories[0] ?? "All"
  );
  const [openId, setOpenId] = useState<string | null>(
    content.items[0]?.id ?? null
  );

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return content.items;
    return content.items.filter((item) => item.category === selectedCategory);
  }, [content.items, selectedCategory]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    const nextList =
      category === "All"
        ? content.items
        : content.items.filter((item) => item.category === category);
    setOpenId(nextList[0]?.id ?? null);
  };

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      className={`relative overflow-x-clip bg-white py-10 sm:py-14 lg:py-16 ${className}`}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-9">
          {/* Left Column on Desktop (contents on <lg so Heading stays 1st and Image+Card moves 3rd) */}
          <div className="contents lg:col-span-5 lg:flex lg:flex-col lg:gap-6">
            {/* 1. Heading Section */}
            <div className="order-1">
              <ScrollReveal direction="left" distance={22} duration={650}>
                <div>
                  <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#0c7a86]">
                    {content.badge}
                  </p>
                  <h2 className="mt-1.5 text-[30px] font-bold leading-tight tracking-[-0.015em] text-[#0b2545] sm:text-[36px]">
                    {content.title}
                  </h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#546a7f] sm:text-[16px]">
                    {content.description}
                  </p>
                </div>
              </ScrollReveal>
            </div>

            {/* 3. Image with Overlaid Support Card (below FAQ on <lg, below Heading on lg+) */}
            <div className="order-3">
              <ScrollReveal
                direction="left"
                distance={24}
                delay={140}
                duration={700}
              >
                <div className="relative min-h-[340px] overflow-hidden rounded-[22px] border border-[#dcecef] bg-[#06182c] shadow-[0_14px_34px_rgba(6,24,44,0.08)] sm:min-h-[380px]">
                  <Image
                    src={content.supportCard.image}
                    alt={content.supportCard.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover object-center"
                  />

                  {/* Dark/Teal Overlay Gradient for crisp readability */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06182c]/85 via-[#06182c]/35 to-[#0c7a86]/15"
                  />

                  {/* Overlaid "Still have questions?" Card */}
                  <div className="relative z-10 mx-4 mb-4 mt-56 flex flex-col items-center rounded-[18px] border border-white/70 bg-white/65 p-6 text-center shadow-[0_16px_38px_rgba(6,24,44,0.2)] backdrop-blur-md sm:mx-6 sm:mb-6 sm:p-7 lg:mx-16">
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#e6f4f5] text-[#0c7a86] lg:h-16 lg:w-16">
                      <FiPhoneCall className="h-5 w-5 md:h-8 lg:w-8" />
                    </div>

                    <h3 className="text-[18px] font-bold text-[#0b2545]">
                      {content.supportCard.heading}
                    </h3>

                    <p className="mt-1.5 max-w-[270px] text-[14.5px] leading-relaxed text-[#2f3a44]">
                      {content.supportCard.description}
                    </p>

                    <Link
                      href={content.supportCard.buttonHref}
                      className="mt-4 inline-flex h-10 items-center justify-center rounded-lg bg-[#0b7a78] px-6 text-[13.5px] font-semibold text-white shadow-[0_8px_20px_rgba(11,122,120,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#086361]"
                    >
                      {content.supportCard.buttonLabel}
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* 2. Right Column on Desktop / Middle Section on <lg: Filter Tabs + Q&A Accordion */}
          <div className="order-2 lg:col-span-7">
            {/* Category Filter Pills */}
            <ScrollReveal direction="right" distance={20} duration={600}>
              <div
                role="tablist"
                aria-label="FAQ categories"
                className="flex flex-wrap items-center gap-2"
              >
                {content.categories.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleCategoryChange(category)}
                      className={`cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-[#0c7a86] text-white shadow-[0_8px_18px_rgba(12,122,134,0.24)]"
                          : "border border-[#d8e8ec] bg-white text-[#355068] hover:border-[#52bdc8] hover:bg-[#f2fbfb] hover:text-[#0c7a86]"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </ScrollReveal>

            {/* Accordion List */}
            <div className="mt-5 flex flex-col gap-3.5">
              {filteredItems.map((item, idx) => {
                const isOpen = openId === item.id;

                return (
                  <ScrollReveal
                    key={`${selectedCategory}-${item.id}`}
                    direction="right"
                    distance={22}
                    delay={idx * 65}
                    duration={550}
                  >
                    <div
                      className={`group overflow-hidden rounded-[14px] border transition-all duration-300 ${
                        isOpen
                          ? "border-[#0c7a86] bg-gradient-to-br from-[#e7f6f7] via-[#edf9fa] to-[#dff1f3] shadow-[0_12px_28px_rgba(12,122,134,0.12)]"
                          : "border-[#e2eef1] bg-white hover:-translate-y-0.5 hover:border-[#52bdc8] hover:bg-[#f4fbfc] hover:shadow-[0_10px_24px_rgba(12,122,134,0.08)]"
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        onClick={() => toggleItem(item.id)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                      >
                        <span
                          className={`text-[15px] font-bold leading-snug transition-colors duration-200 sm:text-[16px] ${
                            isOpen
                              ? "text-[#06182c]"
                              : "text-[#0b2545] group-hover:text-[#0c7a86]"
                          }`}
                        >
                          {item.question}
                        </span>

                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-all duration-300 ${
                            isOpen
                              ? "bg-[#0c7a86] text-white"
                              : "bg-[#e7f4f5] text-[#0c7a86] group-hover:bg-[#52bdc8]/25"
                          }`}
                        >
                          {isOpen ? (
                            <FiChevronUp className="h-4 w-4 stroke-[2.5]" />
                          ) : (
                            <FiChevronDown className="h-4 w-4 stroke-[2.5]" />
                          )}
                        </span>
                      </button>

                      {/* Smooth Expand/Collapse Answer Container */}
                      <div
                        id={`faq-panel-${item.id}`}
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                          isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="px-5 pb-5 pt-0.5 text-[14px] leading-relaxed text-[#465e73] sm:px-6 sm:text-[14.5px]">
                            {item.answer}
                          </div>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}