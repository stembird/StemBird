import React from "react";
import {
  Bar,
  Bullets,
  CvIcon,
  CvTemplateData,
  companyLine,
  experienceDetails,
  experienceRole,
  languageItems,
  parseEntry,
} from "./cvTemplateKit";

const SLATE = "var(--cv-primary, #303846)";
const HEADING = "mb-[14px] text-[length:calc(20px*var(--cv-size-scale,1))] font-normal leading-none text-[color:var(--cv-primary,#303846)]";

export default function ProfessionalHeaderTemplate({ data }: { data: CvTemplateData }) {
  const c = data.contact || {};
  const profile = data.profile || data.summary || "";
  const groups = Array.from(new Set((data.skillRatings || []).map((r) => r.group || "Skills")));
  const languages = languageItems(data, 10);

  return (
    <div className="min-h-[1122px] w-[794px] overflow-visible bg-white text-black">
      <header className="relative min-h-[167px] bg-[color:var(--cv-primary,#303846)] text-white">
        {data.photoUrl && (
          <img src={data.photoUrl} alt="" className="absolute left-0 top-0 h-[167px] w-[167px] object-cover" />
        )}
        <div className={data.photoUrl ? "pl-[200px] pr-[40px] pt-[71px]" : "px-[40px] pt-[71px]"}>
          <h1 className="text-[length:calc(33px*var(--cv-size-scale,1))] font-normal leading-none text-white">{data.name}</h1>
          <div className="mt-[14px] flex flex-wrap items-center gap-x-[16px] gap-y-[4px] text-[length:calc(12px*var(--cv-size-scale,1))] leading-none text-[#979ba2]">
            {c.email && (
              <span className="flex items-center gap-[5px]">
                <CvIcon name="email" color="#979ba2" className="h-[13px] w-[13px]" />
                {c.email}
              </span>
            )}
            {c.phone && (
              <span className="flex items-center gap-[5px]">
                <CvIcon name="phone" color="#979ba2" className="h-[13px] w-[13px]" />
                {c.phone}
              </span>
            )}
            {c.location && (
              <span className="flex items-center gap-[5px]">
                <CvIcon name="home" color="#979ba2" className="h-[13px] w-[13px]" />
                {c.location}
              </span>
            )}
            {c.website && (
              <span className="flex items-center gap-[5px]">
                <CvIcon name="link" color="#979ba2" className="h-[13px] w-[13px]" />
                {c.website}
              </span>
            )}
          </div>
        </div>
      </header>

      <div className="flex gap-[33px] px-[33px] pb-[20px] pt-[32px]">
        <div className="w-[461px] shrink-0">
          {profile && (
            <section className="mb-[20px] border-b border-[#e2e2e2] pb-[20px]">
              <h2 className={HEADING}>Summary</h2>
              <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.45] text-black">{profile}</p>
            </section>
          )}

          {(data.experience || []).length > 0 && (
            <section className="mb-[20px] border-b border-[#e2e2e2] pb-[20px]">
              <h2 className={HEADING}>Employment</h2>
              <div className="space-y-[18px]">
                {(data.experience || []).map((job, index) => (
                  <div key={index}>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-black">{experienceRole(job)}</h3>
                      <span className="shrink-0 text-right text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-black">
                        {job.dates}
                      </span>
                    </div>
                    <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-[#777777]">{companyLine(job)}</p>
                    <Bullets
                      items={experienceDetails(job)}
                      dotColor="#000000"
                      dotSize={5.5}
                      dotTop={7}
                      indent={10.5}
                      gap={10.7}
                      textClassName="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-black"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {(data.education || []).length > 0 && (
            <section className="mb-[20px] border-b border-[#e2e2e2] pb-[20px]">
              <h2 className={HEADING}>Education</h2>
              <div className="space-y-[14px]">
                {(data.education || []).map((edu, index) => (
                  <div key={index}>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-black">{edu.degree || edu.program}</h3>
                      <span className="shrink-0 text-right text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-black">
                        {edu.dates}
                      </span>
                    </div>
                    <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-[#777777]">{edu.institution}</p>
                    <Bullets items={edu.details || []} indent={10.5} gap={10.7} dotTop={7} />
                  </div>
                ))}
              </div>
            </section>
          )}

          {(data.certifications || []).length > 0 && (
            <section>
              <h2 className={HEADING}>Certificates</h2>
              <div className="space-y-[12px]">
                {(data.certifications || []).map((cert, index) => {
                  const parsed = parseEntry(cert);
                  return (
                    <div key={index}>
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-black">{parsed.title}</span>
                        {parsed.date && (
                          <span className="shrink-0 text-right text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-tight text-black">{parsed.date}</span>
                        )}
                      </div>
                      {parsed.detail && <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-black">{parsed.detail}</p>}
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        <aside className="min-w-0 flex-1 border-l border-[#e2e2e2] pl-[33px]">
          {groups.map((group, groupIndex) => (
            <section
              key={group}
              className={groupIndex < groups.length - 1 ? "mb-[20px] border-b border-[#e2e2e2] pb-[20px]" : "mb-[20px]"}
            >
              <h2 className="mb-[16px] text-[length:calc(20px*var(--cv-size-scale,1))] font-normal leading-none text-[color:var(--cv-primary,#303846)]">{group}</h2>
              <div className="space-y-[13px]">
                {(data.skillRatings || [])
                  .filter((rating) => (rating.group || "Skills") === group)
                  .map((rating, index) => (
                    <div key={index}>
                      <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-tight text-black">{rating.name}</p>
                      <Bar
                        value={rating.level || 0}
                        max={rating.max || 10}
                        color={SLATE}
                        trackColor="#eaebec"
                        height={5}
                        className="mt-[6px] w-[200px]"
                      />
                    </div>
                  ))}
              </div>
            </section>
          ))}

          {languages.length > 0 && (
            <section>
              <h2 className="mb-[16px] text-[length:calc(20px*var(--cv-size-scale,1))] font-normal leading-none text-[color:var(--cv-primary,#303846)]">Languages</h2>
              <div className="space-y-[13px]">
                {languages.map((language, index) => (
                  <div key={index}>
                    <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-tight text-black">{language.name}</p>
                    <Bar
                      value={language.level}
                      max={language.max}
                      color={SLATE}
                      trackColor="#eaebec"
                      height={5}
                      className="mt-[6px] w-[200px]"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}
