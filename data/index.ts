import siteData from "./site.json";

export type RawSiteData = typeof siteData;

export interface SectionProps<T = unknown> {
  data?: T;
  className?: string;
  contentClassName?: string;
  variant?: string;
  isEditable?: boolean;
  onUpdate?: (newData: Partial<T>) => void;
}

export type HealthcareHeaderData =
  typeof siteData.HealthcareIndustries.sections.Header.variants.HealthcareHeader1;
export type HealthcareTopBarData =
  typeof siteData.HealthcareIndustries.sections.TopBar.variants.HealthcareTopBar1;
export type HealthcareFooterData =
  typeof siteData.HealthcareIndustries.sections.Footer.variants.HealthcareFooter1;
export type HealthcareBannerData =
  typeof siteData.HealthcareIndustries.sections.Banner.variants.HealthcareBanner1;
export type HealthcareAppointmentSearchData =
  typeof siteData.HealthcareIndustries.sections.AppointmentSearch.variants.HealthcareAppointmentSearch1;
export type HealthcareStatsData =
  typeof siteData.HealthcareIndustries.sections.Stats.variants.HealthcareStats1;
export type HealthcareDepartmentsData =
  typeof siteData.HealthcareIndustries.sections.Departments.variants.HealthcareDepartments1;
export type HealthcareAboutData =
  typeof siteData.HealthcareIndustries.sections.About.variants.HealthcareAbout1;
export type HealthcareDoctorsData =
  typeof siteData.HealthcareIndustries.sections.Doctors.variants.HealthcareDoctors1;
export type HealthcareTestimonialData =
  typeof siteData.HealthcareIndustries.sections.Testimonial.variants.HealthcareTestimonial1;
export type HealthcareCtaBannerData =
  typeof siteData.HealthcareIndustries.sections.CtaBanner.variants.HealthcareCtaBanner1;
export type HealthcareWhyChooseUsData =
  typeof siteData.HealthcareIndustries.sections.WhyChooseUs.variants.HealthcareWhyChooseUs1;
export type HealthcareBlogData =
  typeof siteData.HealthcareIndustries.sections.Blog.variants.HealthcareBlog1;
export type HealthcareMissionVisionData =
  typeof siteData.HealthcareIndustries.sections.MissionVision.variants.HealthcareMissionVision1;
export type HealthcareGalleryData =
  typeof siteData.HealthcareIndustries.sections.Gallery.variants.HealthcareGallery1;
export type HealthcareContactData =
  typeof siteData.HealthcareIndustries.sections.Contact.variants.HealthcareContact1;
export type HealthcareFaqData =
  typeof siteData.HealthcareIndustries.sections.Faq.variants.HealthcareFaq1;
export type HealthcareEnquiryData =
  typeof siteData.HealthcareIndustries.sections.Enquiry.variants.HealthcareEnquiry1;
export type HealthcareCareersData =
  typeof siteData.HealthcareIndustries.sections.Careers.variants.HealthcareCareers1;
export type HealthcareAppointmentData =
  typeof siteData.HealthcareIndustries.sections.Appointment.variants.HealthcareAppointment1;
export type HealthcareLegalDocumentData =
  typeof siteData.HealthcareIndustries.sections.Legal.variants.HealthcareLegal1.terms;
export type HealthcareThankYouData =
  typeof siteData.HealthcareIndustries.sections.ThankYou.variants.HealthcareThankYou1;
const sec = siteData.HealthcareIndustries.sections;

export const site = {
  header: sec.Header.variants.HealthcareHeader1,
  topBar: sec.TopBar.variants.HealthcareTopBar1,
  footer: sec.Footer.variants.HealthcareFooter1,
  banner: sec.Banner.variants.HealthcareBanner1,
  appointmentSearch: sec.AppointmentSearch.variants.HealthcareAppointmentSearch1,
  stats: sec.Stats.variants.HealthcareStats1,
  departments: sec.Departments.variants.HealthcareDepartments1,
  about: sec.About.variants.HealthcareAbout1,
  doctors: sec.Doctors.variants.HealthcareDoctors1,
  testimonial: sec.Testimonial.variants.HealthcareTestimonial1,
  ctaBanner: sec.CtaBanner.variants.HealthcareCtaBanner1,
  whyChooseUs: sec.WhyChooseUs.variants.HealthcareWhyChooseUs1,
  blog: sec.Blog.variants.HealthcareBlog1,
  missionVision: sec.MissionVision.variants.HealthcareMissionVision1,
  gallery: sec.Gallery.variants.HealthcareGallery1,
  contact: sec.Contact.variants.HealthcareContact1,
  faq: sec.Faq.variants.HealthcareFaq1,
  enquiry: sec.Enquiry.variants.HealthcareEnquiry1,
  careers: sec.Careers.variants.HealthcareCareers1,
  appointment: sec.Appointment.variants.HealthcareAppointment1, 
  legal: sec.Legal.variants.HealthcareLegal1,
  thankYou: sec.ThankYou.variants.HealthcareThankYou1,
};

export default siteData;