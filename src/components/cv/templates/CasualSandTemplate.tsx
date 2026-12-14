import React from "react";
import {
  Bullets,
  CvTemplateData,
  Dots,
  companyLine,
  experienceDetails,
  experienceRole,
  parseEntry,
  skillItems,
  languageItems,
} from "./cvTemplateKit";

const SAND = "var(--cv-primary, #aa956f)";
const SIDE_HEADING = "mb-[12px] border-b border-[#e5dfd3] pb-[8px] text-[length:calc(20px*var(--cv-size-scale,1))] font-normal leading-none text-[#e5dfd3]";
const MAIN_HEADING = "mb-[10px] border-b border-[#d4cab7] pb-[8px] text-[length:calc(20px*var(--cv-size-scale,1))] font-bold leading-none text-black";

export default function CasualSandTemplate({ data }: { data: CvTemplateData }) {
  const c = data.contact || {};
  const skills = skillItems(data, 5);
  const languages = languageItems(data, 5);
  const details = [
    { label: "Name", value: data.name },
    { label: "Email address", value: c.email },
    { label: "Phone number", value: c.phone },
    { label: "Address", value: c.location },
    { label: "Driver's license", value: data.license },
  ].filter((row) => row.value);

  return (
    <div className="flex min-h-[1122px] w-[794px] flex-col overflow-visible bg-white text-black">
      <div className="ml-[33px] mt-[53px] h-[7px] w-[228px] bg-[#d4cab7]" />
      <h1 className="ml-[33px] mt-[14px] text-[length:calc(33px*var(--cv-size-scale,1))] font-bold leading-none text-black">{data.name}</h1>

      <div className="mt-[10px] flex flex-1 items-stretch pb-[24px]">
        <aside className="ml-[33px] w-[228px] shrink-0 bg-[color:var(--cv-primary,#aa956f)] px-[13px] pb-[30px] pt-[25px] text-white">
          <h2 className={SIDE_HEADING}>Personal details</h2>
          <div className="mb-[22px] space-y-[11px]">
            {details.map((row, index) => (
              <div key={index}>
                <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-[1.35] text-white">{row.label}</p>
                <p className="break-words text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.35] text-white">{row.value}</p>
              </div>
            ))}
          </div>

          {skills.length > 0 && (
            <>
              <h2 className={SIDE_HEADING}>Skills</h2>
              <div className="mb-[22px] space-y-[13px]">
                {skills.map((skill, index) => (
                  <div key={index} className="flex items-center justify-between gap-2">
                    <span className="min-w-0 break-words text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.3] text-white">{skill.name}</span>
                    <Dots level={skill.level} max={skill.max} color="#d4cab7" emptyColor="#7f6f53" size={10} gap={3.4} />
                  </div>
                ))}
              </div>
            </>
          )}

          {languages.length > 0 && (
            <>
              <h2 className={SIDE_HEADING}>Languages</h2>
              <div className="space-y-[13px]">
                {languages.map((language, index) => (
                  <div key={index} className="flex items-center justify-between gap-2">
                    <span className="text-[length:calc(13.5px*var(--cv-size-scale,1))] text-white">{language.name}</span>
                    <Dots level={language.level} max={language.max} color="#d4cab7" emptyColor="#7f6f53" size={10} gap={3.4} />
                  </div>
                ))}
              </div>
            </>
          )}
        </aside>

        <main className="min-w-0 flex-1 pl-[34px] pr-[33px] pt-[22px]">
          {(data.experience || []).length > 0 && (
            <section className="mb-[16px]">
              <h2 className={MAIN_HEADING}>Employment</h2>
              <div className="space-y-[14px]">
                {(data.experience || []).map((job, index) => (
                  <div key={index} className="grid grid-cols-[163px_1fr] gap-x-[10px]">
                    <span className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-black">{job.dates}</span>
                    <div className="min-w-0">
                      <h3 className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-black">{experienceRole(job)}</h3>
                      <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-[color:var(--cv-primary,#aa956f)]">{companyLine(job)}</p>
                      <Bullets items={experienceDetails(job)} dotColor="#000000" dotSize={5.5} dotTop={7} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {(data.education || []).length > 0 && (
            <section className="mb-[16px]">
              <h2 className={MAIN_HEADING}>Education</h2>
              <div className="space-y-[14px]">
                {(data.education || []).map((edu, index) => (
                  <div key={index} className="grid grid-cols-[163px_1fr] gap-x-[10px]">
                    <span className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-black">{edu.dates}</span>
                    <div className="min-w-0">
                      <h3 className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-black">{edu.degree || edu.program}</h3>
                      <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-[color:var(--cv-primary,#aa956f)]">{edu.institution}</p>
                      <Bullets items={edu.details || []} dotColor="#000000" dotSize={5.5} dotTop={7} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {(data.certifications || []).length > 0 && (
            <section className="mb-[16px]">
              <h2 className={MAIN_HEADING}>Certificates</h2>
              <div className="space-y-[12px]">
                {(data.certifications || []).map((cert, index) => {
                  const parsed = parseEntry(cert);
                  return (
                    <div key={index} className="grid grid-cols-[163px_1fr] gap-x-[10px]">
                      <span className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-black">{parsed.date}</span>
                      <span className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-black">{parsed.title}</span>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {(data.courses || []).length > 0 && (
            <section>
              <h2 className={MAIN_HEADING}>Courses</h2>
              <div className="space-y-[12px]">
                {(data.courses || []).map((course, index) => {
                  const parsed = parseEntry(course);
                  return (
                    <div key={index} className="grid grid-cols-[163px_1fr] gap-x-[10px]">
                      <span className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-black">{parsed.date}</span>
                      <span className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-black">{parsed.title}</span>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
