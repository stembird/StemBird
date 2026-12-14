import React from "react";
import {
  Bullets,
  CvTemplateData,
  companyLine,
  experienceDetails,
  experienceRole,
  proficiencyLabel,
} from "./cvTemplateKit";

const ROSE_ACCENT = "var(--cv-primary, #aa6f7c)"; void ROSE_ACCENT;

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-[12px]">
      <h2 className="text-[length:calc(20px*var(--cv-size-scale,1))] font-normal leading-none text-black">{children}</h2>
      <div className="mt-[9px] h-[1px] w-full bg-[#d8d8d8]" />
    </div>
  );
}

export default function LuxeRoseTemplate({ data }: { data: CvTemplateData }) {
  const c = data.contact || {};
  const profile = data.profile || data.summary || "";
  const details = [
    { label: "Name", value: data.name },
    { label: "Email address", value: c.email },
    { label: "Phone number", value: c.phone },
    { label: "Address", value: c.location },
    { label: "Driver's license", value: data.license },
  ].filter((row) => row.value);
  const skills = data.skillRatings || [];

  return (
    <div className="relative min-h-[1122px] w-[794px] overflow-visible bg-white text-black">
      <header className="relative h-[118px]">
        <div className="absolute left-[53px] top-0 flex h-[100px] w-[100px] items-end justify-center bg-[color:var(--cv-primary,#aa6f7c)] pb-[8px] text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-none text-white">
          Resume
        </div>
        <h1 className="absolute left-[253px] top-[74px] text-[length:calc(33px*var(--cv-size-scale,1))] font-normal leading-none text-[color:var(--cv-primary,#aa6f7c)]">
          {data.name}
        </h1>
      </header>

      <div className="px-[53px] pb-[24px] pt-[52px]">
        <section className="mb-[18px] relative">
          <SectionTitle>Personal details</SectionTitle>
          {data.photoUrl && (
            <img src={data.photoUrl} alt="" className="absolute right-0 top-[29px] h-[133px] w-[133px] object-cover" />
          )}
          <div className={data.photoUrl ? "max-w-[540px] space-y-[12px]" : "space-y-[12px]"}>
            {details.map((row, index) => (
              <div key={index} className="grid grid-cols-[200px_1fr] gap-x-[10px]">
                <span className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-[1.35] text-[color:var(--cv-primary,#aa6f7c)]">{row.label}</span>
                <span className="break-words text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.35] text-black">{row.value}</span>
              </div>
            ))}
          </div>
        </section>

        {profile && (
          <section className="mb-[18px]">
            <SectionTitle>Profile</SectionTitle>
            <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.5] text-black">{profile}</p>
          </section>
        )}

        {skills.length > 0 && (
          <section className="mb-[18px]">
            <SectionTitle>Skills</SectionTitle>
            <div className="grid grid-cols-2 gap-x-[24px] gap-y-[13px]">
              {skills.map((skill, index) => (
                <div key={index} className="flex items-baseline">
                  <span className="w-[170px] shrink-0 text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-[1.35] text-[color:var(--cv-primary,#aa6f7c)]">{skill.name}</span>
                  <span className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.35] text-black">{proficiencyLabel(skill)}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {(data.education || []).length > 0 && (
          <section className="mb-[18px]">
            <SectionTitle>Education</SectionTitle>
            <div className="space-y-[18px]">
              {(data.education || []).map((edu, index) => (
                <div key={index} className="grid grid-cols-[200px_1fr] gap-x-[10px]">
                  <span className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-[1.35] text-[color:var(--cv-primary,#aa6f7c)]">{edu.dates}</span>
                  <div className="min-w-0">
                    <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-[1.35] text-black">{edu.degree || edu.program}</p>
                    {edu.institution && <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-[1.4] text-black">{edu.institution}</p>}
                    <Bullets items={edu.details || []} dotColor="#000000" dotSize={5.5} dotTop={7} indent={10.5} gap={10.7} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {(data.experience || []).length > 0 && (
          <section>
            <SectionTitle>Employment</SectionTitle>
            <div className="space-y-[18px]">
              {(data.experience || []).map((job, index) => (
                <div key={index} className="grid grid-cols-[200px_1fr] gap-x-[10px]">
                  <span className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-[1.35] text-[color:var(--cv-primary,#aa6f7c)]">{job.dates}</span>
                  <div className="min-w-0">
                    <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-[1.35] text-black">{experienceRole(job)}</p>
                    <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-[1.4] text-black">{companyLine(job)}</p>
                    <Bullets items={experienceDetails(job)} dotColor="#000000" dotSize={5.5} dotTop={7} indent={10.5} gap={10.7} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
