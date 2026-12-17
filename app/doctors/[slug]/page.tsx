import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowRight, FiCheck, FiClock } from "react-icons/fi";
import { site } from "@/data";
import BannerBreadcrumb from "@/component/common/Breadcrumb";

type RouteProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return site.doctors.doctors.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const doctor = site.doctors.doctors.find((item) => item.slug === slug);

  return {
    title: doctor ? `${doctor.name} | Care Nova` : "Doctor | Care Nova",
    description: doctor
      ? `${doctor.name}, ${doctor.specialty} specialist at CareNova.`
      : "Meet a CareNova specialist.",
  };
}

export default async function DoctorDetailsPage({ params }: RouteProps) {
  const { slug } = await params;
  const doctor = site.doctors.doctors.find((item) => item.slug === slug);
  const content =
    site.doctors.doctorDetails[slug as keyof typeof site.doctors.doctorDetails];
  const bc = site.doctors.breadcrumb;

  if (!doctor || !content) notFound();

  return (
    <main className="bg-white">
      <BannerBreadcrumb
        title={doctor.name}
        highlightedWord={doctor.name.split(" ").slice(-1)[0]}
        description={doctor.specialty}
        homeLabel={(bc as any).homeLabel ?? "Home"}
        homeHref={(bc as any).homeHref ?? "/"}
        parent={{ label: bc.current, href: "/doctors" }}
        current={doctor.name}
        image={bc.image}
        imageAlt={bc.imageAlt ?? bc.title}
      />

      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-7">
          <div className="lg:col-span-8">
            <section className="grid gap-6 sm:grid-cols-[280px_1fr]">
              <Image
                src={doctor.image}
                alt={doctor.name}
                width={560}
                height={620}
                className="h-[300px] w-full rounded-2xl object-cover sm:h-[320px]"
              />
              <div className="py-1">
                <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#0c7a86]">{doctor.specialty}</p>
                <h1 className="mt-2 text-[32px] font-extrabold leading-tight text-[#0b2545] sm:text-[40px]">{doctor.name}</h1>
                <p className="mt-4 text-[15px] leading-7 text-[#546a7f]">{content.bio}</p>
                <ul className="mt-5 space-y-2.5 text-[14px] text-[#415970]">
                  {content.qualifications.map((qualification) => (
                    <li key={qualification} className="flex items-start gap-2.5">
                      <FiCheck className="mt-0.5 shrink-0 text-base text-[#0c7a86]" />
                      {qualification}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/appointment"
                  className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-[#0b7a78] px-6 text-[14px] font-bold text-white shadow-[0_8px_18px_rgba(11,122,120,0.18)] transition-colors hover:bg-[#086361]"
                >
                  Book Appointment <FiArrowRight className="text-base" />
                </Link>
              </div>
            </section>

            <section className="mt-8 rounded-2xl border border-[#dcecef] bg-white p-5 shadow-[0_8px_24px_rgba(6,24,44,0.04)] sm:p-7">
              <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#0c7a86]">Professional journey</p>
              <h2 className="mt-1 text-[24px] font-bold text-[#0b2545]">Experience</h2>
              <ol className="mt-5 space-y-5 border-l-2 border-[#cce8eb] pl-5">
                {content.timeline.map((item) => (
                  <li key={`${item.period}-${item.role}`} className="relative">
                    <span className="absolute -left-[27px] top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#0c7a86] ring-2 ring-[#cce8eb]" />
                    <p className="text-[13px] font-bold text-[#0c7a86]">{item.period}</p>
                    <h3 className="mt-1 text-[17px] font-bold text-[#18334e]">{item.role}</h3>
                    <p className="mt-1 text-[14px] text-[#667d90]">{item.place}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-6 rounded-2xl bg-[#f2f9fa] p-5 sm:p-7">
              <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#0c7a86]">Recognition</p>
              <h2 className="mt-1 text-[24px] font-bold text-[#0b2545]">Achievements</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {content.achievements.map((achievement) => (
                  <li key={achievement} className="flex items-start gap-3 rounded-xl bg-white p-4 text-[14px] leading-relaxed text-[#415970]">
                    <FiCheck className="mt-0.5 shrink-0 text-base text-[#0c7a86]" />
                    {achievement}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="flex flex-col gap-5 self-start lg:sticky lg:top-24 lg:col-span-4">
            <section className="rounded-2xl border border-[#dcecef] bg-gradient-to-br from-[#eef9fa] to-white p-6 shadow-[0_8px_24px_rgba(6,24,44,0.04)]">
              <h2 className="text-[18px] font-bold text-[#0b2545]">Specializations</h2>
              <ul className="mt-4 space-y-3.5">
                {content.specializations.map((specialization) => (
                  <li key={specialization} className="flex items-start gap-3 text-[14px] leading-relaxed text-[#415970]">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#d9f0f1] text-[#0c7a86]">
                      <FiCheck className="text-[12px]" />
                    </span>
                    {specialization}
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-2xl border border-[#dcecef] bg-white p-6 shadow-[0_8px_24px_rgba(6,24,44,0.04)]">
              <h2 className="flex items-center gap-2.5 text-[18px] font-bold text-[#0b2545]">
                <FiClock className="text-lg text-[#0c7a86]" />
                Working Hours
              </h2>
              <ul className="mt-4 space-y-3">
                {content.workingHours.map((hours) => (
                  <li key={hours} className="border-b border-[#edf2f4] pb-3 text-[14px] leading-relaxed text-[#546a7f] last:border-0 last:pb-0">
                    {hours}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[12px] leading-relaxed text-[#8295a5]">Hours may vary on public holidays. Please confirm when booking.</p>
            </section>
          </aside>
        </div>

        <section className="mt-10">
          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#0c7a86]">Patient stories</p>
            <h2 className="mt-1 text-[24px] font-bold text-[#0b2545]">Patient Testimonials</h2>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {content.testimonials.map((item) => (
              <blockquote key={item.patient} className="rounded-2xl border border-[#dcecef] bg-[#f5fbfc] p-6 shadow-[0_8px_24px_rgba(6,24,44,0.04)]">
                <p className="text-[15px] leading-7 text-[#415970]">“{item.quote}”</p>
                <footer className="mt-3 text-[13px] font-bold text-[#0c7a86]">— {item.patient}</footer>
              </blockquote>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

