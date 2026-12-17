import React from "react";
import { ArrowUpRight, Mail, ExternalLink, ShieldCheck, Sparkles } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { facultyAdvisors, executiveTeam, coreTeam } from "../data/team";

export default function Team() {
  return (
    <div className="bg-wb-canvas text-wb-ink min-h-screen">
      <PageHeader
        code="// 06-TEAM"
        tagline="GOVERNANCE &amp; CORE COMMITTEE"
        title="Faculty Mentors &amp; Student Committee."
        description="The leadership collective driving laboratory operations, hardware workshops, technical standards, and institutional outreach at RVSCET Jamshedpur."
        breadcrumbs={[{ name: "Team" }]}
      />

      {/* Tier 1: Faculty Advisory */}
      <section className="py-16 sm:py-24 border-b border-wb-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="border-b border-wb-line pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="font-key text-xs text-wb-orange uppercase tracking-wider block font-semibold">
                TIER 01 // ACADEMIC GOVERNANCE
              </span>
              <h2 className="text-2xl sm:text-3xl font-brand font-extrabold text-[#1048AA]">
                Faculty Principal Investigators &amp; Coordinators
              </h2>
            </div>
            <span className="text-xs font-key text-wb-ink-2">
              R.V.S. COLLEGE OF ENGINEERING &amp; TECHNOLOGY
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {facultyAdvisors.map((fac) => (
              <div
                key={fac.id}
                className="p-6 sm:p-8 rounded-2xl wb-panel flex flex-col sm:flex-row gap-6 items-center sm:items-start shadow-xl"
              >
                <div className="w-32 h-32 sm:w-36 sm:h-36 shrink-0 rounded-2xl overflow-hidden bg-wb-canvas border border-wb-line shadow-lg">
                  <img
                    src={fac.image}
                    alt={fac.name}
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="space-y-2 text-center sm:text-left flex-1">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <span className="px-3 py-1 rounded-full text-[11px] font-key bg-[#E8EFFA] border border-wb-orange/40 text-wb-orange font-semibold">
                      {fac.tier}
                    </span>
                    <span className="px-3 py-1 rounded-full text-[11px] font-key bg-wb-bench border border-wb-line text-wb-ink-2 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-wb-orange" />
                      VERIFIED
                    </span>
                  </div>

                  <h3 className="font-brand font-extrabold text-xl sm:text-2xl text-[#1048AA]">
                    {fac.name}
                  </h3>

                  <p className="font-key text-xs text-wb-orange font-medium">
                    {fac.role}
                  </p>

                  <p className="font-key text-[11px] text-wb-ink-2">
                    {fac.department}
                  </p>

                  <p className="text-xs sm:text-sm text-wb-ink-2 leading-relaxed pt-2 font-light">
                    {fac.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Tier 2: Executive Leadership */}
      <section className="py-16 sm:py-24 border-b border-wb-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="border-b border-wb-line pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="font-key text-xs text-wb-orange uppercase tracking-wider block font-semibold">
                TIER 02 // STUDENT LEADERSHIP
              </span>
              <h2 className="text-2xl sm:text-3xl font-brand font-extrabold text-[#1048AA]">
                Executive Leadership Team
              </h2>
            </div>
            <span className="text-xs font-key text-wb-ink-2">
              OPERATIONAL COMMITTEE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {executiveTeam.map((member) => (
              <div
                key={member.id}
                className="group rounded-2xl wb-panel p-5 sm:p-6 flex flex-col justify-between shadow-xl"
              >
                <div className="space-y-4">
                  <div className="aspect-square rounded-xl bg-wb-canvas overflow-hidden border border-wb-line relative">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/70 via-transparent to-transparent pointer-events-none" />
                  </div>

                  <div>
                    <span className="font-key text-[11px] text-wb-orange uppercase tracking-wider block font-semibold">
                      {member.role}
                    </span>
                    <h3 className="font-brand font-bold text-lg text-[#1048AA] group-hover:text-wb-orange transition-colors">
                      {member.name}
                    </h3>
                    <p className="font-key text-xs text-wb-ink-2">
                      {member.department}
                    </p>
                  </div>

                  <p className="text-xs text-wb-ink-2 leading-relaxed font-light">
                    {member.bio}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-wb-line flex items-center justify-between text-xs font-key">
                  <span className="text-wb-ink-3">EXECUTIVE</span>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-wb-ink-2 hover:text-wb-orange flex items-center gap-1 transition-colors font-medium"
                    aria-label={`${member.name} LinkedIn Profile`}
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Tier 3: Core Operations */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="border-b border-wb-line pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="font-key text-xs text-wb-orange uppercase tracking-wider block font-semibold">
                TIER 03 // LAB OPERATIONS &amp; DIVISIONS
              </span>
              <h2 className="text-2xl sm:text-3xl font-brand font-extrabold text-[#1048AA]">
                Core Operations &amp; Technical Leads
              </h2>
            </div>
            <span className="text-xs font-key text-wb-ink-2">
              HARDWARE • MEDIA • INVENTORY
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {coreTeam.map((member) => (
              <div
                key={member.id}
                className="group rounded-2xl wb-panel p-5 sm:p-6 flex flex-col justify-between shadow-xl"
              >
                <div className="space-y-4">
                  <div className="aspect-square rounded-xl bg-wb-canvas overflow-hidden border border-wb-line relative">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/70 via-transparent to-transparent pointer-events-none" />
                  </div>

                  <div>
                    <span className="font-key text-[11px] text-wb-orange uppercase tracking-wider block font-semibold">
                      {member.role}
                    </span>
                    <h3 className="font-brand font-bold text-base text-[#1048AA] group-hover:text-wb-orange transition-colors">
                      {member.name}
                    </h3>
                    <p className="font-key text-xs text-wb-ink-2">
                      {member.department}
                    </p>
                  </div>

                  <p className="text-xs text-wb-ink-2 leading-relaxed font-light">
                    {member.bio}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-wb-line flex items-center justify-between text-xs font-key">
                  <span className="text-wb-ink-3">CORE LEAD</span>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-wb-ink-2 hover:text-wb-orange flex items-center gap-1 transition-colors font-medium"
                    aria-label={`${member.name} LinkedIn Profile`}
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
