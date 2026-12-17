"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiPlus, FiX } from "react-icons/fi";
import ScrollReveal from "@/component/common/ScrollReveal";
import { site, type HealthcareGalleryData, type SectionProps } from "@/data";

type GalleryItem = HealthcareGalleryData["items"][number];

const aspectClasses: Record<string, string> = {
  tall: "h-[240px] sm:h-[265px] lg:h-[280px]",
  square: "h-[225px] sm:h-[250px] lg:h-[265px]",
  compact: "h-[185px] sm:h-[200px] lg:h-[205px]",
};

export default function Gallery({
  data,
  className = "",
}: SectionProps<HealthcareGalleryData>) {
  const content = data ?? site.gallery;
  const [selectedCategory, setSelectedCategory] = useState<string>(
    content.categories[0] ?? "All"
  );
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [mobileSlideIndex, setMobileSlideIndex] = useState<number>(0);

  const mobileTrackRef = useRef<HTMLDivElement | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return content.items;
    return content.items.filter((item) => item.category === selectedCategory);
  }, [content.items, selectedCategory]);

  // Reset mobile horizontal scroll and active dot when switching category filters
  useEffect(() => {
    setMobileSlideIndex(0);
    if (mobileTrackRef.current) {
      mobileTrackRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  }, [selectedCategory]);

  const handleMobileScroll = useCallback(() => {
    const track = mobileTrackRef.current;
    if (!track || filteredItems.length === 0) return;

    const firstCard = track.firstElementChild as HTMLElement | null;
    if (!firstCard) return;

    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || "16") || 16;
    const step = firstCard.offsetWidth + gap;

    if (step > 0) {
      const nextIdx = Math.round(track.scrollLeft / step);
      const clampedIdx = Math.max(
        0,
        Math.min(filteredItems.length - 1, nextIdx)
      );
      setMobileSlideIndex((prev) => (prev === clampedIdx ? prev : clampedIdx));
    }
  }, [filteredItems.length]);

  const scrollToMobileSlide = (index: number) => {
    const track = mobileTrackRef.current;
    if (!track) return;

    const firstCard = track.firstElementChild as HTMLElement | null;
    if (!firstCard) return;

    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || "16") || 16;
    const step = firstCard.offsetWidth + gap;

    track.scrollTo({
      left: index * step,
      behavior: "smooth",
    });
    setMobileSlideIndex(index);
  };

  // Distribute items into 3 staggered columns matching the reference layout (tablet/desktop)
  const columns = useMemo(() => {
    const left: GalleryItem[] = [];
    const middle: GalleryItem[] = [];
    const right: GalleryItem[] = [];

    if (selectedCategory === "All") {
      filteredItems.forEach((item) => {
        if (item.column === "middle") middle.push(item);
        else if (item.column === "right") right.push(item);
        else left.push(item);
      });
    } else {
      filteredItems.forEach((item, idx) => {
        const colIdx = idx % 3;
        if (colIdx === 0) left.push(item);
        else if (colIdx === 1) middle.push(item);
        else right.push(item);
      });
    }

    return [left, middle, right];
  }, [filteredItems, selectedCategory]);

  const openModal = (item: GalleryItem) => {
    const idx = filteredItems.findIndex((i) => i.id === item.id);
    setActiveIndex(idx >= 0 ? idx : 0);
  };

  const closeModal = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    if (activeIndex === null || filteredItems.length === 0) return;
    setActiveIndex(
      (activeIndex - 1 + filteredItems.length) % filteredItems.length
    );
  }, [activeIndex, filteredItems.length]);

  const showNext = useCallback(() => {
    if (activeIndex === null || filteredItems.length === 0) return;
    setActiveIndex((activeIndex + 1) % filteredItems.length);
  }, [activeIndex, filteredItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeModal, showPrev, showNext]);

  const activeItem =
    activeIndex !== null ? filteredItems[activeIndex] ?? null : null;

  const renderCard = (item: GalleryItem, isMobileCard = false) => {
    const heightClass = isMobileCard
      ? "h-[245px]"
      : aspectClasses[item.aspect] ?? "h-[230px]";

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => openModal(item)}
        aria-label={`View ${item.title}`}
        className={`group relative w-full overflow-hidden rounded-[22px] bg-gradient-to-br from-[#0a6b73] via-[#128f96] to-[#52bdc8] text-left shadow-[0_12px_28px_rgba(6,24,44,0.08)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(12,122,134,0.2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c7a86] ${heightClass}`}
      >
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 84vw"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Subtle theme tint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06182c]/45 via-[#0c7a86]/15 to-transparent transition-opacity duration-300 group-hover:opacity-90"
        />

        {/* Hover Overlay with Hospital + Icon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#06182c]/45 opacity-0 backdrop-blur-[2px] transition-all duration-300 group-hover:opacity-100"
        >
          <span className="flex h-14 w-14 scale-75 items-center justify-center rounded-full border-2 border-[#52bdc8] bg-[#0c7a86]/95 text-white shadow-[0_10px_28px_rgba(0,0,0,0.3)] transition-all duration-300 group-hover:scale-100">
            <FiPlus className="h-7 w-7 stroke-[2.5]" />
          </span>
          <div className="absolute inset-x-0 bottom-0 translate-y-4 bg-gradient-to-t from-[#04111f]/95 via-[#04111f]/70 to-transparent px-4 pb-4 pt-10 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
            <p className="text-[15px] font-bold leading-tight text-white sm:text-[16px]">
              {item.title}
            </p>
          </div>
        </div>
      </button>
    );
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

        {/* Category Filter Pills */}
        <ScrollReveal direction="up" distance={16} delay={100} duration={600}>
          <div
            role="tablist"
            aria-label="Gallery categories"
            className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
          >
            {content.categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-semibold transition-all duration-200 sm:px-5 sm:text-[13.5px] ${
                    isActive
                      ? "bg-[#0c7a86] text-white shadow-[0_8px_20px_rgba(12,122,134,0.25)]"
                      : "border border-[#d8e8ec] bg-white text-[#355068] hover:border-[#52bdc8] hover:bg-[#f2fbfb] hover:text-[#0c7a86]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Mobile View (< 640px): Smooth Touch Horizontal Scroll + Dynamic Dots */}
        <div className="mt-8 sm:hidden">
          <div
            ref={mobileTrackRef}
            onScroll={handleMobileScroll}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {filteredItems.map((item, idx) => (
              <div
                key={item.id}
                className="w-[84%] shrink-0 snap-center first:pl-0"
              >
                <ScrollReveal
                  key={`${selectedCategory}-m-${item.id}`}
                  direction="up"
                  distance={20}
                  delay={idx * 70}
                  duration={550}
                  className="w-full"
                >
                  {renderCard(item, true)}
                </ScrollReveal>
              </div>
            ))}
          </div>

          {filteredItems.length > 1 && (
            <div
              role="tablist"
              aria-label="Mobile gallery slides"
              className="mt-4 flex items-center justify-center gap-2"
            >
              {filteredItems.map((item, idx) => {
                const isDotActive = idx === mobileSlideIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isDotActive}
                    aria-label={`Go to slide ${idx + 1}: ${item.title}`}
                    onClick={() => scrollToMobileSlide(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      isDotActive
                        ? "w-7 bg-[#0c7a86]"
                        : "w-2.5 bg-[#c9e3e7] hover:bg-[#52bdc8]"
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* Tablet & Desktop View (>= 640px): Staggered 3-Column Gallery Layout */}
        <div className="mt-10 hidden grid-cols-1 gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {columns.map((colItems, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-5 lg:gap-6">
              {colItems.map((item, itemIdx) => (
                <ScrollReveal
                  key={`${selectedCategory}-${item.id}`}
                  direction="up"
                  distance={24}
                  delay={(itemIdx * 3 + colIdx) * 75}
                  duration={600}
                  className="w-full"
                >
                  {renderCard(item, false)}
                </ScrollReveal>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with Prev/Next Slider & Close (X) Button */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06182c]/85 p-3 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-[980px] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#071c32] text-white shadow-[0_25px_70px_rgba(0,0,0,0.55)]"
          >
            {/* Top Bar: Counter & Close (X) Button */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-[#0c7a86]/30 px-3 py-1 text-xs font-semibold text-[#7ae0e8]">
                  {activeItem.category}
                </span>
                <span className="text-xs font-medium text-white/70">
                  {activeIndex + 1} / {filteredItems.length}
                </span>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close image preview"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-[#0c7a86]"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            {/* Main Image Stage + Previous / Next Slider Buttons */}
            <div className="relative flex h-[54vh] min-h-[280px] w-full items-center justify-center bg-[#04111f] sm:h-[64vh]">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#06182c]/80 text-white backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:border-[#52bdc8] hover:bg-[#0c7a86] sm:left-5"
              >
                <FiChevronLeft className="h-6 w-6" />
              </button>

              <Image
                src={activeItem.image}
                alt={activeItem.imageAlt}
                fill
                sizes="100vw"
                className="object-contain px-14 py-3 sm:px-20"
                priority
              />

              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#06182c]/80 text-white backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:border-[#52bdc8] hover:bg-[#0c7a86] sm:right-5"
              >
                <FiChevronRight className="h-6 w-6" />
              </button>
            </div>

            {/* Bottom Caption */}
            <div className="flex flex-col justify-between gap-1 border-t border-white/10 bg-[#071c32] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
              <div>
                <h3 className="text-base font-bold text-white sm:text-lg">
                  {activeItem.title}
                </h3>
                <p className="text-xs text-white/75 sm:text-sm">
                  {activeItem.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}