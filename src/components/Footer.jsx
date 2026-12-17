import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Mail, Phone, ArrowUpRight, MessageSquare } from "lucide-react";
import { clubInfo } from "../data/clubInfo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", to: "/#home" },
    { name: "About Circuitron", to: "/#about" },
    { name: "The Circuitron Lab", to: "/#lab-workspace" },
    { name: "Robots & Parts", to: "/#robots-showcase" },
    { name: "Projects & Activities", to: "/#projects" },
    { name: "Photographic Archive", to: "/#gallery" },
    { name: "Team", to: "/#team" },
    { name: "Join Circuitron", to: "/#contact" },
  ];

  const domainLinks = [
    { name: "Embedded Systems", to: "/domains#embedded-systems" },
    { name: "Internet of Things", to: "/domains#iot" },
    { name: "Electronics & Circuit Design", to: "/domains#electronics-design" },
    { name: "Robotics & Automation", to: "/domains#robotics-automation" },
    { name: "Research & Innovation", to: "/domains#research-innovation" },
  ];

  return (
    <footer className="bg-transparent border-t border-wb-line text-[#12161C] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-wb-line">
          {/* Brand & Mission (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-3.5">
              <img
                src="/circuitron-logo.svg"
                alt="Circuitron — IoT and Embedded System Club"
                className="h-11 sm:h-12 w-auto object-contain shrink-0"
              />
              <div className="w-11 h-11 rounded-xl bg-white border border-wb-line p-1.5 flex items-center justify-center shrink-0">
                <img
                  src="/assets/rvscet-logo.webp"
                  alt="RVS College of Engineering and Technology Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="sm:pl-2 sm:border-l sm:border-wb-line">
                <p className="font-key text-[11px] text-wb-orange font-semibold uppercase tracking-wider">
                  Explore. Experiment. Engineer.
                </p>
                <p className="font-ui text-xs text-wb-ink-3 font-medium">
                  RVSCET Jamshedpur
                </p>
              </div>
            </div>

            <p className="text-sm text-wb-ink-2 leading-relaxed max-w-md">
              {clubInfo.description}
            </p>

            <div className="space-y-2">
              <span className="font-ui text-[13px] font-bold text-wb-ink block">
                Follow us
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {clubInfo.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-wb-line hover:border-wb-orange text-xs font-ui font-semibold text-wb-ink hover:text-wb-orange transition-colors"
                    aria-label={`Circuitron on ${social.name}`}
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-ui font-bold text-sm text-[#1048AA]">
              Circuitron
            </h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="text-wb-ink-2 hover:text-wb-ink transition-colors block py-0.5"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Domains (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-ui font-bold text-sm text-[#1048AA]">
              Domains
            </h4>
            <ul className="space-y-2 text-sm">
              {domainLinks.map((dom) => (
                <li key={dom.name}>
                  <Link
                    to={dom.to}
                    className="text-wb-ink-2 hover:text-wb-ink transition-colors block py-0.5"
                  >
                    {dom.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Campus & Contact (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-ui font-bold text-sm text-[#1048AA]">
              Campus &amp; Contact
            </h4>

            <div className="p-4 rounded-2xl bg-white border border-wb-line space-y-3 text-xs">
              <a
                href={clubInfo.address.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-wb-ink-2 hover:text-wb-ink transition-colors group"
              >
                <MapPin className="w-4 h-4 text-wb-orange shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  <strong className="text-wb-ink block group-hover:text-wb-orange transition-colors">
                    {clubInfo.address.campus}
                  </strong>
                  {clubInfo.address.street}, {clubInfo.address.city},{" "}
                  {clubInfo.address.state} — {clubInfo.address.pincode}
                </span>
              </a>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-wb-orange shrink-0" />
                <a
                  href={`mailto:${clubInfo.contact.email}`}
                  className="font-key text-xs text-wb-ink hover:text-wb-orange transition-colors truncate"
                >
                  {clubInfo.contact.email}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-wb-orange shrink-0" />
                <div className="font-key text-xs flex flex-wrap items-center gap-1.5 text-wb-ink">
                  <a
                    href={`tel:${clubInfo.contact.phones[0].raw}`}
                    className="hover:text-wb-orange transition-colors"
                  >
                    {clubInfo.contact.phones[0].display}
                  </a>
                  <span className="text-wb-ink-3">/</span>
                  <a
                    href={`tel:${clubInfo.contact.phones[1].raw}`}
                    className="hover:text-wb-orange transition-colors"
                  >
                    {clubInfo.contact.phones[1].display}
                  </a>
                </div>
              </div>

              <div className="pt-2 border-t border-wb-line flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-wb-orange shrink-0" />
                <a
                  href={clubInfo.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-key text-xs text-wb-orange font-semibold hover:underline"
                >
                  WhatsApp Community Desk
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Meta Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-wb-ink-3">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2">
            <span>
              &copy; {currentYear} CIRCUITRON — Electronics &amp; IoT Club, RVSCET Jamshedpur.
            </span>
            <div className="flex items-center gap-3 font-ui font-medium">
              <Link
                to="/privacy-policy"
                className="text-wb-ink-2 hover:text-wb-ink transition-colors"
              >
                Privacy Policy
              </Link>
              <span>·</span>
              <Link
                to="/terms"
                className="text-wb-ink-2 hover:text-wb-ink transition-colors"
              >
                Terms &amp; Conditions
              </Link>
            </div>
          </div>

          <div className="font-key text-[11px] flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-wb-line text-wb-ink-2">
            <span className="w-1.5 h-1.5 rounded-full bg-wb-axis" />
            <span>RVS College of Engineering &amp; Technology · Est. {clubInfo.foundedYear}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
