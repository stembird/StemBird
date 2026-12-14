import React from "react";
import {
  Bullets,
  CvIcon,
  CvTemplateData,
  companyLine,
  experienceDetails,
  experienceRole,
} from "./cvTemplateKit";

const SAGE_ACCENT = "#a8bfa0"; void SAGE_ACCENT;
const FOREST_ACCENT = "var(--cv-primary, #31473c)"; void FOREST_ACCENT;
const HEADING_BADGE = "mb-[12px] inline-block bg-[#a8bfa0] px-[5px] py-[3px] text-[length:calc(16px*var(--cv-size-scale,1))] font-normal uppercase leading-none tracking-wide text-white";
const SIDE_HEADING = "mb-[10px] text-[length:calc(16px*var(--cv-size-scale,1))] font-normal uppercase leading-none tracking-widest text-[#9aa39e]";

function splitColon(value: string) {
  const index = value.indexOf(":");
  if (index < 0) return { lead: value, rest: "" };
  return { lead: value.slice(0, index).trim(), rest: value.slice(index + 1).trim() };
}

export default function EmeraldElegantTemplate({ data }: { data: CvTemplateData }) {
  const c = data.contact || {};
  const profile = data.profile || data.summary || "";
  const qualities = data.skills || [];
  const contacts = [
    { icon: "email" as const, text: c.email },
    { icon: "phone" as const, text: c.phone },
    { icon: "home" as const, text: c.location },
  ].filter((row) => row.text);

  return (
    <div className="relative flex min-h-[1122px] w-[794px] overflow-visible bg-white text-black">
      <img src="/cv-backgrounds/elegant-dots.png" alt="" className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover" />
      <div className="absolute left-[47px] top-[47px] z-20 h-[223px] w-[700px] bg-[#a8bfa0]">
        <div className="pl-[33px] pt-[45px] text-white">
          <h1 className="text-[length:calc(46px*var(--cv-size-scale,1))] font-bold uppercase leading-[1.05]">{data.name}</h1>
          {data.title && <p className="mt-[8px] text-[length:calc(17px*var(--cv-size-scale,1))] font-bold leading-none">{data.title}</p>}
          <div className="mt-[18px] space-y-[8px] text-[length:calc(12px*var(--cv-size-scale,1))] leading-none text-white">
            {contacts.map((row, index) => (
              <div key={index} className="flex items-center gap-[8px]">
                <CvIcon name={row.icon} color="#ffffff" className="h-[12px] w-[12px] shrink-0" />
                <span>{row.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <aside className="relative z-10 w-[267px] shrink-0 bg-[color:var(--cv-primary,#31473c)] px-[33px] pb-[40px] pt-[318px] text-white">
        {(data.languages || []).length > 0 && (
          <section className="mb-[18px]">
            <h2 className={SIDE_HEADING}>Languages</h2>
            <div className="flex flex-wrap gap-[11px]">
              {(data.languages || []).map((language, index) => (
                <span key={index} className="bg-[#a8bfa0] px-[10px] py-[6px] text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-none text-white">
                  {language}
                </span>
              ))}
            </div>
          </section>
        )}

        {qualities.length > 0 && (
          <section>
            <h2 className={SIDE_HEADING}>Qualities</h2>
            <div className="space-y-[13px]">
              {qualities.map((quality, index) => {
                const { lead, rest } = splitColon(quality);
                return (
                  <div key={index} className="flex items-start gap-[11px]">
                    <span className="mt-[5px] h-[10px] w-[10px] shrink-0 bg-[#a8bfa0]" />
                    <p className="min-w-0 flex-1 text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-white">
                      <span className="font-bold">{lead}</span>
                      {rest ? `: ${rest}` : ""}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </aside>

      <main className="relative z-10 min-w-0 flex-1 px-[33px] pb-[24px] pt-[316px]">
        {profile && (
          <section className="mb-[18px]">
            <h2 className={HEADING_BADGE}>Profile</h2>
            <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.45] text-black">{profile}</p>
          </section>
        )}

        {(data.experience || []).length > 0 && (
          <section className="mb-[18px]">
            <h2 className={HEADING_BADGE}>Employment</h2>
            <div>
              {(data.experience || []).map((job, index) => (
                <div
                  key={index}
                  className={index < (data.experience || []).length - 1 ? "mb-[12px] border-b border-[#a8bfa0] pb-[12px]" : ""}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-black">{experienceRole(job)}</h3>
                    <span className="shrink-0 text-right text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-tight text-black">{job.dates}</span>
                  </div>
                  <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-[#666666]">{companyLine(job)}</p>
                  <Bullets items={experienceDetails(job)} dotColor="#000000" dotSize={5.5} dotTop={7} />
                </div>
              ))}
            </div>
          </section>
        )}

        {(data.education || []).length > 0 && (
          <section>
            <h2 className={HEADING_BADGE}>Education</h2>
            <div className="space-y-[16px]">
              {(data.education || []).map((edu, index) => (
                <div key={index}>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-black">{edu.degree || edu.program}</h3>
                    <span className="shrink-0 text-right text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-tight text-black">{edu.dates}</span>
                  </div>
                  <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-[#666666]">{edu.institution}</p>
                  <Bullets items={edu.details || []} dotColor="#000000" dotSize={5.5} dotTop={7} />
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
