import { site } from "@/data";
import Enquiry from "@/component/section/enquiry/Enquiry";
import BannerBreadcrumb from "@/component/common/Breadcrumb";

export const metadata = {
  title: site.enquiry.page.metadataTitle,
  description: site.enquiry.page.metadataDescription,
};

export default function EnquiryPage() {
  const bc = site.enquiry.breadcrumb;

  return (
    <>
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
        <Enquiry/>
      </main>
    </>
  );
}
