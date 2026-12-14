import React from "react";
import {
  Bullets,
  CvTemplateData,
  Dots,
  companyLine,
  experienceDetails,
  experienceRole,
  languageItems,
} from "./cvTemplateKit";

const BLUE = "#2f71a0";
const HEADING = "mb-[12px] border-b border-[#e2e2e2] pb-[8px] text-[20px] font-bold leading-none text-[#2f71a0]";
const SIDEBAR_HEADING = "mb-[14px] border-b border-[#e2e2e2] pb-[8px] text-[20px] font-bold leading-none text-[#2f71a0]";

export default function HorizontalAzureTemplate({ data }: { data: CvTemplateData }) {
  const c = data.contact || {};
  const profile = data.profile || data.summary || "";
  const languages = languageItems(data, 10);
  const details = [
    { label: "Name", value: data.name },
    { label: "Email address", value: c.email },
    { label: "Phone number", value: c.phone },
    { label: "Address", value: c.location },
    { label: "Driver's license", value: data.license },
  ].filter((row) => row.value);

  return (
    <div className="flex min-h-[1123px] w-[794px] flex-col overflow-visible bg-white text-black">
      <div className="h-[40px] w-full shrink-0 bg-[#2f71a0]" />
      <main className="flex-1 px-[33px] pb-[40px] pt-[35px]">
        <h1 className="text-[33px] font-bold leading-none text-[#2f71a0]">{data.name}</h1>
        <div className="mt-[12px] w-full border-b border-[#e2e2e2]" />

        <div className="mt-[27px] flex gap-[33px]">
          <aside className="w-[218px] shrink-0 bg-[#f5f8fa] px-[13px] pb-[28px] pt-[13px]">
            {data.photoUrl && (
              <img src={data.photoUrl} alt="" className="mb-[18px] h-[192px] w-[192px] object-cover" />
            )}
            <h2 className={SIDEBAR_HEADING}>Personal details</h2>
            <div className="mb-[22px] space-y-[10px]">
              {details.map((row, index) => (
                <div key={index}>
                  <p className="text-[13.5px] font-bold leading-[1.35] text-black">{row.label}</p>
                  <p className="break-words text-[13.5px] leading-[1.4] text-black">{row.value}</p>
                </div>
              ))}
            </div>

            {(data.skills || []).length > 0 && (
              <>
                <h2 className={SIDEBAR_HEADING}>Skills</h2>
                <div className="space-y-[10px]">
                  {(data.skills || []).map((skill, index) => (
                    <p key={index} className="text-[13.5px] leading-[1.35] text-black">{skill}</p>
                  ))}
                </div>
              </>
            )}
          </aside>

          <div className="min-w-0 flex-1">
            {profile && (
              <section className="mb-[30px]">
                <h2 className={HEADING}>Summary</h2>
                <p className="text-[13.5px] leading-[1.45] text-black">{profile}</p>
              </section>
            )}

            {(data.experience || []).length > 0 && (
              <section className="mb-[30px]">
                <h2 className={HEADING}>Employment</h2>
                <div className="space-y-[20px]">
                  {(data.experience || []).map((job, index) => (
                    <div key={index}>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-[13.5px] font-bold leading-tight text-[#333333]">{experienceRole(job)}</h3>
                        <span className="shrink-0 text-right text-[13.5px] font-bold leading-tight text-[#2f71a0]">{job.dates}</span>
                      </div>
                      <p className="text-[13.5px] leading-[1.4] text-[#2f71a0]">{companyLine(job)}</p>
                      <Bullets items={experienceDetails(job)} dotColor="#000000" dotSize={5.5} dotTop={7} />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {(data.education || []).length > 0 && (
              <section className="mb-[30px]">
                <h2 className={HEADING}>Education</h2>
                <div className="space-y-[16px]">
                  {(data.education || []).map((edu, index) => (
                    <div key={index}>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-[13.5px] font-bold leading-tight text-[#333333]">{edu.degree || edu.program}</h3>
                        <span className="shrink-0 text-right text-[13.5px] font-bold leading-tight text-[#2f71a0]">{edu.dates}</span>
                      </div>
                      <p className="text-[13.5px] leading-[1.4] text-[#2f71a0]">{edu.institution}</p>
                      <Bullets items={edu.details || []} />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {languages.length > 0 && (
              <section>
                <h2 className={HEADING}>Languages</h2>
                <div className="space-y-[13px]">
                  {languages.map((language, index) => (
                    <div key={index} className="flex items-center justify-between gap-4">
                      <span className="text-[13.5px] leading-tight text-black">{language.name}</span>
                      <Dots level={language.level} max={language.max} color={BLUE} emptyColor="#97b8cf" size={10} gap={3.4} />
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </main>
      <div className="h-[40px] w-full shrink-0 bg-[#2f71a0]" />
    </div>
  );
}
