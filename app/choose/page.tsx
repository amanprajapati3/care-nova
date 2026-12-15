import BannerBreadcrumb from "@/component/common/Breadcrumb";
import WhyChooseUs from "@/component/homelayout/Choose";
import Doctors from "@/component/homelayout/Doctors";
import CtaBanner from "@/component/common/CtaBanner";
import { site } from "@/data";

export const metadata = {
  title: "Why Choose Us | Care Nova",
  description: "Discover what makes CareNova's care different.",
};

export default function ChoosePage() {
  const bc = site.whyChooseUs.breadcrumb;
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
      <WhyChooseUs showButton={false} />
      <div className="mt-16">
      <Doctors />
      </div>

      <CtaBanner />
    </main>
  );
}
