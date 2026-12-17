import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiBookOpen, FiCheck, FiClock, FiMapPin } from "react-icons/fi";
import { site } from "@/data";
import BannerBreadcrumb from "@/component/common/Breadcrumb";
import CareerApplicationForm from "./CareerApplicationForm";

type RouteProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return site.careers.openings.jobs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const job = site.careers.openings.jobs.find((item) => item.slug === slug);

  return {
    title: job ? `${job.title} | Careers at Care Nova` : "Career | Care Nova",
    description: job ? `Apply for the ${job.title} position at CareNova.` : "Explore a career at CareNova.",
  };
}

export default async function CareerDetailsPage({ params }: RouteProps) {
  const { slug } = await params;
  const job = site.careers.openings.jobs.find((item) => item.slug === slug);
  const content =
    site.careers.careerDetails[slug as keyof typeof site.careers.careerDetails] as any;
  const bc = site.careers.breadcrumb;
  const formConfig = (site.careers as any).applicationForm;
  const labels = (site.careers as any).detailsLabels ?? {};

  if (!job || !content) notFound();

  return (
    <main className="bg-[#f5fafb]">
      <BannerBreadcrumb
        title={job.title}
        highlightedWord={job.title.split(" ").slice(0, 2).join(" ")}
        description={content.overview}
        homeLabel={bc.homeLabel ?? "Home"}
        homeHref={bc.homeHref ?? "/"}
        parent={{ label: bc.current, href: "/careers" }}
        current={job.title}
        image={bc.image}
        imageAlt={bc.imageAlt ?? bc.title}
      />

      <div className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6 sm:py-12">
        <Link href="/careers" className="mb-6 inline-flex items-center gap-2 text-[15px] font-semibold text-[#0c7a86] hover:text-[#0b2545]">
          <FiArrowLeft className="text-base" /> {labels.backLabel ?? "All openings"}
        </Link>

        <header className="overflow-hidden rounded-2xl border border-[#dcecef] bg-white shadow-[0_8px_24px_rgba(6,24,44,0.04)]">
          <div className="bg-gradient-to-r from-[#e7f5f6] to-white px-6 py-7 sm:px-8 sm:py-9">
            <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#0c7a86]">{labels.heroBadge ?? "CareNova Careers"}</p>
            <h1 className="mt-2 text-[32px] font-extrabold leading-tight text-[#0b2545] sm:text-[42px]">{job.title}</h1>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2.5 text-[15px] text-[#546a7f]">
              <span className="inline-flex items-center gap-2.5"><FiMapPin className="text-lg text-[#0c7a86]" />{job.location}</span>
              <span className="inline-flex items-center gap-2.5"><FiBookOpen className="text-lg text-[#0c7a86]" />{job.department}</span>
              <span className="inline-flex items-center gap-2.5"><FiClock className="text-lg text-[#0c7a86]" />{job.type}</span>
            </div>
          </div>
        </header>

        <div className="mt-7 grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <aside className="self-start rounded-2xl border border-[#dcecef] bg-white p-6 shadow-[0_8px_24px_rgba(6,24,44,0.04)] lg:sticky lg:top-24 lg:col-span-4 sm:p-7">
            <h2 className="text-[24px] font-bold text-[#0b2545]">{labels.overviewTitle ?? "Job Overview"}</h2>
            <p className="mt-3 text-[15px] leading-7 text-[#546a7f]">{content.overview}</p>
            <div className="mt-6 space-y-5">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#0c7a86]">{labels.deptLabel ?? "Department"}</p>
                <p className="mt-1.5 text-[15px] font-semibold text-[#18334e]">{job.department}</p>
              </div>
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#0c7a86]">{labels.locationLabel ?? "Location"}</p>
                <p className="mt-1.5 text-[15px] font-semibold text-[#18334e]">{job.location}</p>
              </div>
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#0c7a86]">{labels.experienceLabel ?? "Experience"}</p>
                <p className="mt-1.5 text-[15px] font-semibold text-[#18334e]">{content.experience}</p>
              </div>
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#0c7a86]">{labels.typeLabel ?? "Employment Type"}</p>
                <p className="mt-1.5 text-[15px] font-semibold text-[#18334e]">{job.type}</p>
              </div>
            </div>
          </aside>

          <div className="space-y-6 lg:col-span-8">
            <section className="rounded-2xl border border-[#dcecef] bg-white p-6 shadow-[0_8px_24px_rgba(6,24,44,0.04)] sm:p-7">
              <h2 className="text-[24px] font-bold text-[#0b2545]">{labels.responsibilitiesTitle ?? "Key Responsibilities"}</h2>
              <ul className="mt-5 space-y-3.5">
                {content.responsibilities.map((item: string) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-7 text-[#415970]">
                    <FiCheck className="mt-1 shrink-0 text-base text-[#0c7a86]" />
                    {item}
                  </li>
                ))}
              </ul>

              <h2 className="mt-8 text-[24px] font-bold text-[#0b2545]">{labels.requirementsTitle ?? "Requirements"}</h2>
              <ul className="mt-5 space-y-3.5">
                {content.requirements.map((item: string) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-7 text-[#415970]">
                    <FiCheck className="mt-1 shrink-0 text-base text-[#0c7a86]" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <div className="mt-8">
          <CareerApplicationForm jobTitle={job.title} formConfig={formConfig} />
        </div>
      </div>
    </main>
  );
}
