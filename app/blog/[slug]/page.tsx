import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FiArrowRight, FiCalendar, FiCheck, FiClock } from "react-icons/fi";
import ScrollReveal from "@/component/common/ScrollReveal";
import { site } from "@/data";
import BannerBreadcrumb from "@/component/common/Breadcrumb";

type RouteProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return site.blog.blogs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = site.blog.blogs.find((item) => item.slug === slug);

  return {
    title: blog ? `${blog.title} | Care Nova` : "Article | Care Nova",
    description: blog?.desc,
  };
}

async function BlogDetailsContent({ params }: RouteProps) {
  const { slug } = await params;
  const blog = site.blog.blogs.find((item) => item.slug === slug);
  const content =
    site.blog.blogDetails[slug as keyof typeof site.blog.blogDetails];
  const bc = site.blog.breadcrumb;
  const details = (site.blog as any).details;

  if (!blog || !content) notFound();

  const recentPosts = site.blog.blogs
    .filter((item) => item.slug !== slug)
    .slice(0, 4);
  const categories = Array.from(
    new Set(site.blog.blogs.map((item) => item.category))
  );

  return (
    <main className="overflow-x-clip bg-white">
      <BannerBreadcrumb
        title={blog.title}
        highlightedWord={blog.category.split(" ")[0] || "Insights"}
        description={blog.desc}
        homeLabel={(bc as any).homeLabel ?? "Home"}
        homeHref={(bc as any).homeHref ?? "/"}
        parent={{ label: details?.parentLabel ?? bc.current, href: "/blog" }}
        current={blog.title}
        image={bc.image}
        imageAlt={bc.imageAlt ?? bc.title}
      />

      <div className="mx-auto max-w-[1200px] overflow-x-clip px-4 py-8 sm:px-6 sm:py-12">
        <div className="grid items-start gap-7 lg:grid-cols-12 lg:gap-8">
          <article className="min-w-0 lg:col-span-8">
            <ScrollReveal direction="up" distance={20} duration={600}>
              <header className="mb-6">
                <span className="inline-flex rounded-full bg-[#e6f4f5] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.1em] text-[#0c7a86]">
                  {blog.category}
                </span>
                <h1 className="mt-4 text-[32px] font-extrabold leading-tight tracking-[-0.025em] text-[#0b2545] sm:text-[42px]">
                  {blog.title}
                </h1>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-[#5c7287]">
                  <span className="font-semibold text-[#0b2545]">
                    {details?.byLabel} {content.author}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <FiCalendar className="text-base text-[#0c7a86]" />
                    {blog.date}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <FiClock className="text-base text-[#0c7a86]" />
                    {content.readTime}
                  </span>
                </div>
              </header>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={24} delay={80} duration={650}>
              <div>
                <Image
                  src={blog.image}
                  alt={blog.imageAlt}
                  width={1200}
                  height={460}
                  className="max-h-[460px] w-full rounded-2xl object-cover"
                />
                <p className="mt-6 text-[17px] leading-8 text-[#415970]">
                  {blog.desc}
                </p>
              </div>
            </ScrollReveal>

            <div className="mt-7 space-y-7">
              {content.sections.map((section, idx) => (
                <ScrollReveal
                  key={section.title}
                  direction="up"
                  distance={20}
                  delay={idx * 70}
                  duration={600}
                >
                  <section>
                    <h2 className="text-[24px] font-bold tracking-[-0.015em] text-[#0b2545]">
                      {section.title}
                    </h2>
                    <p className="mt-3 text-[16px] leading-8 text-[#546a7f]">
                      {section.text}
                    </p>
                    {"points" in section && section.points && (
                      <ul className="mt-4 space-y-3">
                        {section.points.map((point, pointIdx) => (
                          <ScrollReveal
                            key={point}
                            direction="left"
                            distance={16}
                            delay={pointIdx * 45}
                            duration={500}
                          >
                            <li className="flex items-start gap-3 text-[15px] leading-7 text-[#415970]">
                              <FiCheck className="mt-1 shrink-0 text-base text-[#0c7a86]" />
                              <span>{point}</span>
                            </li>
                          </ScrollReveal>
                        ))}
                      </ul>
                    )}
                  </section>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal direction="up" distance={20} delay={120} duration={650}>
              <blockquote className="mt-9 rounded-2xl border border-[#d3edef] bg-gradient-to-r from-[#e8f7f8] to-[#f4fbfc] px-7 py-6 text-center text-[19px] font-semibold italic leading-relaxed text-[#0b5260]">
                “{content.quote}”
              </blockquote>
            </ScrollReveal>
          </article>

          <aside className="flex flex-col gap-5 self-start lg:sticky lg:top-24 lg:col-span-4">
            <ScrollReveal direction="right" distance={22} duration={650}>
              <section className="rounded-2xl border border-[#dcecef] bg-white p-6 shadow-[0_8px_24px_rgba(6,24,44,0.04)]">
                <h2 className="text-[18px] font-bold text-[#0b2545]">
                  {details?.recentPostsTitle}
                </h2>
                <div className="mt-4 space-y-4">
                  {recentPosts.map((item) => (
                    <Link
                      key={item.id}
                      href={item.href}
                      className="group flex items-center gap-3"
                    >
                      <Image
                        src={item.image}
                        alt=""
                        width={76}
                        height={64}
                        className="h-[64px] w-[76px] shrink-0 rounded-lg object-cover"
                      />
                      <span className="min-w-0">
                        <span className="block text-[14px] font-semibold leading-snug text-[#18334e] transition-colors group-hover:text-[#0c7a86]">
                          {item.title}
                        </span>
                        <span className="mt-1 block text-[12px] text-[#73879a]">
                          {item.date}
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            </ScrollReveal>

            <ScrollReveal
              direction="right"
              distance={22}
              delay={100}
              duration={650}
            >
              <section className="rounded-2xl border border-[#dcecef] bg-white p-6 shadow-[0_8px_24px_rgba(6,24,44,0.04)]">
                <h2 className="text-[18px] font-bold text-[#0b2545]">
                  {details?.categoriesTitle}
                </h2>
                <ul className="mt-4 space-y-3">
                  {categories.map((category) => (
                    <li key={category}>
                      <Link
                        href={`/blog?category=${encodeURIComponent(category)}`}
                        className="flex items-center justify-between rounded-lg px-1 py-1.5 text-[14px] text-[#546a7f] transition-colors hover:bg-[#f3fafa] hover:text-[#0c7a86]"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#52bdc8]" />
                          {category}
                        </span>
                        <span className="text-[12px] font-medium text-[#8295a5]">
                          {
                            site.blog.blogs.filter(
                              (item) => item.category === category
                            ).length
                          }
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </ScrollReveal>

            <ScrollReveal
              direction="right"
              distance={22}
              delay={180}
              duration={650}
            >
              <Link
                href={details?.appointmentHref ?? "/appointment"}
                className="group flex items-center justify-between rounded-2xl bg-[#0b7a78] p-6 text-white transition-colors hover:bg-[#086361]"
              >
                <span>
                  <span className="block text-[12px] font-bold uppercase tracking-[0.13em] text-white/75">
                    {details?.needCareLabel}
                  </span>
                  <span className="mt-1.5 block text-[18px] font-bold">
                    {details?.talkToSpecialistLabel}
                  </span>
                </span>
                <FiArrowRight className="text-xl transition-transform group-hover:translate-x-1" />
              </Link>
            </ScrollReveal>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default function BlogDetailsPage({ params }: RouteProps) {
  return (
    <Suspense>
      <BlogDetailsContent params={params} />
    </Suspense>
  );
}