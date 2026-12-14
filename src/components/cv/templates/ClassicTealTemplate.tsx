import React from "react";
import {
  Bullets,
  CvTemplateData,
  companyLine,
  experienceDetails,
  experienceRole,
  parseEntry,
} from "./cvTemplateKit";

const TEAL_ACCENT = "var(--cv-primary, #368a7c)"; void TEAL_ACCENT;

function TealSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-[20px]">
      <div className="bg-[color:var(--cv-primary,#368a7c)] px-[8px] py-[7px] text-[length:calc(20px*var(--cv-size-scale,1))] font-bold leading-none text-white">{title}</div>
      <div className="border-x border-b border-[color:var(--cv-primary,#368a7c)] px-[13px] pb-[16px] pt-[16px]">{children}</div>
    </section>
  );
}

export default function ClassicTealTemplate({ data }: { data: CvTemplateData }) {
  const c = data.contact || {};
  const profile = data.profile || data.summary || "";
  const details = [
    { label: "Email address", value: c.email },
    { label: "Phone number", value: c.phone },
    { label: "Address", value: c.location },
  ].filter((row) => row.value);

  return (
    <div className="min-h-[1122px] w-[794px] overflow-visible bg-white px-[40px] pb-[40px] pt-[46px] text-black">
      <header className="mb-[26px] text-center">
        <h1 className="text-[length:calc(33px*var(--cv-size-scale,1))] font-bold leading-none text-black">{data.name}</h1>
        {data.title && <p className="mt-[12px] text-[length:calc(15px*var(--cv-size-scale,1))] leading-none text-black">{data.title}</p>}
      </header>

      {details.length > 0 && (
        <TealSection title="Personal details">
          <div className="space-y-[12px]">
            {details.map((row, index) => (
              <div key={index} className="grid grid-cols-[200px_1fr] gap-x-[10px]">
                <span className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-[1.35] text-black">{row.label}</span>
                <span className="break-words text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.35] text-black">{row.value}</span>
              </div>
            ))}
          </div>
        </TealSection>
      )}

      {profile && (
        <TealSection title="Profile">
          <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.5] text-black">{profile}</p>
        </TealSection>
      )}

      {(data.experience || []).length > 0 && (
        <TealSection title="Employment">
          <div className="space-y-[20px]">
            {(data.experience || []).map((job, index) => (
              <div key={index} className="grid grid-cols-[200px_1fr] gap-x-[10px]">
                <span className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-[1.35] text-black">{job.dates}</span>
                <div className="min-w-0">
                  <h3 className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-tight text-black">{experienceRole(job)}</h3>
                  <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-[color:var(--cv-primary,#368a7c)]">{companyLine(job)}</p>
                  <Bullets items={experienceDetails(job)} dotColor="#000000" dotSize={5.5} dotTop={7} />
                </div>
              </div>
            ))}
          </div>
        </TealSection>
      )}

      {(data.affiliations || []).length > 0 && (
        <TealSection title="Professional Affiliations">
          <div className="space-y-[8px]">
            {(data.affiliations || []).map((item, index) => {
              const parsed = parseEntry(item);
              return (
                <p key={index} className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.45] text-black">
                  {parsed.title}
                  {parsed.date ? ` (${parsed.date})` : ""}
                  {parsed.detail ? ` ${parsed.detail}` : ""}
                </p>
              );
            })}
          </div>
        </TealSection>
      )}

      {(data.certifications || []).length > 0 && (
        <TealSection title="Certificates">
          <div className="space-y-[10px]">
            {(data.certifications || []).map((cert, index) => {
              const parsed = parseEntry(cert);
              return (
                <div key={index}>
                  <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-[1.4] text-black">{parsed.title}</p>
                  {parsed.detail && <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-black">{parsed.detail}</p>}
                </div>
              );
            })}
          </div>
        </TealSection>
      )}
    </div>
  );
}
