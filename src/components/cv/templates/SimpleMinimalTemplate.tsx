import React from "react";
import {
  Bullets,
  CvTemplateData,
  companyLine,
  experienceDetails,
  experienceRole,
} from "./cvTemplateKit";

function SimpleSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-[24px]">
      <h2 className="mb-[14px] border-b border-[color:var(--cv-primary,#111827)] pb-[9px] text-[length:calc(20px*var(--cv-size-scale,1))] font-bold leading-none text-[color:var(--cv-primary,#111827)]">{title}</h2>
      {children}
    </section>
  );
}

export default function SimpleMinimalTemplate({ data }: { data: CvTemplateData }) {
  const c = data.contact || {};
  const profile = data.profile || data.summary || "";
  const details = [
    { label: "Name", value: data.name },
    { label: "Email address", value: c.email },
    { label: "Phone number", value: c.phone },
    { label: "Address", value: c.location },
    { label: "Driver's license", value: data.license },
  ].filter((row) => row.value);

  return (
    <div className="min-h-[1122px] w-[794px] overflow-visible bg-white px-[40px] pb-[20px] pt-[46px] text-black">
      <h1 className="mb-[38px] text-center text-[length:calc(33px*var(--cv-size-scale,1))] font-bold leading-none text-[color:var(--cv-primary,#111827)]">Resume</h1>

      {details.length > 0 && (
        <SimpleSection title="Personal details">
          <div className="space-y-[14px]">
            {details.map((row, index) => (
              <div key={index} className="grid grid-cols-[233px_1fr] gap-x-[10px]">
                <span className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-[1.35] text-black">{row.label}</span>
                <span className="break-words text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.35] text-black">{row.value}</span>
              </div>
            ))}
          </div>
        </SimpleSection>
      )}

      {profile && (
        <SimpleSection title="Profile">
          <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.45] text-black">{profile}</p>
        </SimpleSection>
      )}

      {(data.experience || []).length > 0 && (
        <SimpleSection title="Employment">
          <div className="space-y-[24px]">
            {(data.experience || []).map((job, index) => (
              <div key={index} className="grid grid-cols-[233px_1fr] gap-x-[10px]">
                <span className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-[1.4] text-black">{job.dates}</span>
                <div className="min-w-0">
                  <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-[1.4] text-black">{experienceRole(job)}</p>
                  <p className="text-[length:calc(13.5px*var(--cv-size-scale,1))] font-bold leading-[1.4] text-black">{companyLine(job)}</p>
                  <Bullets items={experienceDetails(job)} dotColor="var(--cv-primary, #111827)" dotSize={5.5} dotTop={7} indent={10.5} gap={11} />
                </div>
              </div>
            ))}
          </div>
        </SimpleSection>
      )}
    </div>
  );
}
