import BannerBreadcrumb from "@/component/common/Breadcrumb";
import { site } from "@/data";
import Legal from "@/component/section/legal/Legal";

export default function PrivacyPage() {
  const bc = site.legal.privacy.breadcrumb;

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
      <Legal data={site.legal.privacy}/>
    </>
  );
}
