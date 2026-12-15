import BannerBreadcrumb from "@/component/common/Breadcrumb";
import CtaBanner from "@/component/common/CtaBanner";
import Departments from "@/component/homelayout/Department";
import { site } from "@/data";

export const metadata = {
  title: "Departments | Care Nova",
  description: "Specialised medical departments at CareNova.",
};

export default function DepartmentsPage() {
  const bc = site.departments.breadcrumb;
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
      <Departments gridOnDesktop={true} />
      <CtaBanner/>
    </main>
  );
}
