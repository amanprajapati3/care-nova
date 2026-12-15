import BannerBreadcrumb from "@/component/common/Breadcrumb";
import About from "@/component/homelayout/About";
import WhyChooseUs from "@/component/homelayout/Choose";
import MissionVision from "@/component/section/mission/Mission";
import { site } from "@/data";

export const metadata = {
  title: "About Us | Care Nova",
  description: "Learn about CareNova's compassionate, patient-first healthcare.",
};

export default function AboutUsPage() {
  const bc = site.about.breadcrumb;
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
      <About showButton={false} showExtraDesc={true} />
      
      <WhyChooseUs showButton={false} />
      <div className=" mt-16">
    <MissionVision />
      </div>
  
    </main>
  );
}
