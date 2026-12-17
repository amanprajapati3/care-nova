import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowRight, FiCheck } from "react-icons/fi";
import { site } from "@/data";
import BannerBreadcrumb from "@/component/common/Breadcrumb";

type RouteProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return site.departments.departments.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const department = site.departments.departments.find((item) => item.slug === slug);

  return {
    title: department ? `${department.title} Department | Care Nova` : "Department | Care Nova",
    description: department?.desc,
  };
}

export default async function DepartmentDetailsPage({ params }: RouteProps) {
  const { slug } = await params;
  const department = site.departments.departments.find((item) => item.slug === slug);
  const content =
    site.departments.departmentDetails[slug as keyof typeof site.departments.departmentDetails] as any;
  const bc = site.departments.breadcrumb;

  if (!department || !content) notFound();

  return (
    <main className="bg-white">
      <BannerBreadcrumb
        title={`${department.title} Department`}
        highlightedWord="Department"
        description={department.desc}
        homeLabel={(bc as any).homeLabel ?? "Home"}
        homeHref={(bc as any).homeHref ?? "/"}
        parent={{ label: bc.current, href: "/departments" }}
        current={department.title}
        image={bc.image}
        imageAlt={bc.imageAlt ?? bc.title}
      />

      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12">
        <div className="grid items-start gap-7 lg:grid-cols-12 lg:gap-8">
          <article className="lg:col-span-8">
            <Image
              src={content.image}
              alt={`${department.title} care at CareNova`}
              width={1200}
              height={420}
              className="max-h-[420px] w-full rounded-2xl object-cover"
            />
            <p className="mt-6 text-[13px] font-bold uppercase tracking-[0.16em] text-[#0c7a86]">CareNova specialist services</p>
            <h1 className="mt-2 text-[34px] font-extrabold text-[#0b2545] sm:text-[42px]">{department.title} Department</h1>
            <p className="mt-4 text-[16px] leading-8 text-[#546a7f]">{content.overview}</p>

            <section className="mt-7">
              <h2 className="text-[24px] font-bold text-[#0b2545]">Comprehensive care for your needs</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {content.highlights.map((highlight: string) => (
                  <li key={highlight} className="flex items-start gap-3 rounded-xl border border-[#e2eff1] bg-[#f8fcfc] p-4 text-[14px] leading-relaxed text-[#415970]">
                    <FiCheck className="mt-0.5 shrink-0 text-base text-[#0c7a86]" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-7 rounded-2xl border border-[#dcecef] bg-white p-5 shadow-[0_8px_24px_rgba(6,24,44,0.04)] sm:p-7">
              <h2 className="text-[24px] font-bold text-[#0b2545]">Care and treatments</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {content.treatments.map((treatment: string) => (
                  <div key={treatment} className="flex items-center gap-3 text-[14px] text-[#415970]">
                    <FiCheck className="shrink-0 text-base text-[#0c7a86]" />
                    {treatment}
                  </div>
                ))}
              </div>
            </section>
          </article>

          <aside className="self-start lg:sticky lg:top-24 lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-[#dcecef] bg-white shadow-[0_8px_24px_rgba(6,24,44,0.04)]">
              <h2 className="bg-[#eaf7f8] px-5 py-4 text-[18px] font-bold text-[#0b2545]">Our Departments</h2>
              <nav aria-label="Our Departments" className="p-3">
                {site.departments.departments.map((item) => {
                  const active = item.slug === department.slug;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`mb-1.5 flex items-center justify-between rounded-xl px-4 py-3.5 text-[14px] font-semibold transition-colors last:mb-0 ${active ? "bg-[#0c7a86] text-white" : "text-[#415970] hover:bg-[#eff9fa] hover:text-[#0c7a86]"}`}
                    >
                      {item.title}
                      <FiArrowRight className={active ? "text-white" : "text-[#0c7a86]"} />
                    </Link>
                  );
                })}
              </nav>
            </div>
          </aside>
        </div>

        <section className="mt-9 rounded-2xl bg-gradient-to-r from-[#e8f7f8] to-[#f5fbfc] p-6 sm:p-8">
          <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#0c7a86]">The CareNova difference</p>
          <h2 className="mt-1 text-[24px] font-bold text-[#0b2545] sm:text-[28px]">Why Choose Our {department.title} Department?</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {content.whyChoose.map((reason: string) => (
              <div key={reason} className="flex items-start gap-3 rounded-xl bg-white/85 p-4 text-[14px] font-semibold leading-relaxed text-[#415970]">
                <FiCheck className="mt-0.5 shrink-0 text-base text-[#0c7a86]" />
                {reason}
              </div>
            ))}
          </div>

          {Array.isArray(content.impact) && content.impact.length > 0 && (
            <div className="mt-6 border-t border-[#cfe5e8] pt-6">
              <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#0c7a86]">Impact that matters</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {content.impact.map((item: string) => (
                  <div key={item} className="flex items-center gap-3 rounded-xl border border-[#d7ebee] bg-white p-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0c7a86] text-white">
                      <FiCheck className="text-base" />
                    </span>
                    <p className="text-[14px] font-semibold text-[#18334e]">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <Link href="/appointment" className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-[#0b7a78] px-6 text-[14px] font-bold text-white transition-colors hover:bg-[#086361]">
            Book an Appointment <FiArrowRight className="text-base" />
          </Link>
        </section>
      </div>
    </main>
  );
}

