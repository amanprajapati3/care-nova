"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { FiArrowRight, FiCheck, FiClock, FiMail, FiPhone } from "react-icons/fi";
import ScrollReveal from "@/component/common/ScrollReveal";
import { site, type HealthcareEnquiryData, type SectionProps } from "@/data";

export default function Enquiry({
  data,
  className = "",
}: SectionProps<HealthcareEnquiryData>) {
  const content = data ?? site.enquiry;
  const router = useRouter();

  const [formState, setFormState] = useState({
    fullName: "",
    phone: "",
    email: "",
    department: "",
    preferredDate: "",
    preferredTime: "",
    message: "",
    agreed: true,
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push("/thank-you");
  };

  return (
    <section
      className={`relative overflow-x-clip bg-[#f5fbfc] py-8 md:py-12 ${className}`}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Heading Section: Eyebrow, Title, Short Description */}
        <ScrollReveal direction="up" distance={22} duration={650}>
          <div className="mx-auto max-w-[620px] text-center">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#0c7a86]">
              {content.badge}
            </p>
            <h2 className="mt-1 text-[30px] font-bold leading-tight tracking-[-0.01em] text-[#0b2545] sm:text-[34px] lg:text-[38px]">
              {content.title}
            </h2>
            <p className="mx-auto mt-2 max-w-[550px] text-[15px] leading-relaxed text-[#546a7f] sm:text-[16px]">
              {content.description}
            </p>
          </div>
        </ScrollReveal>

        {/* Main Split Grid */}
        <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-7">
          {/* Left Form Card */}
          <ScrollReveal
            direction="left"
            distance={26}
            duration={700}
            className="w-full lg:col-span-7"
          >
            <div className="w-full rounded-[20px] border border-[#e3eff2] bg-white p-6 shadow-[0_10px_30px_rgba(6,24,44,0.04)] sm:p-8">
              <h3 className="text-[22px] font-bold tracking-[-0.01em] text-[#0b2545] sm:text-[24px] lg:text-4xl">
                {content.form.heading}
              </h3>
              <p className="mt-1 text-[13.5px] text-[#5c7287]">
                {content.form.subheading}
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {/* Row 1: Full name * & Phone number * */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-fullname"
                      className="mb-1.5 block text-[12.5px] font-bold text-[#0b2545]"
                    >
                      {content.form.fullNameLabel}
                    </label>
                    <input
                      id="enquiry-fullname"
                      name="fullName"
                      type="text"
                      required
                      value={formState.fullName}
                      onChange={(e) => {
                        setFormState((prev) => ({
                          ...prev,
                          fullName: e.target.value,
                        }));
                      }}
                      placeholder={content.form.fullNamePlaceholder}
                      className="h-11 w-full rounded-lg border border-[#d9e7eb] bg-white px-3.5 text-[13.5px] text-[#0b2545] placeholder:text-[#9eb0c0] transition-colors focus:border-[#0c7a86] focus:outline-none focus:ring-2 focus:ring-[#52bdc8]/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="mb-1.5 block text-[12.5px] font-bold text-[#0b2545]"
                    >
                      {content.form.phoneLabel}
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) => {
                        setFormState((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }));
                      }}
                      placeholder={content.form.phonePlaceholder}
                      className="h-11 w-full rounded-lg border border-[#d9e7eb] bg-white px-3.5 text-[13.5px] text-[#0b2545] placeholder:text-[#9eb0c0] transition-colors focus:border-[#0c7a86] focus:outline-none focus:ring-2 focus:ring-[#52bdc8]/25"
                    />
                  </div>
                </div>

                {/* Row 2: Email address & Department */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="mb-1.5 block text-[12.5px] font-bold text-[#0b2545]"
                    >
                      {content.form.emailLabel}
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      value={formState.email}
                      onChange={(e) => {
                        setFormState((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }));
                      }}
                      placeholder={content.form.emailPlaceholder}
                      className="h-11 w-full rounded-lg border border-[#d9e7eb] bg-white px-3.5 text-[13.5px] text-[#0b2545] placeholder:text-[#9eb0c0] transition-colors focus:border-[#0c7a86] focus:outline-none focus:ring-2 focus:ring-[#52bdc8]/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-department"
                      className="mb-1.5 block text-[12.5px] font-bold text-[#0b2545]"
                    >
                      {content.form.departmentLabel}
                    </label>
                    <select
                      id="enquiry-department"
                      name="department"
                      value={formState.department}
                      onChange={(e) => {
                        setFormState((prev) => ({
                          ...prev,
                          department: e.target.value,
                        }));
                      }}
                      className="h-11 w-full rounded-lg border border-[#d9e7eb] bg-white px-3.5 text-[13.5px] text-[#0b2545] transition-colors focus:border-[#0c7a86] focus:outline-none focus:ring-2 focus:ring-[#52bdc8]/25"
                    >
                      <option value="">
                        {content.form.departmentPlaceholder}
                      </option>
                      {content.form.departments.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 3: Preferred date & Preferred time */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-date"
                      className="mb-1.5 block text-[12.5px] font-bold text-[#0b2545]"
                    >
                      {content.form.preferredDateLabel}
                    </label>
                    <input
                      id="enquiry-date"
                      name="preferredDate"
                      type="date"
                      value={formState.preferredDate}
                      onChange={(e) => {
                        setFormState((prev) => ({
                          ...prev,
                          preferredDate: e.target.value,
                        }));
                      }}
                      className="h-11 w-full rounded-lg border border-[#d9e7eb] bg-white px-3.5 text-[13.5px] text-[#0b2545] placeholder:text-[#9eb0c0] transition-colors focus:border-[#0c7a86] focus:outline-none focus:ring-2 focus:ring-[#52bdc8]/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-time"
                      className="mb-1.5 block text-[12.5px] font-bold text-[#0b2545]"
                    >
                      {content.form.preferredTimeLabel}
                    </label>
                    <select
                      id="enquiry-time"
                      name="preferredTime"
                      value={formState.preferredTime}
                      onChange={(e) => {
                        setFormState((prev) => ({
                          ...prev,
                          preferredTime: e.target.value,
                        }));
                      }}
                      className="h-11 w-full rounded-lg border border-[#d9e7eb] bg-white px-3.5 text-[13.5px] text-[#0b2545] transition-colors focus:border-[#0c7a86] focus:outline-none focus:ring-2 focus:ring-[#52bdc8]/25"
                    >
                      <option value="">
                        {content.form.preferredTimePlaceholder}
                      </option>
                      {content.form.timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Your message */}
                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="mb-1.5 block text-[12.5px] font-bold text-[#0b2545]"
                  >
                    {content.form.messageLabel}
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    value={formState.message}
                    onChange={(e) => {
                      setFormState((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }));
                    }}
                    placeholder={content.form.messagePlaceholder}
                    className="min-h-[112px] w-full resize-y rounded-lg border border-[#d9e7eb] bg-white px-3.5 py-2.5 text-[13.5px] text-[#0b2545] placeholder:text-[#9eb0c0] transition-colors focus:border-[#0c7a86] focus:outline-none focus:ring-2 focus:ring-[#52bdc8]/25"
                  />
                </div>

                {/* Consent Checkbox */}
                <label className="flex cursor-pointer select-none items-center gap-2.5 pt-0.5">
                  <input
                    type="checkbox"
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

                {/* Submit Button */}
                <div className="pt-1">
                  <button
                    type="submit"
                    className="group inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0b7a78] px-6 text-[13.5px] font-semibold text-white shadow-[0_8px_20px_rgba(11,122,120,0.22)] transition-all duration-300 hover:bg-[#086361]"
                  >
                    <span>{content.form.submitLabel}</span>
                    <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </form>
            </div>
          </ScrollReveal>

          {/* Right Column: "What happens next?" + "Prefer to talk now?" */}
          <div className="flex w-full flex-col gap-5 lg:col-span-5">
            {/* What happens next? Card */}
            <ScrollReveal direction="right" distance={26} delay={100} duration={700}>
              <div className="rounded-[20px] border border-[#e3eff2] bg-white p-6 shadow-[0_10px_30px_rgba(6,24,44,0.04)] sm:p-7">
                <h3 className="text-[18px] font-bold text-[#0b2545] lg:text-3xl">
                  {content.nextSteps.heading}
                </h3>

                <div className="mt-5 space-y-5">
                  {content.nextSteps.steps.map((item, idx) => (
                    <ScrollReveal
                      key={item.step}
                      direction="right"
                      distance={18}
                      delay={140 + idx * 75}
                      duration={550}
                    >
                      <div className="flex items-start gap-3.5">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0b7a78] text-[12px] font-bold text-white shadow-[0_4px_12px_rgba(11,122,120,0.25)] md:h-12 md:w-12 md:text-xl">
                          {item.step}
                        </span>
                        <div>
                          <h4 className="text-[14px] font-bold leading-snug text-[#0b2545] md:text-lg">
                            {item.title}
                          </h4>
                          <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#5c7287] md:text-sm">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Prefer to talk now? Card */}
            <ScrollReveal direction="right" distance={26} delay={180} duration={700}>
              <div className="rounded-[20px] border border-[#d9ecef] bg-[#e6f3f4] p-6 shadow-[0_8px_24px_rgba(6,24,44,0.03)] sm:p-7">
                <h3 className="text-[18px] font-bold text-[#0b2545] lg:text-3xl">
                  {content.quickContact.heading}
                </h3>

                <div className="mt-4 space-y-2.5 text-[13px] text-[#355068] lg:space-y-4">
                  <a
                    href={`tel:${content.quickContact.phone.replace(/[^+\d]/g, "")}`}
                    className="flex items-center gap-2.5 transition-colors hover:text-[#0c7a86]"
                  >
                    <FiPhone className="h-4 w-4 shrink-0 text-[#0c7a86] md:h-6 md:w-6" />
                    <span className="text-sm md:text-base">{content.quickContact.phone}</span>
                  </a>

                  <a
                    href={`mailto:${content.quickContact.email}`}
                    className="flex items-center gap-2.5 transition-colors hover:text-[#0c7a86]"
                  >
                    <FiMail className="h-4 w-4 shrink-0 text-[#0c7a86] md:h-6 md:w-6" />
                    <span className="text-sm md:text-base">{content.quickContact.email}</span>
                  </a>

                  <div className="flex items-center gap-2.5">
                    <FiClock className="h-4 w-4 shrink-0 text-[#0c7a86] md:h-6 md:w-6" />
                    <span className="text-sm md:text-base">{content.quickContact.hours}</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}