import React, { Suspense, lazy } from "react";
import HeroSection from "../components/sections/HeroSection";
import WorkshopNoticeBanner from "../components/WorkshopNoticeBanner";
import AboutSection from "../components/sections/AboutSection";
import WhyCircuitronSection from "../components/sections/WhyCircuitronSection";
import ShowcaseCatalogSection from "../components/sections/ShowcaseCatalogSection";
import ProjectsActivitiesGlimpseSection from "../components/sections/ProjectsActivitiesGlimpseSection";
import GalleryGlimpseSection from "../components/sections/GalleryGlimpseSection";
import TeamSection from "../components/sections/TeamSection";
import JoinSection from "../components/sections/JoinSection";

const CircuitronLabSection = lazy(() =>
  import("../components/sections/CircuitronLabSection")
);
const SimulateItSection = lazy(() =>
  import("../components/sections/SimulateItSection")
);

function LabSectionFallback({ id, label }) {
  return (
    <section
      id={id}
      className="py-24 border-b border-wb-line bg-wb-canvas scroll-mt-[76px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[420px] wb-panel flex items-center justify-center font-key text-xs text-wb-ink-3">
          Initializing {label}...
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="bg-transparent text-wb-ink min-h-screen">
      {/* HERO — FULL-BLEED 3D WORKBENCH */}
      <HeroSection />

      {/* COMPLETED 5-DAY WORKSHOP RECAP */}
      <WorkshopNoticeBanner />

      {/* 01. ABOUT CIRCUITRON */}
      <AboutSection />

      {/* 02. THE CIRCUITRON LAB — INTERACTIVE 3D WORKSPACE */}
      <Suspense fallback={<LabSectionFallback id="lab-workspace" label="3D Circuitron Lab Workspace" />}>
        <CircuitronLabSection />
      </Suspense>

      {/* 03. FEATURES · WHY CIRCUITRON */}
      <WhyCircuitronSection />

      {/* 04. ROBOTS MADE IN CIRCUITRON & 05. REAL PARTS, READY TO USE */}
      <ShowcaseCatalogSection />

      {/* 06. SIMULATE · PHYSICS THAT TELLS THE TRUTH */}
      <Suspense fallback={<LabSectionFallback id="simulate-it" label="3D Physics Simulator" />}>
        <SimulateItSection />
      </Suspense>

      {/* 06B. GLIMPSES OF PROJECTS & ACTIVITIES */}
      <ProjectsActivitiesGlimpseSection />

      {/* 07. PHOTOGRAPHIC ARCHIVE (GLIMPSES) */}
      <GalleryGlimpseSection />

      {/* 08. TEAM SECTION */}
      <TeamSection />

      {/* 09. JOIN CIRCUITRON */}
      <JoinSection />
    </div>
  );
}
