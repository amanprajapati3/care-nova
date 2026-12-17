"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { FiFileText, FiUpload, FiX } from "react-icons/fi";
import ScrollReveal from "@/component/common/ScrollReveal";

type FormConfig = {
  badge: string;
  title: string;
  description: string;
  submitLabel: string;
  note: string;
  fields: {
    fullName: { label: string; placeholder: string };
    email: { label: string; placeholder: string };
    phone: { label: string; placeholder: string };
    experience: { label: string; placeholder: string };
    currentLocation: { label: string; placeholder: string };
    noticePeriod: { label: string; placeholder: string };
    expectedSalary: { label: string; placeholder: string };
    linkedin: { label: string; placeholder: string };
    resume: { label: string; hint: string };
    coverLetter: { label: string; placeholder: string };
  };
};

export default function CareerApplicationForm({
  jobTitle,
  formConfig,
}: {
  jobTitle: string;
  formConfig: FormConfig;
}) {
  const router = useRouter();
  const [resume, setResume] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const f = formConfig.fields;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push("/thank-you");
  };

  const inputCls =
    "mt-2 h-12 w-full rounded-xl border border-[#d8e8ec] px-4 text-[15px] font-normal text-[#18334e] outline-none transition placeholder:text-[#94a7b8] focus:border-[#0c7a86] focus:ring-2 focus:ring-[#0c7a86]/10";
  const labelCls = "block text-[14px] font-semibold text-[#18334e]";

  return (
    <section
      id="apply"
      className="overflow-x-clip rounded-2xl border border-[#dcecef] bg-white p-6 shadow-[0_8px_24px_rgba(6,24,44,0.04)] sm:p-8"
    >
      <ScrollReveal direction="up" distance={20} duration={600}>
        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#0c7a86]">
            {formConfig.badge}
          </p>
          <h2 className="mt-2 text-[26px] font-bold text-[#0b2545] sm:text-[30px]">
            {formConfig.title}
          </h2>
          <p className="mt-3 max-w-[760px] text-[15px] leading-7 text-[#546a7f]">
            {formConfig.description.replace("{jobTitle}", jobTitle)}
          </p>
        </div>
      </ScrollReveal>

      <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
        <ScrollReveal direction="up" distance={18} delay={55} duration={550}>
          <div className="grid gap-5 md:grid-cols-2">
            <label className={labelCls}>
              {f.fullName.label}
              <input
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder={f.fullName.placeholder}
                className={inputCls}
              />
            </label>
            <label className={labelCls}>
              {f.email.label}
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder={f.email.placeholder}
                className={inputCls}
              />
            </label>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" distance={18} delay={110} duration={550}>
          <div className="grid gap-5 md:grid-cols-2">
            <label className={labelCls}>
              {f.phone.label}
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                placeholder={f.phone.placeholder}
                className={inputCls}
              />
            </label>
            <label className={labelCls}>
              {f.experience.label}
              <input
                name="experience"
                type="text"
                required
                placeholder={f.experience.placeholder}
                className={inputCls}
              />
            </label>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" distance={18} delay={165} duration={550}>
          <div className="grid gap-5 md:grid-cols-2">
            <label className={labelCls}>
              {f.currentLocation.label}
              <input
                name="currentLocation"
                type="text"
                required
                placeholder={f.currentLocation.placeholder}
                className={inputCls}
              />
            </label>
            <label className={labelCls}>
              {f.noticePeriod.label}
              <input
                name="noticePeriod"
                type="text"
                required
                placeholder={f.noticePeriod.placeholder}
                className={inputCls}
              />
            </label>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" distance={18} delay={220} duration={550}>
          <div className="grid gap-5 md:grid-cols-2">
            <label className={labelCls}>
              {f.expectedSalary.label}
              <input
                name="expectedSalary"
                type="text"
                placeholder={f.expectedSalary.placeholder}
                className={inputCls}
              />
            </label>
            <label className={labelCls}>
              {f.linkedin.label}
              <input
                name="linkedin"
                type="url"
                placeholder={f.linkedin.placeholder}
                className={inputCls}
              />
            </label>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" distance={18} delay={275} duration={550}>
          <div>
            <p className={labelCls}>{f.resume.label}</p>
            <label
              htmlFor="resume-upload"
              className="mt-2 flex min-h-[96px] cursor-pointer items-center justify-center gap-4 rounded-xl border border-dashed border-[#9bcdd2] bg-[#f7fcfc] px-5 py-5 text-center transition hover:border-[#0c7a86] hover:bg-[#eff9fa]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e7f5f6] text-[#0c7a86]">
                <FiUpload className="text-2xl" />
              </span>
              <span>
                <span className="block text-[15px] font-bold text-[#18334e]">
                  {f.resume.label}
                </span>
                <span className="mt-1 block text-[13px] text-[#73879a]">
                  {f.resume.hint}
                </span>
              </span>
            </label>
            <input
              ref={fileInputRef}
              id="resume-upload"
              name="resume"
              type="file"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              required
              className="sr-only"
              onChange={(event) => {
                setResume(event.currentTarget.files?.[0] ?? null);
              }}
            />
            {resume && (
              <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-[#dcecef] bg-white px-4 py-3">
                <span className="flex min-w-0 items-center gap-3 text-[14px] text-[#415970]">
                  <FiFileText className="shrink-0 text-lg text-[#0c7a86]" />
                  <span className="truncate">{resume.name}</span>
                  <span className="shrink-0 text-[#8295a5]">
                    ({Math.max(1, Math.round(resume.size / 1024))} KB)
                  </span>
                </span>
                <button
                  type="button"
                  aria-label={`Remove ${resume.name}`}
                  onClick={() => {
                    setResume(null);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#73879a] transition hover:bg-[#fff0f0] hover:text-[#bd3f4b]"
                >
                  <FiX aria-hidden="true" className="text-lg" />
                </button>
              </div>
            )}
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" distance={18} delay={330} duration={550}>
          <label className={labelCls}>
            {f.coverLetter.label}
            <textarea
              name="coverLetter"
              rows={6}
              placeholder={f.coverLetter.placeholder}
              className="mt-2 w-full rounded-xl border border-[#d8e8ec] px-4 py-3 text-[15px] font-normal text-[#18334e] outline-none transition placeholder:text-[#94a7b8] focus:border-[#0c7a86] focus:ring-2 focus:ring-[#0c7a86]/10"
            />
          </label>
        </ScrollReveal>

        <ScrollReveal direction="up" distance={16} delay={385} duration={500}>
          <button
            type="submit"
            className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#0b7a78] px-8 text-[15px] font-bold text-white transition-colors hover:bg-[#086361] sm:w-auto"
          >
            {formConfig.submitLabel}
          </button>
        </ScrollReveal>


      </form>
    </section>
  );
}