import React from "react";
import {
  Bar,
  Bullets,
  CvIcon,
  CvTemplateData,
  companyLine,
  experienceDetails,
  experienceRole,
  skillItems,
  splitPrefixYear,
} from "./cvTemplateKit";

const BLUE = "var(--cv-primary, #3e94e4)";

function GridRow({
  left,
  children,
  marker = false,
  className = "",
}: {
  left?: React.ReactNode;
  children: React.ReactNode;
  marker?: boolean;
  className?: string;
}) {
  return (
    <div className={`grid grid-cols-[240px_1fr] ${className}`}>
      <div className="min-w-0 px-[27px] text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-[1.35] text-[#333333]">{left}</div>
      <div className="relative min-w-0 pb-[18px] pl-[27px] pr-[40px]">
        {marker && <span className="absolute -left-[4px] top-[7px] h-[9px] w-[9px] bg-[color:var(--cv-primary,#3e94e4)]" />}
        {children}
      </div>
    </div>
  );
}

export default function ChronoTimelineTemplate({ data }: { data: CvTemplateData }) {
  const c = data.contact || {};
  const profile = data.profile || data.summary || "";
  const skills = skillItems(data, 10);

  return (
    <div className="min-h-[1122px] w-[794px] overflow-visible bg-white text-black">
      <header className="min-h-[216px] bg-[#f5f5f5] px-[27px] pb-[28px] pt-[34px]">
        <h1 className="text-[length:calc(33px*var(--cv-size-scale,1))] font-bold leading-none text-[color:var(--cv-primary,#3e94e4)]">{data.name}</h1>
        <div className="mt-[10px] flex flex-wrap items-center gap-x-[16px] gap-y-[5px] text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-none text-black">
          {c.email && (
            <span className="flex items-center gap-[6px]">
              <CvIcon name="email" color={BLUE} className="h-[13px] w-[13px]" />
              {c.email}
            </span>
          )}
          {c.phone && (
            <span className="flex items-center gap-[6px]">
              <CvIcon name="phone" color={BLUE} className="h-[13px] w-[13px]" />
              {c.phone}
            </span>
          )}
          {c.location && (
            <span className="flex items-center gap-[6px]">
              <CvIcon name="home" color={BLUE} className="h-[13px] w-[13px]" />
              {c.location}
            </span>
          )}
          {(c.website || c.linkedin) && (
            <span className="flex w-full items-center gap-[6px]">
              <CvIcon name="link" color={BLUE} className="h-[13px] w-[13px]" />
              {c.website || c.linkedin}
            </span>
          )}
        </div>
        {profile && <p className="mt-[14px] text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.42] text-black">{profile}</p>}
      </header>

      <div className="relative pb-[40px] pt-[26px]">
        <div className="absolute bottom-0 left-[240px] top-0 w-[1px] bg-[#e5e7eb]" />

        {(data.experience || []).length > 0 && (
          <section className="mb-[22px]">
            <GridRow left={<h2 className="text-[length:calc(20px*var(--cv-size-scale,1))] font-bold leading-none text-[color:var(--cv-primary,#3e94e4)]">Employment</h2>} className="[&>div]:pb-[14px]">
              <></>
            </GridRow>
            {(data.experience || []).map((job, index) => (
              <GridRow key={index} marker left={job.dates}>
                <h3 className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-[#333333]">{experienceRole(job)}</h3>
                <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-[1.4] text-[color:var(--cv-primary,#3e94e4)]">{companyLine(job)}</p>
                <Bullets items={experienceDetails(job)} dotColor="#000000" dotSize={5.5} dotTop={7} />
              </GridRow>
            ))}
          </section>
        )}

        {(data.education || []).length > 0 && (
          <section className="mb-[22px]">
            <GridRow left={<h2 className="text-[length:calc(20px*var(--cv-size-scale,1))] font-bold leading-none text-[color:var(--cv-primary,#3e94e4)]">Education</h2>} className="[&>div]:pb-[14px]">
              <></>
            </GridRow>
            {(data.education || []).map((edu, index) => (
              <GridRow key={index} marker left={edu.dates}>
                <h3 className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-[#333333]">{edu.degree || edu.program}</h3>
                <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-[1.4] text-[color:var(--cv-primary,#3e94e4)]">{edu.institution}</p>
              </GridRow>
            ))}
          </section>
        )}

        {skills.length > 0 && (
          <section className="mb-[22px]">
            <GridRow left={<h2 className="text-[length:calc(20px*var(--cv-size-scale,1))] font-bold leading-none text-[color:var(--cv-primary,#3e94e4)]">Skills</h2>} className="[&>div]:pb-[14px]">
              <></>
            </GridRow>
            <GridRow>
              <div className="grid grid-cols-2 gap-x-[20px] gap-y-[20px]">
                {skills.map((skill, index) => (
                  <div key={index}>
                    <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-black">{skill.name}</p>
                    <Bar
                      value={skill.level}
                      max={skill.max}
                      color={BLUE}
                      trackColor="#f7f7f7"
                      height={5}
                      className="mt-[8px] w-full"
                    />
                  </div>
                ))}
              </div>
            </GridRow>
          </section>
        )}

        {(data.certifications || []).length > 0 && (
          <section>
            <GridRow left={<h2 className="text-[length:calc(20px*var(--cv-size-scale,1))] font-bold leading-none text-[color:var(--cv-primary,#3e94e4)]">Certificates</h2>} className="[&>div]:pb-[14px]">
              <></>
            </GridRow>
            {(data.certifications || []).map((cert, index) => {
              const parsed = splitPrefixYear(cert);
              return (
                <GridRow key={index} marker left={parsed.date}>
                  <h3 className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-[#333333]">{parsed.title}</h3>
                </GridRow>
              );
            })}
          </section>
        )}
      </div>
    </div>
  );
}
