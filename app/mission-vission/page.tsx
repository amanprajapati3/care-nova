import BannerBreadcrumb from "@/component/common/Breadcrumb";
import MissionVision from "@/component/section/mission/Mission";
import Stats from "@/component/common/Stats";
import CtaBanner from "@/component/common/CtaBanner";
import { site } from "@/data";

export const metadata = {
  title: "Mission & Vision | Care Nova",
  description: "Our mission and vision for compassionate, accessible healthcare.",
};

export default function MissionVissionPage() {
  const bc = site.missionVision.breadcrumb;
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
      <MissionVision />
      <Stats />
      <CtaBanner />
    </main>
  );
}
