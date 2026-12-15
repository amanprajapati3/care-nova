import BannerBreadcrumb from "@/component/common/Breadcrumb";
import { site } from "@/data";
import Career from "@/component/section/career/Career";

export default function CareerPage() {
  const bc = site.enquiry.breadcrumb;

  return (
    <>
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
      <Career/>
    </>
  );
}
