import BannerBreadcrumb from "@/component/common/Breadcrumb";
import Contact from "@/component/section/contact/Contact";
import { site } from "@/data";

export const metadata = {
  title: site.contact.page.metadataTitle,
  description: site.contact.page.metadataDescription,
};

export default function ContactPage() {
  const bc = site.contact.breadcrumb;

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
      <Contact />
    </main>
  );
}
