import React from "react";

interface ElegantSidebarContact {
  location?: string;
  phone?: string;
  email?: string;
  website?: string;
  linkedin?: string;
}

interface ElegantSidebarExperience {
  role?: string;
  jobTitle?: string;
  company?: string;
  location?: string;
  dates?: string;
  responsibilities?: string[];
  details?: string[];
}

interface ElegantSidebarEducation {
  degree?: string;
  program?: string;
  institution?: string;
  dates?: string;
  details?: string[];
}

interface ElegantSidebarSkillRating {
  name?: string;
  level?: number;
}

interface ElegantSidebarData {
  name: string;
  title?: string;
  contact?: ElegantSidebarContact;
  profile?: string;
  summary?: string;
  skills?: string[];
  skillRatings?: ElegantSidebarSkillRating[];
  experience?: ElegantSidebarExperience[];
  education?: ElegantSidebarEducation[];
  certifications?: string[];
  photoUrl?: string;
}

interface ElegantSidebarTemplateProps {
  data: ElegantSidebarData;
}

const ICON_PATHS = {
  user:
    "M367.65-527.73q-43.63-43.63-43.63-112.31t43.63-112.35q43.62-43.68 112.3-43.68t112.47 43.68q43.8 43.67 43.8 112.35 0 68.68-43.8 112.31-43.79 43.62-112.47 43.62t-112.3-43.62ZM154.02-150.91v-100.41q0-39.48 19.87-68.02 19.87-28.53 51.48-43.29 67.48-30.24 129.7-45.36 62.21-15.12 124.87-15.12 63.13 0 124.79 15.62 61.66 15.62 128.9 44.86 32.67 14.48 52.63 43.03 19.96 28.56 19.96 68.23v100.46h-652.2Z",
  email:
    "M142.15-154.02q-27.6 0-47.86-20.27-20.27-20.26-20.27-47.86v-515.7q0-27.7 20.27-48.03 20.26-20.34 47.86-20.34h675.7q27.7 0 48.03 20.34 20.34 20.33 20.34 48.03v515.7q0 27.6-20.34 47.86-20.33 20.27-48.03 20.27h-675.7ZM480-454.35l337.85-223v-60.5L480-519.85l-337.85-218v60.5l337.85 223Z",
  phone:
    "M795.48-114.02q-117.44 0-239.01-56.48-121.58-56.48-225.3-160.2-103.95-103.95-160.55-225.65-56.6-121.69-56.6-238.89 0-21.39 14.68-36.18 14.67-14.8 36.06-14.8h140q18.07 0 30.34 11.56 12.27 11.55 16.99 30.38l27 122.17q2.48 16.87-.74 30.4-3.22 13.54-13.13 22.97l-100.96 99.57q25.04 42.08 53.09 78.65 28.04 36.56 62.32 69.61 36.05 37.28 75.25 67.46 39.21 30.19 81.82 52.75l96.19-98.71q11.68-12.56 26.59-17.16 14.91-4.47 30.55-1.52l114.21 25.29q18.83 5.19 30.38 19.1 11.56 13.92 11.56 32.5v136.44q0 21.39-14.8 36.06-14.79 14.68-35.94 14.68Z",
  home:
    "M154.02-114.02v-489.01L480-847.65l326.22 244.54v489.09H561.43v-287.41H398.57v287.41H154.02Z",
  link:
    "M312.04-114.02q-83.15 0-140.58-57.44-57.44-57.43-57.44-140.58 0-38.96 14.74-75.42 14.74-36.45 42.7-64.17l146.95-146.96 47.74 48.74L219.2-403.89q-18.77 18.52-28.53 42.42-9.76 23.9-9.76 49.43 0 54.8 38.17 92.46 38.16 37.67 92.96 37.67 25.53 0 49.31-9.88t42.54-28.41l146.96-145.95 47.74 47.74-146.96 146.95q-27.96 27.72-64.29 42.58-36.34 14.86-75.3 14.86Zm81.48-230.76-48.74-48.74 221.94-220.7 47.5 47.74-220.7 221.7Zm248.31-16.87-48.98-47.5 147.19-147.2q17.29-17.28 27.17-40.18 9.88-22.9 9.88-48.43 0-54.56-37.67-93.22-37.66-38.67-92.22-38.67-25.77 0-49.05 9.26-23.28 9.26-41.8 27.79l-147.2 146.95-47.5-47.74 146.96-146.95q27.72-27.72 64.05-43.2 36.34-15.48 75.54-15.48 82.91 0 140.46 58.06 57.56 58.05 57.56 140.96 0 39.44-14.98 75.78-14.98 36.33-42.46 63.81L641.83-361.65Z",
} as const;

