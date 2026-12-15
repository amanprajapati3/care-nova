import Link from "next/link";
import {
  FiFacebook,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhoneCall,
  FiYoutube,
} from "react-icons/fi";
import { site, type HealthcareFooterData, type SectionProps } from "@/data";

type FooterContent = typeof site.footer & {
  contact: typeof site.footer.contact & {
    addressLabel?: string;
    phoneLabel?: string;
    emailLabel?: string;
  };
  socialTitle?: string;
  socialLinks?: {
    name: string;
    platform: string;
    href: string;
  }[];
};

function renderSocialIcon(platform: string) {
  switch (platform.toLowerCase()) {
    case "instagram":
      return <FiInstagram className="h-4 w-4" />;
    case "linkedin":
      return <FiLinkedin className="h-4 w-4" />;
    case "youtube":
      return <FiYoutube className="h-4 w-4" />;
    case "facebook":
    default:
      return <FiFacebook className="h-4 w-4" />;
  }
}

export default function Footer({
  data,
  className = "",
}: SectionProps<HealthcareFooterData>) {
  const content = (data ?? site.footer) as FooterContent;

  const quickLinksCol = content.columns.find(
    (col) => col.title.toLowerCase() === "quick links"
  );
  const departmentCol = content.columns.find(
    (col) => col.title.toLowerCase() === "departments"
  );
  const otherCols = content.columns.filter(
    (col) =>
      col.title.toLowerCase() !== "quick links" &&
      col.title.toLowerCase() !== "departments"
  );

  const headingClass = "text-[17px] font-bold text-white";
  const linkClass =
    "inline-block text-[15px] text-white/75 transition-all duration-300 hover:translate-x-1 hover:text-white";

  const renderColumnBlock = (col: NonNullable<typeof quickLinksCol>) => (
    <div key={col.title}>
      <h4 className={headingClass}>{col.title}</h4>
      <ul className="mt-5 space-y-[11px]">
        {col.links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className={`bg-[#075c61] ${className}`}>
      <div className="mx-auto max-w-[1200px] px-4 pt-14 sm:px-6 lg:pt-16">
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[320px_200px_200px_1fr] lg:gap-x-6">
          {/* Brand */}
          <div className="sm:col-span-1 lg:col-span-1">
            <Link href="/" className="inline-block">
              <img
                src={content.logoImage}
                alt={content.siteName}
                className="h-[52px] w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-[290px] text-[15px] leading-[25px] text-white/75">
              {content.desc}
            </p>
          </div>

          {/* SM-MD: Quick Links beside Brand */}
          {quickLinksCol && (
            <div className="hidden sm:block lg:hidden">
              {renderColumnBlock(quickLinksCol)}
            </div>
          )}

          {/* Mobile (<640px): Quick Links & Departments in same row */}
          <div className="grid grid-cols-2 gap-6 sm:hidden">
            {quickLinksCol && renderColumnBlock(quickLinksCol)}
            {departmentCol && renderColumnBlock(departmentCol)}
          </div>

          {/* Desktop Quick Links */}
          {quickLinksCol && (
            <div className="hidden lg:block">
              {renderColumnBlock(quickLinksCol)}
            </div>
          )}

          {/* SM-MD & Desktop Departments */}
          {departmentCol && (
            <div className="hidden sm:block lg:block">
              {renderColumnBlock(departmentCol)}
            </div>
          )}

          {otherCols.map((col) => renderColumnBlock(col))}

          {/* Contact + Social Icons below */}
          <div className="text-left">
            <h4 className={headingClass}>{content.contact.title}</h4>

            <ul className="mt-5 space-y-4 text-[14.5px] text-white/80">
              {/* Address: Icon on left, Title beside icon, Value below title */}
              <li className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#8fe3ea] ring-1 ring-white/15 transition-all duration-300 hover:scale-105 hover:bg-[#52bdc8] hover:text-[#06182c]">
                  <FiMapPin className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-bold uppercase tracking-wider text-white">
                    {content.contact.addressLabel ?? "Visit Us"}
                  </p>
                  <div className="mt-0.5 leading-[21px] text-white/75">
                    {content.contact.address.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              </li>

              {/* Phone: Icon on left, Title beside icon, Value below title */}
              <li className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#8fe3ea] ring-1 ring-white/15 transition-all duration-300 hover:scale-105 hover:bg-[#52bdc8] hover:text-[#06182c]">
                  <FiPhoneCall className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-bold uppercase tracking-wider text-white">
                    {content.contact.phoneLabel ?? "Call Us"}
                  </p>
                  <a
                    href={content.contact.phone.href}
                    className="mt-0.5 inline-block text-white/75 transition-colors duration-300 hover:text-white"
                  >
                    {content.contact.phone.label}
                  </a>
                </div>
              </li>

              {/* Email: Icon on left, Title beside icon, Value below title */}
              <li className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#8fe3ea] ring-1 ring-white/15 transition-all duration-300 hover:scale-105 hover:bg-[#52bdc8] hover:text-[#06182c]">
                  <FiMail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-bold uppercase tracking-wider text-white">
                    {content.contact.emailLabel ?? "Email Us"}
                  </p>
                  <a
                    href={content.contact.email.href}
                    className="mt-0.5 inline-block text-white/75 transition-colors duration-300 hover:text-white"
                  >
                    {content.contact.email.label}
                  </a>
                </div>
              </li>
            </ul>

            {/* Social Icons below Contact items */}
            {content.socialLinks && content.socialLinks.length > 0 && (
              <div className="mt-6">
                {content.socialTitle && (
                  <p className="mb-2.5 text-[12px] font-bold uppercase tracking-[0.14em] text-white/80">
                    {content.socialTitle}
                  </p>
                )}
                <div className="flex items-center gap-2.5">
                  {content.socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#52bdc8] hover:bg-[#52bdc8] hover:text-[#06182c] hover:shadow-[0_8px_18px_rgba(82,188,200,0.35)]"
                    >
                      {renderSocialIcon(social.platform)}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/10 py-6 text-sm text-white/65 lg:mt-12">
          <span>{content.copyright} <a href={content.href} className="text-white">{content.label}</a> </span>
          {content.legalLinks.map((link) => (
            <span key={link.label} className="flex items-center gap-3">
              <span aria-hidden="true">·</span>
              <Link
                href={link.href}
                className="transition-colors duration-300 hover:text-white"
              >
                {link.label}
              </Link>
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}