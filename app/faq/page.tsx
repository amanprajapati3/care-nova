import Faq from "@/component/section/faq/Faq";
import BannerBreadcrumb from "@/component/common/Breadcrumb";
import { site } from "@/data";
import CtaBanner from "@/component/common/CtaBanner";

export const metadata = {
  title: "Faq | Care Nova",
  description:
    "Get in touch with CareNova for appointments, referrals, and health inquiries.",
};

export default function FaqPage() {
  const bc = site.faq.breadcrumb;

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
      <Faq/>
      <CtaBanner/>
    </>
  );
}
