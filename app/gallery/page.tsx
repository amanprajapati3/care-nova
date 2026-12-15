import BannerBreadcrumb from "@/component/common/Breadcrumb";
import Gallery from "@/component/section/gallery/Gallery";
import { site } from "@/data";

export const metadata = {
  title: "Gallery | Care Nova",
  description: "Explore our facilities, departments, equipment, and community health initiatives.",
};

export default function GalleryPage() {
  const bc = site.gallery.breadcrumb;

  return (
    <main>
      <BannerBreadcrumb
        title={bc.title}
        highlightedWord={bc.highlightedWord}
        description={bc.description}
        homeLabel={bc.homeLabel}
        homeHref={bc.homeHref}
        current={bc.current}
        image={bc.image}
        imageAlt={bc.imageAlt}
      />
      <Gallery />
    </main>
  );
}
