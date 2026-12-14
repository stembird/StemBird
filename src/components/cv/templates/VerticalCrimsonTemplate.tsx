import React from "react";
import {
  Bullets,
  CvIcon,
  CvTemplateData,
  Dots,
  companyLine,
  experienceDetails,
  experienceRole,
  languageItems,
  parseEntry,
} from "./cvTemplateKit";

const RED = "var(--cv-primary, #990b06)";
const SIDEBAR_HEADING = "mb-[10px] border-b border-[#e2e2e2] pb-[8px] text-[length:calc(23px*var(--cv-size-scale,1))] font-normal leading-none text-[color:var(--cv-primary,#990b06)]";
const MAIN_HEADING = "mb-[14px] border-b border-[#e2e2e2] pb-[9px] text-[length:calc(23px*var(--cv-size-scale,1))] font-normal leading-none text-[color:var(--cv-primary,#990b06)]";

export default function VerticalCrimsonTemplate({ data }: { data: CvTemplateData }) {
  const c = data.contact || {};
  const profile = data.profile || data.summary || "";
  const languages = languageItems(data, 5);
  const details = [
    { icon: "user" as const, text: data.name },
    { icon: "email" as const, text: c.email },
    { icon: "phone" as const, text: c.phone },
    { icon: "home" as const, text: c.location },
  ].filter((item) => item.text);
  const headline = (data.title || "").split(/\s+with\s+/i)[0];

  return (
    <div className="flex min-h-[1122px] w-[794px] overflow-visible bg-white text-black">
      <aside className="flex min-h-[1122px] w-[278px] shrink-0">
        <div className="w-[40px] shrink-0 bg-[color:var(--cv-primary,#990b06)]" />
        <div className="min-w-0 flex-1 bg-[#faf3f3] px-[13px] pb-[40px] pt-[43px]">
          <h2 className={SIDEBAR_HEADING}>Personal details</h2>
          <div className="mb-[22px] space-y-[12px]">
            {details.map((item, index) => (
              <div key={index} className="flex items-start gap-[9px]">
                <CvIcon name={item.icon} color={RED} className="mt-[2px] h-[20px] w-[20px] shrink-0" />
                <span className="min-w-0 flex-1 break-words text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-black">{item.text}</span>
              </div>
            ))}
          </div>

          {languages.length > 0 && (
            <section className="mb-[22px]">
              <h2 className={SIDEBAR_HEADING}>Languages</h2>
              <div className="space-y-[13px]">
                {languages.map((language, index) => (
                  <div key={index} className="flex items-center justify-between gap-2">
                    <span className="text-[length:calc(13.5px*var(--cv-size-scale,1))] text-black">{language.name}</span>
                    <Dots level={language.level} max={language.max} color={RED} emptyColor="#cc8582" size={10} gap={3.4} />
                  </div>
                ))}
              </div>
            </section>
          )}

          {(data.skills || []).length > 0 && (
            <section className="mb-[22px]">
              <h2 className={SIDEBAR_HEADING}>Skills</h2>
              <Bullets
                items={data.skills}
                dotColor={RED}
                dotShape="square"
                dotSize={10}
                dotTop={4}
                indent={0}
                gap={7}
                listClassName="space-y-[9px]"
                textClassName="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-black"
              />
            </section>
          )}

          {(data.affiliations || []).length > 0 && (
            <section className="mb-[22px]">
              <h2 className={SIDEBAR_HEADING}>Professional Affiliations</h2>
              <div className="space-y-[10px]">
                {(data.affiliations || []).map((item, index) => {
                  const parsed = parseEntry(item);
                  return (
                    <div key={index}>
                      <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-[1.4] text-black">{parsed.title}</p>
                      {parsed.date && <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-[1.4] text-[color:var(--cv-primary,#990b06)]">{parsed.date}</p>}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {(data.hobbies || []).length > 0 && (
            <section>
              <h2 className={SIDEBAR_HEADING}>Hobbies</h2>
              <Bullets
                items={data.hobbies}
                dotColor={RED}
                dotShape="square"
                dotSize={10}
                dotTop={4}
                indent={0}
                gap={7}
                listClassName="space-y-[9px]"
                textClassName="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-black"
              />
            </section>
          )}
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-[16px] pb-[16px] pt-[47px]">
        <h1 className="text-[length:calc(33px*var(--cv-size-scale,1))] font-bold leading-none text-[color:var(--cv-primary,#990b06)]">{data.name}</h1>
        {data.title && <p className="mt-[15px] text-[length:calc(14.5px*var(--cv-size-scale,1))] leading-[1.35] text-black">{data.title}</p>}
        {headline && <p className="mt-[32px] text-[length:calc(23px*var(--cv-size-scale,1))] leading-none text-[color:var(--cv-primary,#990b06)]">{headline}</p>}
        {profile && <p className="mt-[22px] text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.42] text-black">{profile}</p>}

        {(data.experience || []).length > 0 && (
          <section className="mt-[24px]">
            <h2 className={MAIN_HEADING}>Employment</h2>
            <div className="space-y-[18px]">
              {(data.experience || []).map((job, index) => (
                <div key={index}>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-[#333333]">{experienceRole(job)}</h3>
                    <span className="shrink-0 text-right text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-[color:var(--cv-primary,#990b06)]">{job.dates}</span>
                  </div>
                  <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-[color:var(--cv-primary,#990b06)]">{companyLine(job)}</p>
                  <Bullets items={experienceDetails(job)} dotColor="#000000" dotSize={5.5} dotTop={7} />
                </div>
              ))}
            </div>
          </section>
        )}

        {(data.education || []).length > 0 && (
          <section className="mt-[24px]">
            <h2 className={MAIN_HEADING}>Education</h2>
            <div className="space-y-[16px]">
              {(data.education || []).map((edu, index) => (
                <div key={index}>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-[#333333]">{edu.degree || edu.program}</h3>
                    <span className="shrink-0 text-right text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-[color:var(--cv-primary,#990b06)]">{edu.dates}</span>
                  </div>
                  <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-[color:var(--cv-primary,#990b06)]">{edu.institution}</p>
                  {(edu.details || []).map((line, i) => (
                    <p key={i} className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.42] text-black">{line}</p>
                  ))}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
