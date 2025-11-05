import React from "react";
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  X,
  Pin,
} from "lucide-react";

const socialLinks = [
  {
    href: "https://www.facebook.com/GPSCop2025",
    label: "Facebook",
    icon: <Facebook size={18} />,
  },
  {
    href: "https://x.com/GPSCop",
    label: "X (Twitter)",
    icon: <X size={18} />,
  },
  {
    href: "https://www.instagram.com/_gpscop/",
    label: "Instagram",
    icon: <Instagram size={18} />,
  },
  {
    href: "https://www.linkedin.com/company/gpscop/",
    label: "LinkedIn",
    icon: <Linkedin size={18} />,
  },
  {
    href: "https://www.youtube.com/channel/UCDo8tEIeaK7LGOKFP7VgTTw",
    label: "YouTube",
    icon: <Youtube size={18} />,
  },
  {
    href: "https://www.pinterest.com/GPSCop/",
    label: "Pinterest",
    icon: <Pin size={18} />,
  },
];

const CompanyInfo: React.FC = () => {
  return (
    <div className="text-left">
      <h3 className="text-xl font-bold mb-4">
        <span className="text-gpscop-accent">GPSCop</span> Tracking
      </h3>

      <p className="mb-6 text-muted-foreground leading-relaxed">
        Empowering Businesses Through Intelligent GPS and IoT Innovation.
      </p>

      {/* Social Icons */}
      <div className="mt-6">
        <div className="flex flex-wrap gap-3">
          {socialLinks.map(({ href, label, icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="bg-gpscop-secondary hover:bg-gpscop-accent text-white p-2.5 rounded-full transition-transform duration-300 hover:scale-110 shadow-md"
            >
              {icon}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompanyInfo;
