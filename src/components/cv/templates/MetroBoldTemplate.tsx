import React from "react";
import {
  Bullets,
  CvTemplateData,
  companyLine,
  experienceDetails,
  experienceRole,
} from "./cvTemplateKit";

function splitColon(value: string) {
  const index = value.indexOf(":");
  if (index < 0) return { lead: value, rest: "" };
  return { lead: value.slice(0, index).trim(), rest: value.slice(index + 1).trim() };
}

function MetroSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-[30px]">
      <div className="mb-[18px] inline-block bg-black px-[8px] py-[4px] text-[21px] font-normal uppercase leading-none text-white">
        {title}
      </div>
      {children}
    </section>
  );
}

export default function MetroBoldTemplate({ data }: { data: CvTemplateData }) {
  const c = data.contact || {};
  const profile = data.profile || data.summary || "";
  const contactLine = [c.email, c.phone].filter(Boolean).join(", ");

  return (
    <div className="min-h-[1123px] w-[794px] overflow-visible bg-white px-[40px] pb-[40px] pt-[56px] text-black">
      <h1 className="text-[47px] font-bold uppercase leading-none text-black">{data.name}</h1>
      {data.title && <p className="mt-[12px] text-[17px] font-bold leading-[1.25] text-black">{data.title}</p>}
      <div className="mb-[28px] mt-[20px] h-[5px] w-full bg-black" />

      <MetroSection title="Personal details">
        <div className="space-y-[6px] text-[13.5px] leading-[1.4] text-black">
          {c.location && <p>{c.location}</p>}
          {contactLine && <p>{contactLine}</p>}
        </div>
      </MetroSection>

      {profile && (
        <MetroSection title="Profile">
          <p className="text-[13.5px] leading-[1.5] text-black">{profile}</p>
        </MetroSection>
      )}

      {(data.experience || []).length > 0 && (
        <MetroSection title="Employment">
          <div className="space-y-[20px]">
            {(data.experience || []).map((job, index) => (
              <div key={index}>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[13.5px] font-bold leading-tight text-[#333333]">{experienceRole(job)}</h3>
                  <span className="shrink-0 text-right text-[13.5px] leading-tight text-[#333333]">{job.dates}</span>
                </div>
                <p className="text-[13.5px] leading-[1.4] text-[#333333]">{companyLine(job)}</p>
                <Bullets items={experienceDetails(job)} dotColor="#000000" dotSize={5.5} dotTop={7} />
              </div>
            ))}
          </div>
        </MetroSection>
      )}

      {(data.education || []).length > 0 && (
        <MetroSection title="Education">
          <div className="space-y-[20px]">
            {(data.education || []).map((edu, index) => (
              <div key={index}>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[13.5px] font-bold leading-tight text-[#333333]">{edu.degree || edu.program}</h3>
                  <span className="shrink-0 text-right text-[13.5px] leading-tight text-[#333333]">{edu.dates}</span>
                </div>
                <p className="text-[13.5px] leading-[1.4] text-[#333333]">{edu.institution}</p>
                {(edu.details || []).map((line, i) => (
                  <p key={i} className="text-[13.5px] leading-[1.4] text-black">{line}</p>
                ))}
              </div>
            ))}
          </div>
        </MetroSection>
      )}

      {(data.skills || []).length > 0 && (
        <MetroSection title="Skills">
          <div className="grid grid-cols-2 gap-x-[30px] gap-y-[22px]">
            {(data.skills || []).map((skill, index) => {
              const { lead, rest } = splitColon(skill);
              return (
                <p key={index} className="text-[13.5px] leading-[1.45] text-black">
                  <span className="font-bold">{lead}</span>
                  {rest ? `: ${rest}` : ""}
                </p>
              );
            })}
          </div>
        </MetroSection>
      )}
    </div>
  );
}
