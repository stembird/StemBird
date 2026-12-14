import React from "react";
import {
  Bullets,
  CvIcon,
  CvTemplateData,
  Dots,
  companyLine,
  experienceDetails,
  experienceRole,
  skillItems,
} from "./cvTemplateKit";

const TERRA_ACCENT = "var(--cv-primary, #953b2c)"; void TERRA_ACCENT;
function SideTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-[14px] flex items-center gap-[10px]">
      <h2 className="shrink-0 text-[length:calc(20px*var(--cv-size-scale,1))] font-normal leading-none text-white">{children}</h2>
      <span className="h-[1px] flex-1 bg-white/80" />
    </div>
  );
}

function MainTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-[10px] flex items-center gap-[12px]">
      <h2 className="shrink-0 text-[length:calc(20px*var(--cv-size-scale,1))] font-bold leading-none text-black">{children}</h2>
      <span className="h-[1px] flex-1 bg-[#d8d8d8]" />
    </div>
  );
}

export default function ModernTerracottaTemplate({ data }: { data: CvTemplateData }) {
  const c = data.contact || {};
  const profile = data.profile || data.summary || "";
  const skills = skillItems(data, 5);
  const hardSkills = skills.filter((s) => (s.group || "Hard skills") === "Hard skills");
  const softSkills = skills.filter((s) => s.group === "Soft skills");
  const details = [
    { icon: "user" as const, text: data.name },
    { icon: "email" as const, text: c.email },
    { icon: "phone" as const, text: c.phone },
    { icon: "home" as const, text: c.location },
  ].filter((row) => row.text);

  return (
    <div className="flex min-h-[1122px] w-[794px] overflow-visible bg-white text-black">
      <aside className="w-[267px] shrink-0 bg-[color:var(--cv-primary,#953b2c)] px-[20px] pb-[40px] pt-[36px] text-white">
        <p className="mb-[28px] text-center text-[length:calc(20px*var(--cv-size-scale,1))] leading-none text-white">Resume</p>
        <SideTitle>Personal details</SideTitle>
        <div className="mb-[24px] space-y-[12px]">
          {details.map((row, index) => (
            <div key={index} className="flex items-start gap-[10px]">
              <CvIcon name={row.icon} color="#ffffff" className="mt-[2px] h-[20px] w-[20px] shrink-0" />
              <span className="min-w-0 flex-1 break-words text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-white">{row.text}</span>
            </div>
          ))}
        </div>

        {hardSkills.length > 0 && (
          <>
            <SideTitle>Hard skills</SideTitle>
            <div className="mb-[24px] space-y-[13px]">
              {hardSkills.map((skill, index) => (
                <div key={index} className="flex items-center justify-between gap-2">
                  <span className="min-w-0 break-words text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.3] text-white">{skill.name}</span>
                  <Dots level={skill.level} max={skill.max} color="#ffffff" emptyColor="#c8c8c8" size={10} gap={3.4} />
                </div>
              ))}
            </div>
          </>
        )}

        {softSkills.length > 0 && (
          <>
            <SideTitle>Soft skills</SideTitle>
            <div className="space-y-[13px]">
              {softSkills.map((skill, index) => (
                <div key={index} className="flex items-center justify-between gap-2">
                  <span className="min-w-0 break-words text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.3] text-white">{skill.name}</span>
                  <Dots level={skill.level} max={skill.max} color="#ffffff" emptyColor="#c8c8c8" size={10} gap={3.4} />
                </div>
              ))}
            </div>
          </>
        )}
      </aside>

      <main className="min-w-0 flex-1 px-[33px] pb-[14px] pt-[32px]">
        {profile && (
          <section className="mb-[12px]">
            <MainTitle>Profile</MainTitle>
            <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.5] text-black">{profile}</p>
          </section>
        )}

        {(data.experience || []).length > 0 && (
          <section className="mb-[12px]">
            <MainTitle>Employment</MainTitle>
            <div className="space-y-[14px]">
              {(data.experience || []).map((job, index) => (
                <div key={index} className="grid grid-cols-[161px_1fr] gap-x-[10px]">
                  <span className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-[#333333]">{job.dates}</span>
                  <div className="min-w-0">
                    <h3 className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-[#333333]">{experienceRole(job)}</h3>
                    <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-[color:var(--cv-primary,#953b2c)]">{companyLine(job)}</p>
                    <Bullets items={experienceDetails(job)} dotColor="#000000" dotSize={5.5} dotTop={7} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {(data.education || []).length > 0 && (
          <section className="mb-[12px]">
            <MainTitle>Education</MainTitle>
            <div className="space-y-[14px]">
              {(data.education || []).map((edu, index) => (
                <div key={index} className="grid grid-cols-[161px_1fr] gap-x-[10px]">
                  <span className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-[#333333]">{edu.dates}</span>
                  <div className="min-w-0">
                    <h3 className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-[#333333]">{edu.degree || edu.program}</h3>
                    <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-[color:var(--cv-primary,#953b2c)]">{edu.institution}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {(data.volunteer || []).length > 0 && (
          <section>
            <MainTitle>Volunteer work</MainTitle>
            <div className="space-y-[14px]">
              {(data.volunteer || []).map((job, index) => (
                <div key={index} className="grid grid-cols-[161px_1fr] gap-x-[10px]">
                  <span className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-[#333333]">{job.dates}</span>
                  <div className="min-w-0">
                    <h3 className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-[#333333]">{experienceRole(job)}</h3>
                    <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-[color:var(--cv-primary,#953b2c)]">{companyLine(job)}</p>
                    <Bullets items={experienceDetails(job)} dotColor="#000000" dotSize={5.5} dotTop={7} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
