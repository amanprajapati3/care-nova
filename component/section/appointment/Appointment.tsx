"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  FiArrowRight,
  FiCalendar,
  FiCheck,
  FiClock,
  FiFileText,
  FiPhoneCall,
  FiShield,
} from "react-icons/fi";
import ScrollReveal from "@/component/common/ScrollReveal";
import { site, type HealthcareAppointmentData, type SectionProps } from "@/data";

type HighlightItem = HealthcareAppointmentData["highlights"][number];

function renderHighlightIcon(icon: HighlightItem["icon"]) {
  switch (icon) {
    case "shield":
      return <FiShield className="h-7 w-7 text-[#0c7a86]" />;
    case "file":
      return <FiFileText className="h-7 w-7 text-[#0c7a86]" />;
    case "phone":
      return <FiPhoneCall className="h-7 w-7 text-[#0c7a86]" />;
    case "clock":
    default:
      return <FiClock className="h-7 w-7 text-[#0c7a86]" />;
  }
}

export default function Appointment({
  data,
  className = "",
}: SectionProps<HealthcareAppointmentData>) {
  const content = data ?? site.appointment;
  const router = useRouter();

  const [formState, setFormState] = useState({
    fullName: "",
    phone: "",
    email: "",
    specialty: content.form.specialties[0] ?? "",
    doctor: content.form.doctors[0] ?? "",
    preferredDate: "",
    timeSlot: content.form.timeSlots[1] ?? content.form.timeSlots[0] ?? "",
    reason: "",
    agreed: false,
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push("/thank-you");
  };

  return (
    <section
      className={`relative overflow-x-clip bg-[#f4fafb] py-10 sm:py-14 lg:py-16 ${className}`}
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Left Side: Heading + Short Description + 4 Important Points with Large Icons */}
          <div className="lg:col-span-5">
            <ScrollReveal direction="left" distance={24} duration={650}>
              <div>
                <p className="text-[12.5px] font-bold uppercase tracking-[0.18em] text-[#0c7a86]">
                  {content.badge}
                </p>
                <h2 className="mt-1.5 text-[28px] font-bold leading-tight tracking-[-0.015em] text-[#0b2545] sm:text-[34px] lg:text-[36px]">
                  {content.title}
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#546a7f] sm:text-[15.5px]">
                  {content.description}
                </p>
              </div>
            </ScrollReveal>

            <div className="mt-6 flex flex-col gap-3.5">
              {content.highlights.map((item, idx) => (
                <ScrollReveal
                  key={item.id}
                  direction="left"
                  distance={22}
                  delay={80 + idx * 80}
                  duration={600}
                >
                  <div className="group relative flex items-start gap-4 overflow-hidden rounded-[18px] border border-[#dcecef] bg-white p-4 shadow-[0_8px_22px_rgba(6,24,44,0.03)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#0c7a86] hover:bg-gradient-to-r hover:from-white hover:to-[#ebf8f9] hover:shadow-[0_18px_36px_rgba(12,122,134,0.16)] sm:p-5">
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-gradient-to-b from-[#0c7a86] to-[#52bdc8] transition-transform duration-300 group-hover:scale-y-100"
                    />

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#e6f4f5] ring-1 ring-[#52bdc8]/30 transition-all duration-300 group-hover:-rotate-3 group-hover:scale-110 group-hover:bg-[#0c7a86] group-hover:shadow-[0_10px_20px_rgba(12,122,134,0.28)] [&_svg]:transition-colors [&_svg]:duration-300 group-hover:[&_svg]:text-white">
                      {renderHighlightIcon(item.icon)}
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-[15.5px] font-bold text-[#0b2545] transition-colors duration-200 group-hover:text-[#0c7a86]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#5c7287] group-hover:text-[#3d556b]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Right Side: Schedule Your Appointment Form */}
          <ScrollReveal
            direction="right"
            distance={28}
            delay={120}
            duration={700}
            className="w-full lg:col-span-7"
          >
            <div className="w-full rounded-[20px] border border-[#dce8ec] bg-white p-6 shadow-[0_12px_32px_rgba(6,24,44,0.05)] sm:p-8">
              <h3 className="text-[22px] font-bold tracking-[-0.01em] text-[#0b2545] sm:text-[24px] lg:text-4xl">
                {content.form.heading}
              </h3>
              <p className="mt-1 text-[13px] text-[#5c7287] lg:text-base">
                {content.form.subheading}
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                {/* Row 1: Full Name * & Phone Number * */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="appt-fullname"
                      className="mb-1.5 block text-[12.5px] font-bold text-[#0b2545]"
                    >
                      {content.form.fullNameLabel}
                    </label>
                    <input
                      id="appt-fullname"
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
                      htmlFor="appt-phone"
                      className="mb-1.5 block text-[12.5px] font-bold text-[#0b2545]"
                    >
                      {content.form.phoneLabel}
                    </label>
                    <input
                      id="appt-phone"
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

                {/* Row 2: Email Address & Select Specialty * */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="appt-email"
                      className="mb-1.5 block text-[12.5px] font-bold text-[#0b2545]"
                    >
                      {content.form.emailLabel}
                    </label>
                    <input
                      id="appt-email"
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
                      htmlFor="appt-specialty"
                      className="mb-1.5 block text-[12.5px] font-bold text-[#0b2545]"
                    >
                      {content.form.specialtyLabel}
                    </label>
                    <select
                      id="appt-specialty"
                      name="specialty"
                      required
                      value={formState.specialty}
                      onChange={(e) => {
                        setFormState((prev) => ({
                          ...prev,
                          specialty: e.target.value,
                        }));
                      }}
                      className="h-11 w-full rounded-lg border border-[#d9e7eb] bg-white px-3.5 text-[13.5px] text-[#0b2545] transition-colors focus:border-[#0c7a86] focus:outline-none focus:ring-2 focus:ring-[#52bdc8]/25"
                    >
                      {content.form.specialties.map((spec) => (
                        <option key={spec} value={spec}>
                          {spec}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 3: Select Doctor * & Preferred Date * */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="appt-doctor"
                      className="mb-1.5 block text-[12.5px] font-bold text-[#0b2545]"
                    >
                      {content.form.doctorLabel}
                    </label>
                    <select
                      id="appt-doctor"
                      name="doctor"
                      required
                      value={formState.doctor}
                      onChange={(e) => {
                        setFormState((prev) => ({
                          ...prev,
                          doctor: e.target.value,
                        }));
                      }}
                      className="h-11 w-full rounded-lg border border-[#d9e7eb] bg-white px-3.5 text-[13.5px] text-[#0b2545] transition-colors focus:border-[#0c7a86] focus:outline-none focus:ring-2 focus:ring-[#52bdc8]/25"
                    >
                      {content.form.doctors.map((doc) => (
                        <option key={doc} value={doc}>
                          {doc}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="appt-date"
                      className="mb-1.5 block text-[12.5px] font-bold text-[#0b2545]"
                    >
                      {content.form.preferredDateLabel}
                    </label>
                    <div className="relative">
                      <input
                        id="appt-date"
                        name="preferredDate"
                        type="date"
                        required
                        value={formState.preferredDate}
                        onChange={(e) => {
                          setFormState((prev) => ({
                            ...prev,
                            preferredDate: e.target.value,
                          }));
                        }}
                        className="h-11 w-full rounded-lg border border-[#d9e7eb] bg-white px-3.5 pr-10 text-[13.5px] text-[#0b2545] transition-colors focus:border-[#0c7a86] focus:outline-none focus:ring-2 focus:ring-[#52bdc8]/25"
                      />
                      <FiCalendar
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8ba0b2]"
                      />
                    </div>
                  </div>
                </div>

                {/* Preferred Time Slot * Pills */}
                <div>
                  <span className="mb-2 block text-[12.5px] font-bold text-[#0b2545]">
                    {content.form.timeSlotLabel}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {content.form.timeSlots.map((slot) => {
                      const isSelected = formState.timeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => {
                            setFormState((prev) => ({ ...prev, timeSlot: slot }));
                          }}
                          className={`cursor-pointer rounded-md border px-3 py-1.5 text-[11.5px] font-medium transition-all duration-200 ${
                            isSelected
                              ? "border-[#0c7a86] bg-[#e6f5f6] font-semibold text-[#0b7a78] shadow-2xs"
                              : "border-[#dce8ec] bg-white text-[#546a7f] hover:border-[#52bdc8] hover:bg-[#f4fbfc] hover:text-[#0b2545]"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Reason for Visit */}
                <div>
                  <label
                    htmlFor="appt-reason"
                    className="mb-1.5 block text-[12.5px] font-bold text-[#0b2545]"
                  >
                    {content.form.reasonLabel}
                  </label>
                  <textarea
                    id="appt-reason"
                    name="reason"
                    rows={3}
                    value={formState.reason}
                    onChange={(e) => {
                      setFormState((prev) => ({
                        ...prev,
                        reason: e.target.value,
                      }));
                    }}
                    placeholder={content.form.reasonPlaceholder}
                    className="min-h-[84px] w-full resize-y rounded-lg border border-[#d9e7eb] bg-white px-3.5 py-2.5 text-[13.5px] text-[#0b2545] placeholder:text-[#9eb0c0] transition-colors focus:border-[#0c7a86] focus:outline-none focus:ring-2 focus:ring-[#52bdc8]/25"
                  />
                </div>

                {/* Terms & Privacy Checkbox */}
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
                    {content.form.termsPrefix}{" "}
                    <Link
                      href={content.form.termsLinkHref}
                      className="font-medium text-[#0c7a86] hover:underline"
                    >
                      {content.form.termsLinkLabel}
                    </Link>{" "}
                    and{" "}
                    <Link
                      href={content.form.privacyLinkHref}
                      className="font-medium text-[#0c7a86] hover:underline"
                    >
                      {content.form.privacyLinkLabel}
                    </Link>
                  </span>
                </label>

                {/* Full-Width Confirm Booking CTA */}
                <div className="pt-1">
                  <button
                    type="submit"
                    className="group flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0b7a78] px-6 text-[13.5px] font-semibold text-white shadow-[0_8px_20px_rgba(11,122,120,0.24)] transition-all duration-300 hover:bg-[#086361]"
                  >
                    <span>{content.form.submitLabel}</span>
                    <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}