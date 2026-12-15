import BannerBreadcrumb from "@/component/common/Breadcrumb";
import { site } from "@/data";
import Legal from "@/component/section/legal/Legal";

export default function TermsPage() {
  const bc = site.legal.terms.breadcrumb;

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
      <Legal data={site.legal.terms}/>
    </>
  );
}
