"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { FiArrowRight, FiCheck, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import ScrollReveal from "@/component/common/ScrollReveal";
import { site, type HealthcareContactData, type SectionProps } from "@/data";

type ContactInfoCard = HealthcareContactData["infoCards"][number];

function renderInfoIcon(icon: ContactInfoCard["icon"]) {
  switch (icon) {
    case "phone":
      return <FiPhone className="h-5 w-5 text-[#0c7a86] group-hover:text-[#e6f4f5] md:h-8 lg:w-8" />;
    case "email":
      return <FiMail className="h-5 w-5 text-[#0c7a86] group-hover:text-[#e6f4f5] md:h-8 lg:w-8" />;
    case "location":
    default:
      return <FiMapPin className="h-5 w-5 text-[#0c7a86] group-hover:text-[#e6f4f5] md:h-8 lg:w-8" />;
  }
}

export default function Contact({
  data,
  className = "",
}: SectionProps<HealthcareContactData>) {
  const content = data ?? site.contact;
  const router = useRouter();

  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    agreed: false,
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push("/thank-you");
  };

  return (
    <section
      className={`relative overflow-x-clip bg-white py-8 md:py-12 ${className}`}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Heading Section: Eyebrow, Title, Short Description */}
        <ScrollReveal direction="up" distance={22} duration={650}>
          <div className="mx-auto max-w-[560px] text-center">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#0c7a86]">
              {content.badge}
            </p>
            <h2 className="mt-1 text-[30px] font-bold leading-tight tracking-[-0.01em] text-[#0b2545] sm:text-[34px] lg:text-[38px]">
              {content.title}
            </h2>
            <p className="mx-auto mt-1 max-w-[520px] text-base leading-relaxed text-[#546a7f] lg:text-[17px]">
              {content.description}
            </p>
          </div>
        </ScrollReveal>

        {/* Top 3 Contact Info Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3 lg:gap-6">
          {content.infoCards.map((card, idx) => (
            <ScrollReveal
              key={card.id}
              direction="up"
              distance={22}
              delay={idx * 85}
              duration={600}
              className="h-full"
            >
              <div className="group flex h-full flex-col items-center rounded-[18px] border border-[#e3eff2] bg-white px-5 py-6 text-center shadow-[0_8px_24px_rgba(6,24,44,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#52bdc8]/60 hover:shadow-[0_14px_30px_rgba(12,122,134,0.1)]">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#e6f4f5] transition-all duration-300 group-hover:bg-[#0c7a86] md:h-16 md:w-16">
                  {renderInfoIcon(card.icon)}
                </div>
                <h3 className="text-[16px] font-bold text-[#0b2545]">
                  {card.title}
                </h3>
                <div className="mt-1.5 space-y-0.5 text-[13.5px] leading-snug text-[#5c7287]">
                  {card.lines.map((line, lineIdx) => (
                    <p key={lineIdx}>{line}</p>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom Split: Left Form, Right Google Map Only */}
        <div className="mt-6 grid grid-cols-1 items-stretch gap-6 lg:mt-7 lg:grid-cols-2 lg:gap-7">
          {/* Left: Send us a message Form */}
          <ScrollReveal
            direction="left"
            distance={26}
            duration={700}
            className="h-full"
          >
            <div className="h-full w-full rounded-[20px] border border-[#e3eff2] bg-white p-6 shadow-[0_10px_28px_rgba(6,24,44,0.04)] sm:p-8">
              <h3 className="text-[22px] font-bold tracking-[-0.01em] text-[#0b2545] sm:text-[24px] lg:text-4xl">
                {content.form.heading}
              </h3>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-[13px] font-semibold text-[#0b2545]"
                    >
                      {content.form.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => {
                        setFormState((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }));
                      }}
                      placeholder={content.form.namePlaceholder}
                      className="h-11 w-full rounded-lg border border-[#d6e5e9] bg-white px-3.5 text-[14px] text-[#0b2545] placeholder:text-[#9cb0c2] transition-colors focus:border-[#0c7a86] focus:outline-none focus:ring-2 focus:ring-[#52bdc8]/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-[13px] font-semibold text-[#0b2545]"
                    >
                      {content.form.phoneLabel}
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={formState.phone}
                      onChange={(e) => {
                        setFormState((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }));
                      }}
                      placeholder={content.form.phonePlaceholder}
                      className="h-11 w-full rounded-lg border border-[#d6e5e9] bg-white px-3.5 text-[14px] text-[#0b2545] placeholder:text-[#9cb0c2] transition-colors focus:border-[#0c7a86] focus:outline-none focus:ring-2 focus:ring-[#52bdc8]/25"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-[13px] font-semibold text-[#0b2545]"
                  >
                    {content.form.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => {
                      setFormState((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }));
                    }}
                    placeholder={content.form.emailPlaceholder}
                    className="h-11 w-full rounded-lg border border-[#d6e5e9] bg-white px-3.5 text-[14px] text-[#0b2545] placeholder:text-[#9cb0c2] transition-colors focus:border-[#0c7a86] focus:outline-none focus:ring-2 focus:ring-[#52bdc8]/25"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-[13px] font-semibold text-[#0b2545]"
                  >
                    {content.form.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => {
                      setFormState((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }));
                    }}
                    placeholder={content.form.messagePlaceholder}
                    className="min-h-[112px] w-full resize-y rounded-lg border border-[#d6e5e9] bg-white px-3.5 py-2.5 text-[14px] text-[#0b2545] placeholder:text-[#9cb0c2] transition-colors focus:border-[#0c7a86] focus:outline-none focus:ring-2 focus:ring-[#52bdc8]/25"
                  />
                </div>

                <label className="flex cursor-pointer select-none items-center gap-2.5 pt-0.5">
                  <input
                    type="checkbox"
                    required
                    checked={formState.agreed}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        agreed: e.target.checked,
                      }))
                    }
                    className="sr-only"
                  />
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                      formState.agreed
                        ? "border-[#0b7a78] bg-[#0b7a78] text-white"
                        : "border-[#c7dce1] bg-white"
                    }`}
                  >
                    {formState.agreed && <FiCheck className="h-3 w-3 stroke-[3]" />}
                  </span>
                  <span className="text-[12.5px] text-[#546a7f]">
                    {(content.form as any).consentPrefix}{" "}
                    <Link
                      href={(content.form as any).termsLinkHref}
                      className="font-medium text-[#0c7a86] hover:underline"
                    >
                      {(content.form as any).termsLinkLabel}
                    </Link>{" "}
                    {(content.form as any).consentMiddle}{" "}
                    <Link
                      href={(content.form as any).privacyLinkHref}
                      className="font-medium text-[#0c7a86] hover:underline"
                    >
                      {(content.form as any).privacyLinkLabel}
                    </Link>
                    {(content.form as any).consentSuffix}
                  </span>
                </label>

                <button
                  type="submit"
                  className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0b7a78] px-6 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(11,122,120,0.22)] transition-all duration-300 hover:bg-[#086361]"
                >
                  <span>{content.form.submitLabel}</span>
                  <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </form>
            </div>
          </ScrollReveal>

          {/* Right: Location (local image) */}
          <ScrollReveal
            direction="right"
            distance={26}
            delay={120}
            duration={700}
            className="h-full"
          >
            <div className="relative h-[340px] w-full overflow-hidden rounded-[20px] border border-[#e3eff2] bg-[#eef7f8] shadow-[0_10px_28px_rgba(6,24,44,0.04)] sm:h-[400px] lg:h-full lg:min-h-full">
              <Image
                src={(content.map as any).image}
                alt={(content.map as any).imageAlt || content.map.title}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b2545]/85 via-[#0b2545]/35 to-transparent p-5 sm:p-6">
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/80">
                  {content.map.title}
                </p>
                <p className="mt-2 text-[16px] font-semibold leading-relaxed text-white">
                  {(content.map as any).addressLabel}
                </p>
                <a
                  href={(content.map as any).directionsHref || "/contact-us"}
                  className="mt-4 inline-flex h-11 items-center rounded-lg bg-[#0c7a86] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#09646e]"
                >
                  {(content.map as any).directionsLabel || "Get Directions"}
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}