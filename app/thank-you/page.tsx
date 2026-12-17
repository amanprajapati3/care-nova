import Link from "next/link";
import { FiCheckCircle, FiHome, FiPhone } from "react-icons/fi";
import { site } from "@/data";

export default function ThankYouPage() {
  const content = (site as any).thankYou;

  return (
    <main className="flex min-h-[calc(100vh-140px)] items-center justify-center bg-[linear-gradient(180deg,#f4fbfc_0%,#ffffff_100%)] px-4 py-14 sm:py-20">
      <style>{`
        @keyframes thankyou-rise {
          0% { opacity: 0; transform: translateY(28px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .thankyou-animate { animation: thankyou-rise 700ms cubic-bezier(0.22, 1, 0.36, 1) both; }
      `}</style>
      <section className="thankyou-animate w-full max-w-[720px] rounded-[28px] border border-[#dcecef] bg-white px-6 py-10 text-center shadow-[0_18px_50px_rgba(6,24,44,0.08)] sm:px-10 sm:py-14">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#e7f6f7] text-[#0b7a78] ring-8 ring-[#f2fafb]">
          <FiCheckCircle className="h-10 w-10" />
        </div>
        <p className="mt-7 text-[13px] font-bold uppercase tracking-[0.18em] text-[#0c7a86]">
          {content.eyebrow}
        </p>
        <h1 className="mt-3 text-[34px] font-bold leading-tight tracking-[-0.02em] text-[#0b2545] sm:text-[42px]">
          {content.title}
        </h1>
        <p className="mx-auto mt-4 max-w-[520px] text-[16px] leading-8 text-[#546a7f] sm:text-[17px]">
          {content.description}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={content.primaryCta.href}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#0b7a78] px-7 text-[15px] font-semibold text-white transition-colors hover:bg-[#086361]"
          >
            <FiHome className="h-4 w-4" />
            <span>{content.primaryCta.label}</span>
          </Link>
          <Link
            href={content.secondaryCta.href}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#cfe3e7] bg-white px-7 text-[15px] font-semibold text-[#0b2545] transition-colors hover:border-[#0c7a86] hover:text-[#0c7a86]"
          >
            <FiPhone className="h-4 w-4" />
            <span>{content.secondaryCta.label}</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
