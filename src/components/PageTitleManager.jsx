import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ROUTE_TITLES = {
  "/": "CIRCUITRON — Explore. Experiment. Engineer. | RVSCET Jamshedpur",
  "/about": "About Circuitron — Electronics & IoT Club | RVSCET Jamshedpur",
  "/domains": "Explore Domains — Electronics, IoT & Robotics | Circuitron RVSCET",
  "/projects": "Projects Showcase — Hardware & IoT Builds | Circuitron RVSCET",
  "/activities": "Activities & Workshops | Circuitron RVSCET",
  "/events": "Activities & Workshops | Circuitron RVSCET",
  "/gallery": "Photographic Archive | Circuitron RVSCET",
  "/team": "Team — Faculty Mentors & Student Leads | Circuitron RVSCET",
  "/contact": "Contact & Connect | Circuitron RVSCET",
  "/join": "Join Circuitron — Electronics & IoT Club | RVSCET Jamshedpur",
  "/privacy-policy": "Privacy Policy | Circuitron RVSCET",
  "/terms": "Terms and Conditions | Circuitron RVSCET",
};

export default function PageTitleManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const title =
      ROUTE_TITLES[pathname] ||
      (pathname.startsWith("/projects/")
        ? "Project Specifications | Circuitron RVSCET"
        : "CIRCUITRON — Electronics & IoT Club | RVSCET Jamshedpur");
    document.title = title;

    let canonical = document.querySelector("link[rel='canonical']");
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    const cleanPath = pathname === "/" ? "" : pathname;
    canonical.setAttribute("href", `https://www.circuitron.in${cleanPath}`);
  }, [pathname]);

  return null;
}
