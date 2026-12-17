import BannerBreadcrumb from "@/component/common/Breadcrumb";
import CtaBanner from "@/component/common/CtaBanner";
import Blog from "@/component/homelayout/Blog";
import { site } from "@/data";
import { Suspense } from "react";

export const metadata = {
  title: "Blog | Care Nova",
  description: "Health insights, wellness tips, and updates from the CareNova medical team.",
};

export default function BlogPage() {
  const bc = site.blog.breadcrumb;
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
      <Suspense>
        <Blog showMoreButton={false} showFilters={true} />
      </Suspense>
      <CtaBanner/>
    </main>
  );
}