const NAVY = "var(--cv-primary, #395a86)";
const SECTION_HEADING =
  "mb-[16px] border-b border-[#c8c8c8] pb-[10px] text-[length:calc(24px*var(--cv-size-scale,1))] font-normal leading-none text-[color:var(--cv-primary,#395a86)]";

function DetailIcon({ path }: { path: string }) {
  return (
    <svg viewBox="0 -960 960 960" className="mt-[2px] h-[20px] w-[20px] shrink-0" aria-hidden="true">
      <path d={path} fill={NAVY} />
    </svg>
  );
}

function splitCertificate(value: string): { title: string; date: string } {
  const match = String(value || "").match(
    /^(.*?)\s+[—–-]\s+((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4}|\d{4})$/i,
  );
  if (match) return { title: match[1], date: match[2] };
  return { title: String(value || ""), date: "" };
}

function BulletList({ items }: { items: string[] }) {
  const visible = items.map((item) => String(item || "").trim()).filter(Boolean);
  if (visible.length === 0) return null;
  return (
    <ul className="mt-[3px] space-y-[3px]">
      {visible.map((item, index) => (
        <li key={index} className="flex items-start pl-[10.5px] text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-black">
          <span className="mr-[11px] mt-[7px] h-[5.5px] w-[5.5px] shrink-0 rounded-full bg-black" />
          <span className="min-w-0 flex-1">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function clampLevel(level: number): number {
  const value = Number(level);
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(10, Math.round(value)));
}

export default function ElegantSidebarTemplate({ data }: ElegantSidebarTemplateProps) {
  const contact = data.contact || {};
  const experience = data.experience || [];
  const education = data.education || [];
  const certifications = data.certifications || [];
  const summary = data.profile || data.summary || "";

  const ratingsByName = new Map<string, number>();
  for (const rating of data.skillRatings || []) {
    const name = String(rating.name || "").trim().toLowerCase();
    if (name) ratingsByName.set(name, clampLevel(Number(rating.level)));
  }
  const skillNames = (data.skills || []).filter(Boolean);
  const fallbackSkills = (data.skillRatings || [])
    .map((rating) => String(rating.name || "").trim())
    .filter(Boolean);
  const skills = (skillNames.length > 0 ? skillNames : fallbackSkills).map((skill) => ({
    name: skill,
    level: ratingsByName.has(skill.trim().toLowerCase())
      ? ratingsByName.get(skill.trim().toLowerCase())!
      : 8,
  }));

  const personalDetails = [
    { icon: ICON_PATHS.user, text: data.name },
    { icon: ICON_PATHS.email, text: contact.email },
    { icon: ICON_PATHS.phone, text: contact.phone },
    { icon: ICON_PATHS.home, text: contact.location },
    { icon: ICON_PATHS.link, text: contact.website || contact.linkedin },
  ].filter((item) => String(item.text || "").trim());

  return (
    <div className="flex w-[794px] min-h-[1122px] overflow-visible bg-white text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.38] text-black">
      {/* Sidebar */}
      <aside className="relative w-[267px] shrink-0 overflow-visible bg-[#f5f7f9]">
        <svg
          viewBox="0 0 200 84.625"
          preserveAspectRatio="none"
          className="absolute left-0 top-0 h-[113px] w-full"
          aria-hidden="true"
        >
          <path d="M0 0h200v50.625H0z" fill={NAVY} />
          <path d="M0 48.625H200V63.625C140 91.625 60 91.625 0 63.625V48.625Z" fill={NAVY} />
        </svg>
        <svg
          viewBox="0 0 200 40"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-[53px] w-full"
          aria-hidden="true"
        >
          <path d="M0 0C60 28 140 28 200 0V40H0V0Z" fill={NAVY} />
        </svg>

        <div className="relative z-10 flex h-[68px] items-center justify-center px-[20px] text-center text-[length:calc(20px*var(--cv-size-scale,1))] font-bold leading-tight text-white">
          {data.name}
        </div>

        <div className="relative z-10 px-[20px] pt-[26px]">
          <h2 className="border-b border-[#c8c8c8] pb-[10px] text-[length:calc(24px*var(--cv-size-scale,1))] font-normal leading-none text-[color:var(--cv-primary,#395a86)]">
            Personal details
          </h2>
          <div className="mt-[14px] space-y-[11px]">
            {personalDetails.map((item, index) => (
              <div key={index} className="flex items-start gap-[12px]">
                <DetailIcon path={item.icon} />
                <p className="min-w-0 flex-1 break-words text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-black">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="min-w-0 flex-1 px-[20px] pb-[18px] pt-[38px]">
        {summary && (
          <section className="mb-[32px]">
            <h2 className={SECTION_HEADING}>Profile</h2>
            <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-black">{summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section className="mb-[32px]">
            <h2 className={SECTION_HEADING}>Employment</h2>
            <div className="space-y-[14px]">
              {experience.map((job, index) => {
                const role = job.role || job.jobTitle || "";
                const details = job.responsibilities?.length ? job.responsibilities : job.details || [];
                const companyLine = [job.company, job.location].filter(Boolean).join(", ");
                return (
                  <div key={index}>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold text-[#333333]">{role}</h3>
                      <span className="shrink-0 text-right text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold text-[#333333]">
                        {job.dates}
                      </span>
                    </div>
                    {companyLine && (
                      <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-[color:var(--cv-primary,#395a86)]">{companyLine}</p>
                    )}
                    <BulletList items={details} />
                  </div>
                );
              })}
            </div>
          </section>
        )}
        {education.length > 0 && (
          <section className="mb-[32px]">
            <h2 className={SECTION_HEADING}>Education</h2>
            <div className="space-y-[12px]">
              {education.map((edu, index) => (
                <div key={index}>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold text-[#333333]">
                      {edu.degree || edu.program || ""}
                    </h3>
                    <span className="shrink-0 text-right text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold text-[#333333]">
                      {edu.dates}
                    </span>
                  </div>
                  {edu.institution && (
                    <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-[color:var(--cv-primary,#395a86)]">{edu.institution}</p>
                  )}
                  <BulletList items={edu.details || []} />
                </div>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section className="mb-[32px]">
            <h2 className={SECTION_HEADING}>Skills</h2>
            <div className="space-y-[12px]">
              {skills.map((skill, index) => (
                <div key={index} className="flex items-center justify-between gap-4">
                  <span className="min-w-0 break-words text-[length:calc(13.5px*var(--cv-size-scale,1))] text-black">{skill.name}</span>
                  <span className="flex shrink-0 items-center gap-[3.4px]">
                    {Array.from({ length: 10 }).map((_, dot) => (
                      <span
                        key={dot}
                        className="h-[10px] w-[10px] rounded-full"
                        style={{ backgroundColor: dot < skill.level ? NAVY : "#b2b2b2" }}
                      />
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {certifications.length > 0 && (
          <section>
            <h2 className={SECTION_HEADING}>Certificates</h2>
            <div className="space-y-[12px]">
              {certifications.map((cert, index) => {
                const parsed = splitCertificate(cert);
                return (
                  <div key={index} className="flex items-start justify-between gap-3">
                    <span className="min-w-0 break-words text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold text-[#333333]">
                      {parsed.title}
                    </span>
                    {parsed.date && (
                      <span className="shrink-0 text-right text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold text-[#333333]">
                        {parsed.date}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
