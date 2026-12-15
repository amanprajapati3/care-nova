import { FiClock, FiMail, FiPhone } from "react-icons/fi";
import { site, type HealthcareTopBarData, type SectionProps } from "@/data";

export default function TopBar({
  data,
  className = "",
}: SectionProps<HealthcareTopBarData>) {
  const content = data ?? site.topBar;

  return (
    <div className={`bg-[#0b2545] text-white/90 ${className}`}>
      <div className="mx-auto flex h-[42px] max-w-[1200px] items-center justify-between px-4 text-[12.5px] sm:px-6 sm:text-[13px]">
        <div className="flex items-center gap-5 sm:gap-6">
          <a
            href={content.phone.href}
            className="flex items-center gap-2 transition-colors hover:text-white"
          >
            <FiPhone className="text-sm" />
            {content.phone.label}
          </a>
          <a
            href={content.email.href}
            className="hidden items-center gap-2 transition-colors hover:text-white sm:flex"
          >
            <FiMail className="text-sm" />
            {content.email.label}
          </a>
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <FiClock className="text-sm" />
          {content.timing.label}
        </div>
      </div>
    </div>
  );
}
