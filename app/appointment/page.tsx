import BannerBreadcrumb from "@/component/common/Breadcrumb";
import CtaBanner from "@/component/common/CtaBanner";
import Appointment from "@/component/section/appointment/Appointment";
import { site } from "@/data";

export default function AppointmentPage() {
  const bc = site.appointment.breadcrumb;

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
        <Appointment/>
        <CtaBanner/>
      </main>
    </>
  );
}
