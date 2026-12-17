"use client";

import Image from "next/image";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FiArrowRight, FiCalendar, FiChevronDown } from "react-icons/fi";
import ScrollReveal from "../common/ScrollReveal";
import { site, type HealthcareBlogData, type SectionProps } from "@/data";

type BlogProps = SectionProps<HealthcareBlogData> & {
  limit?: number;
  showMoreButton?: boolean;
  showFilters?: boolean;
  initialCategory?: string;
};

function BlogContent({
  data,
  className = "",
  limit,
  showMoreButton = true,
  showFilters = false,
  initialCategory = "All",
}: BlogProps) {
  const content = data ?? site.blog;
  const searchParams = useSearchParams();
  const categoryFromUrl = searchParams.get("category") || initialCategory;
  const [activeCategory, setActiveCategory] = useState(categoryFromUrl);

  useEffect(() => {
    setActiveCategory(categoryFromUrl);
  }, [categoryFromUrl]);

  const categories = ["All", ...Array.from(new Set(content.blogs.map((b) => b.category)))];
  const safeCategory = categories.includes(activeCategory) ? activeCategory : "All";
  const filtered =
    safeCategory === "All"
      ? content.blogs
      : content.blogs.filter((b) => b.category === safeCategory);
  const blogs = typeof limit === "number" ? filtered.slice(0, limit) : filtered;

  return (
    <section className={`overflow-x-clip bg-white pt-8 md:pt-12 ${className}`}>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <ScrollReveal direction="up" distance={22} duration={650}>
          <div className="mx-auto max-w-[560px] text-center">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#0c7a86]">
              {content.badge}
            </p>
            <h2 className="mt-0 text-[30px] font-bold leading-tight tracking-[-0.01em] text-[#0b2545] sm:text-[34px] lg:text-[38px]">
              {content.title}
            </h2>
            {content.description && (
              <p className="mx-auto mt-1 max-w-[520px] text-base leading-relaxed text-[#546a7f] lg:text-[17px]">
                {content.description}
              </p>
            )}
          </div>
        </ScrollReveal>

        {showFilters && (
          <ScrollReveal direction="up" distance={18} delay={100} duration={600}>
            <div className="mt-8">
              <div className="relative mx-auto max-w-[320px] md:hidden">
                <label htmlFor="blog-filter" className="sr-only">
                  Filter blogs by category
                </label>
                <select
                  id="blog-filter"
                  value={safeCategory}
                  onChange={(e) => setActiveCategory(e.target.value)}
                  className="h-12 w-full appearance-none rounded-lg border border-[#d8e8ec] bg-white px-4 pr-10 text-[15px] font-medium text-[#0b2545] outline-none transition-colors focus:border-[#0c7a86] focus:ring-2 focus:ring-[#0c7a86]/10"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === "All" ? "All Categories" : cat}
                    </option>
                  ))}
                </select>
                <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-lg text-[#0c7a86]" />
              </div>

              <div className="hidden flex-wrap justify-center gap-3 md:flex">
                {categories.map((cat) => {
                  const active = cat === safeCategory;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`inline-flex h-11 items-center rounded-full border px-5 text-[14px] font-semibold transition-all duration-300 ${
                        active
                          ? "border-[#0c7a86] bg-[#0c7a86] text-white shadow-[0_10px_24px_rgba(12,122,134,0.2)]"
                          : "border-[#d8e8ec] bg-white text-[#546a7f] hover:border-[#0c7a86]/40 hover:text-[#0c7a86]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        )}

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {blogs.map((blog, idx) => (
            <ScrollReveal
              key={`${safeCategory}-${blog.id}`}
              direction="up"
              distance={24}
              delay={idx * 80}
              duration={600}
              className="h-full"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#d8e8ec] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0c7a86]/40 hover:shadow-[0_18px_40px_rgba(12,122,134,0.12)]">
                <Link
                  href={blog.href}
                  className="relative block aspect-[4/3] overflow-hidden bg-[#e6f4f5]"
                >
                  <Image
                    src={blog.image}
                    alt={blog.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => (e.currentTarget.style.display = "none")}
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#0c7a86] shadow-sm">
                    {blog.category}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <p className="flex items-center gap-2 text-[13px] text-[#546a7f]">
                    <FiCalendar className="text-[#0c7a86]" />
                    {blog.date}
                  </p>
                  <h3 className="mt-3 text-[18px] font-semibold leading-snug text-[#0b2545] transition-colors duration-300 group-hover:text-[#0c7a86]">
                    <Link href={blog.href}>{blog.title}</Link>
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-[#546a7f]">
                    {blog.desc}
                  </p>
                  <Link
                    href={blog.href}
                    className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-[#0c7a86] transition-colors duration-300 hover:text-[#09646e]"
                  >
                    {blog.buttonLabel}
                    <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1.5" />
                  </Link>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {showMoreButton && (
          <ScrollReveal direction="up" distance={16} delay={150} duration={600}>
            <div className="mt-10 text-center">
              <Link
                href={content.moreButton.href}
                className="inline-flex h-[52px] items-center justify-center gap-2 rounded-lg border-2 border-[#0c7a86] bg-white px-7 text-base font-semibold text-[#0c7a86] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0c7a86] hover:text-white"
              >
                {content.moreButton.label}
                <FiArrowRight />
              </Link>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}

export default function Blog(props: BlogProps) {
  return (
    <Suspense fallback={null}>
      <BlogContent {...props} />
    </Suspense>
  );
}