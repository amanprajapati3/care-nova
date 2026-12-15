import BannerBreadcrumb from "@/component/common/Breadcrumb";
import CtaBanner from "@/component/common/CtaBanner";
import Doctors from "@/component/homelayout/Doctors";
import { site } from "@/data";

export const metadata = {
  title: "Doctors | Care Nova",
  description: "Meet our experienced specialists at CareNova.",
};

export default function DoctorsPage() {
  const bc = site.doctors.breadcrumb;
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
      <Doctors showButton={false} gridOnDesktop={true} />
      <CtaBanner/>
    </main>
  );
}
