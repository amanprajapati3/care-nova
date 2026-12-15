import About from "@/component/homelayout/About";
import Banner from "@/component/homelayout/Banner";
import Blog from "@/component/homelayout/Blog";
import CtaBanner from "@/component/common/CtaBanner";
import Departments from "@/component/homelayout/Department";
import Stats from "@/component/common/Stats";
import Testimonial from "@/component/homelayout/Testimonial";
import WhyChooseUs from "@/component/homelayout/Choose";

export default function HomeSection(){
    return(
        <>
        <Banner/>
        <About/>
        <WhyChooseUs/>
        <Stats/>
        <Departments gridOnDesktop />
        <Testimonial/>
        <Blog limit={4} />
        <CtaBanner/>
        </>
    )
}