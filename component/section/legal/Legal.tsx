"use client";

import ScrollReveal from "@/component/common/ScrollReveal";
import {
  site,
  type HealthcareLegalDocumentData,
  type SectionProps,
} from "@/data";

export default function Legal({
  data,
  className = "",
}: SectionProps<HealthcareLegalDocumentData>) {
  const content = data ?? site.legal.terms;

  return (
    <section className={`overflow-x-clip bg-white py-8 md:py-12 ${className}`}>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Heading Section */}
        <ScrollReveal direction="up" distance={22} duration={650}>
          <div className="max-w-[680px]">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.18em] text-[#0c7a86]">
              {content.badge}
            </p>
            <h2 className="mt-1.5 text-[28px] font-bold leading-tight tracking-[-0.015em] text-[#0b2545] sm:text-[36px]">
              {content.title}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#546a7f]">
              {content.description}
            </p>
          </div>
        </ScrollReveal>

        {/* Numbered List Below Heading */}
        <ol className="mt-8 flex flex-col gap-3.5">
          {content.items.map((item, index) => (
            <ScrollReveal
              key={item.id}
              direction="up"
              distance={20}
              delay={index * 65}
              duration={550}
            >
              <li className="group relative flex items-start gap-4 overflow-hidden rounded-[16px] border border-[#dcecef] bg-white p-5 shadow-[0_6px_20px_rgba(6,24,44,0.03)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#0c7a86] hover:bg-gradient-to-r hover:from-white hover:to-[#ebf8f9] hover:shadow-[0_16px_34px_rgba(12,122,134,0.16)] sm:gap-5 sm:p-6">
                {/* Left accent bar on hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-gradient-to-b from-[#0c7a86] to-[#52bdc8] transition-transform duration-300 group-hover:scale-y-100"
                />

                {/* Number Badge */}
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6f4f5] text-[15px] font-bold text-[#0c7a86] ring-1 ring-[#52bdc8]/30 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#0c7a86] group-hover:text-white group-hover:shadow-[0_8px_18px_rgba(12,122,134,0.28)]">
                  {index + 1}
                </span>

                {/* Point Content */}
                <div className="min-w-0">
                  <h3 className="text-[18px] font-bold text-[#0b2545] transition-colors duration-200 group-hover:text-[#0c7a86] sm:text-[19px]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[16px] leading-relaxed text-[#546a7f] transition-colors duration-200 group-hover:text-[#355068]">
                    {item.text}
                  </p>
                </div>
              </li>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}