import BannerBreadcrumb from "@/component/common/Breadcrumb";
import CtaBanner from "@/component/common/CtaBanner";
import Testimonial from "@/component/homelayout/Testimonial";
import { site } from "@/data";

export const metadata = {
  title: "Testimonials | Care Nova",
  description: "Real stories from patients and families at CareNova.",
};

export default function TestimonialPage() {
  const bc = site.testimonial.breadcrumb;
  return (
    <main>
      <BannerBreadcrumb
        title={bc.title}
        highlightedWord={bc.highlightedWord}
        description={bc.description}
        current={bc.current}
        image={bc.image}
        imageAlt={bc.imageAlt}
      />
      <Testimonial gridOnDesktop={true} />
      <CtaBanner/>
    </main>
  );
}
