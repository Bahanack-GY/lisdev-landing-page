import { Github, Linkedin, Twitter } from "lucide-react";
import { useTranslation } from "react-i18next";
import Logo from "../assets/Logo.png";

const socials = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
];

export default function Footer() {
  const { t } = useTranslation();

  const footerLinks = [
    {
      title: t("footer.navigation"),
      links: [
        { label: t("nav.services"), href: "#services" },
        { label: t("nav.projects"), href: "#projects" },
        { label: t("nav.contact"), href: "#contact" },
      ],
    },
    {
      title: t("footer.servicesTitle"),
      links: [
        { label: t("footer.webDev"), href: "#services" },
        { label: t("footer.mobileApps"), href: "#services" },
        { label: t("footer.webApps"), href: "#services" },
        { label: t("footer.aiSolutions"), href: "#services" },
      ],
    },
  ];

  return (
    <footer className="relative border-t border-white/5">
      <div className="mx-auto max-w-7xl px-3 xs:px-4 sm:px-6 lg:px-8 py-10 xs:py-12 sm:py-16 lg:py-20">
        <div className="grid xs:grid-cols-2 md:grid-cols-3 gap-8 xs:gap-10 sm:gap-12 lg:gap-20">
          {/* Brand column */}
          <div className="xs:col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2 xs:gap-2.5">
              <img
                src={Logo}
                alt="LIS DEV"
                className="h-7 w-7 xs:h-8 xs:w-8 sm:h-9 sm:w-9 rounded-md sm:rounded-lg object-contain"
              />
              <span className="font-display text-sm xs:text-base sm:text-lg font-bold text-text-primary">
                LIS <span className="text-cyan">DEV</span>
              </span>
            </a>
            <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-text-muted leading-relaxed max-w-xs">
              {t("footer.description")}
            </p>
            <div className="mt-4 sm:mt-6 flex gap-2 sm:gap-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-md sm:rounded-lg border border-white/10 bg-white/5 text-text-dim hover:text-cyan hover:border-cyan/30 hover:bg-cyan/5 transition-all duration-300"
                  >
                    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="font-display text-xs sm:text-sm font-bold text-text-primary mb-3 sm:mb-4">
                {group.title}
              </h4>
              <ul className="space-y-2 sm:space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-body text-xs sm:text-sm text-text-muted hover:text-text-primary transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-10 sm:mt-16 pt-6 sm:pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="font-body text-[10px] xs:text-xs text-text-dim text-center sm:text-left">
            &copy; {new Date().getFullYear()} LIS DEV. {t("footer.rights")}
          </p>
          <p className="font-mono text-[8px] xs:text-[10px] text-text-dim/50 tracking-wider">
            {t("footer.tagline")}
          </p>
        </div>
      </div>
    </footer>
  );
}
