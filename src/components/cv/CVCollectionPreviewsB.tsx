import React from "react";

const SHELL = "w-full aspect-[3/4] bg-white border border-gray-200 rounded overflow-hidden shadow-sm";

export const collectionPreviewsB: Record<string, () => React.ReactNode> = {
  "Modern Terracotta CV": () => (
    <div className={`${SHELL} flex text-[3.1px] leading-[1.25]`}>
      <div className="w-[34%] shrink-0 bg-[#953b2c] px-1.5 pt-2 text-white">
        <div className="text-center text-[3.4px]">Resume</div>
        <div className="mt-1 border-b border-white/50 pb-0.5 text-[3.6px]">Personal details</div>
        <div className="mt-1 space-y-[2px] text-[2.7px]"><div>Anna Wanjiku Ndungu</div><div>anna.ndungu@email.com</div><div>+254 722 456 178</div><div>Westlands, Nairobi</div></div>
        <div className="mt-2 border-b border-white/50 pb-0.5 text-[3.6px]">Hard skills</div>
        <div className="mt-1 space-y-[2px] text-[2.6px]">
          {["Processing invoices", "Producing balance sheets", "Financial reporting", "Excel and accounting"].map((s, i) => (
            <div key={s} className="flex items-center justify-between gap-1"><span>{s}</span><span className="flex gap-[1px]">{[0,1,2,3,4].map((d) => <span key={d} className={`h-[2px] w-[2px] rounded-full ${d < (i < 2 ? 5 : 4) ? "bg-white" : "bg-[#c8c8c8]"}`} />)}</span></div>
          ))}
        </div>
        <div className="mt-2 border-b border-white/50 pb-0.5 text-[3.6px]">Soft skills</div>
        <div className="mt-1 space-y-[2px] text-[2.6px]">
          {["Communication", "Attention to detail", "Numerical skills", "Time management"].map((s, i) => (
            <div key={s} className="flex items-center justify-between gap-1"><span>{s}</span><span className="flex gap-[1px]">{[0,1,2,3,4].map((d) => <span key={d} className={`h-[2px] w-[2px] rounded-full ${d < (i < 3 ? 5 : 4) ? "bg-white" : "bg-[#c8c8c8]"}`} />)}</span></div>
          ))}
        </div>
      </div>
      <div className="min-w-0 flex-1 px-1.5 pt-2">
        <div className="flex items-center gap-1 text-[3.6px] font-bold"><span>Profile</span><span className="h-[0.5px] flex-1 bg-gray-300" /></div>
        <div className="mt-0.5 text-[2.7px]">A skilled and diligent certified bookkeeper with nine years' experience in administrative and bookkeeping roles. A meticulous worker with an eye for detail and extensive knowledge of Kenyan public finance and tax regulations.</div>
        <div className="mt-1.5 flex items-center gap-1 text-[3.6px] font-bold"><span>Employment</span><span className="h-[0.5px] flex-1 bg-gray-300" /></div>
        {[["Mar 2019 - Present", "Bookkeeper", "Be Active Nairobi, Nairobi"], ["Apr 2015 - Mar 2019", "Administrative Assistant", "Nairobi County Government, Nairobi"]].map(([date, role, company]) => (
          <div key={role} className="mt-1 flex gap-1.5">
            <div className="w-[28%] shrink-0 text-[2.6px] font-bold">{date}</div>
            <div className="min-w-0 flex-1"><div className="text-[2.8px] font-bold">{role}</div><div className="text-[2.7px] text-[#953b2c]">{company}</div><div className="text-[2.6px]">• Managing transactions and keeping financial records</div><div className="text-[2.6px]">• Processing payments of up to KES 1.3 million</div></div>
          </div>
        ))}
        <div className="mt-1.5 flex items-center gap-1 text-[3.6px] font-bold"><span>Education</span><span className="h-[0.5px] flex-1 bg-gray-300" /></div>
        <div className="mt-0.5 flex gap-1.5"><div className="w-[28%] text-[2.6px] font-bold">2019</div><div><div className="text-[2.8px] font-bold">AAT Level 3 Bookkeeping</div><div className="text-[2.7px] text-[#953b2c]">Kenya Institute of Management</div></div></div>
        <div className="mt-1.5 flex items-center gap-1 text-[3.6px] font-bold"><span>Volunteer work</span><span className="h-[0.5px] flex-1 bg-gray-300" /></div>
        <div className="mt-0.5 flex gap-1.5"><div className="w-[28%] text-[2.6px] font-bold">Aug 2019 - Present</div><div><div className="text-[2.8px] font-bold">Treasurer</div><div className="text-[2.7px] text-[#953b2c]">Ligi Ndogo Football Club</div><div className="text-[2.6px]">• Managing the finances of a local community football team</div></div></div>
      </div>
    </div>
  ),

  "Classic Teal CV": () => (
    <div className={`${SHELL} px-[6%] pt-[5%] text-[3.1px] leading-[1.25]`}>
      <div className="text-center">
        <div className="text-[5px] font-bold">Peter Mwenda Kinuthia</div>
        <div className="mt-1 text-[2.8px]">Masters - Registered Pharmacist</div>
      </div>
      <div className="mt-2 bg-[#368a7c] px-1 py-[2px] text-[3.4px] font-bold text-white">Personal details</div>
      <div className="border-x border-b border-[#368a7c] px-1.5 py-1 text-[2.7px]">
        {[["Email address", "peter.kinuthia@email.com"], ["Phone number", "+254 722 379 896"], ["Address", "10 Heyward Close, Kileleshwa, Nairobi"]].map(([l, v]) => (
          <div key={l} className="flex"><span className="w-[30%] font-bold">{l}</span><span>{v}</span></div>
        ))}
      </div>
      <div className="mt-1.5 bg-[#368a7c] px-1 py-[2px] text-[3.4px] font-bold text-white">Profile</div>
      <div className="border-x border-b border-[#368a7c] px-1.5 py-1 text-[2.7px]">I am a registered pharmacist, adept at administering medication and monitoring supplies. With a Master's degree in pharmacy (MPharm), I have a strong pharmacological and medical background, as well as in-depth knowledge of Pharmacy and Poisons Board (PPB) standards.</div>
      <div className="mt-1.5 bg-[#368a7c] px-1 py-[2px] text-[3.4px] font-bold text-white">Employment</div>
      <div className="border-x border-b border-[#368a7c] px-1.5 py-1 text-[2.7px]">
        {[["Sep 2019 - Present", "Pharmacist", "Goodlife Pharmacy, Nairobi"], ["Sep 2018 - Aug 2019", "Student Pharmacist", "Nairobi Central Pharmacy, Nairobi"]].map(([d, r, c]) => (
          <div key={r} className="mt-1 first:mt-0 flex gap-1.5"><span className="w-[29%] shrink-0 font-bold">{d}</span><div><div className="font-bold">{r}</div><div className="text-[#368a7c]">{c}</div><div>• Managing the entire inventory of medicines</div><div>• Liaising with pharmaceutical companies to upsell products</div></div></div>
        ))}
      </div>
      <div className="mt-1.5 bg-[#368a7c] px-1 py-[2px] text-[3.4px] font-bold text-white">Professional Affiliations</div>
      <div className="border-x border-b border-[#368a7c] px-1.5 py-1 text-[2.7px]">Member of the Pharmaceutical Society of Kenya (PSK) (2018 – Present)</div>
    </div>
  ),

  "Casual Sand CV": () => (
    <div className={`${SHELL} text-[3.1px] leading-[1.25]`}>
      <div className="ml-[4%] mt-[7%] h-[1.5px] w-[26%] bg-[#d4cab7]" />
      <div className="ml-[4%] mt-[1%] text-[5px] font-bold">Harvey Ochieng Otieno</div>
      <div className="mt-1 flex">
        <div className="ml-[4%] w-[28%] shrink-0 bg-[#aa956f] px-1.5 py-1.5 text-white">
          <div className="border-b border-[#e5dfd3] pb-0.5 text-[3.4px] text-[#e5dfd3]">Personal details</div>
          <div className="mt-1 space-y-[2px] text-[2.6px]">
            <div><b>Name</b><br />Harvey Ochieng Otieno</div>
            <div><b>Email address</b><br />harvey.otieno@email.com</div>
            <div><b>Phone number</b><br />+254 753 885 715</div>
            <div><b>Address</b><br />67 Ngong Avenue, Nairobi</div>
            <div><b>Driver's license</b><br />Class D1 minibus driving licence</div>
          </div>
          <div className="mt-1.5 border-b border-[#e5dfd3] pb-0.5 text-[3.4px] text-[#e5dfd3]">Skills</div>
          <div className="mt-1 space-y-[2px] text-[2.6px]">
            {["Relationship building", "Partnership working", "Conflict resolution", "Funding applications"].map((s, i) => (
              <div key={s} className="flex items-center justify-between gap-1"><span>{s}</span><span className="flex gap-[1px]">{[0,1,2,3,4].map((d) => <span key={d} className={`h-[2px] w-[2px] rounded-full ${d < (i < 3 ? 5 : 4) ? "bg-[#d4cab7]" : "bg-[#7f6f53]"}`} />)}</span></div>
            ))}
          </div>
          <div className="mt-1.5 border-b border-[#e5dfd3] pb-0.5 text-[3.4px] text-[#e5dfd3]">Languages</div>
          <div className="mt-1 space-y-[2px] text-[2.6px]">
            {[["Swahili", 5], ["English", 4]].map(([l, n]) => (
              <div key={l as string} className="flex items-center justify-between gap-1"><span>{l}</span><span className="flex gap-[1px]">{[0,1,2,3,4].map((d) => <span key={d} className={`h-[2px] w-[2px] rounded-full ${d < (n as number) ? "bg-[#d4cab7]" : "bg-[#7f6f53]"}`} />)}</span></div>
            ))}
          </div>
        </div>
        <div className="min-w-0 flex-1 pl-2 pr-2 pt-1">
          <div className="border-b border-[#d4cab7] pb-0.5 text-[3.6px] font-bold">Employment</div>
          {[["Apr 2016 - Present", "Social Worker", "Brighter Days Youth Services Kenya, Nairobi"], ["May 2011 - Mar 2016", "Community Support Worker", "Nairobi City County Government, Nairobi"]].map(([d, r, c]) => (
            <div key={r} className="mt-1 flex gap-1.5"><div className="w-[25%] shrink-0 text-[2.6px] font-bold">{d}</div><div><div className="text-[2.8px] font-bold">{r}</div><div className="text-[2.7px] text-[#aa956f]">{c}</div><div className="text-[2.6px]">• Collaborating with local services in Nairobi</div><div className="text-[2.6px]">• Building relationships with young people</div></div></div>
          ))}
          <div className="mt-1.5 border-b border-[#d4cab7] pb-0.5 text-[3.6px] font-bold">Education</div>
          <div className="mt-0.5 flex gap-1.5"><div className="w-[25%] text-[2.6px] font-bold">Sep 2007 - Jul 2010</div><div><div className="text-[2.8px] font-bold">BA (Hons) Social Work</div><div className="text-[2.7px] text-[#aa956f]">University of Nairobi, Nairobi</div></div></div>
          <div className="mt-1.5 border-b border-[#d4cab7] pb-0.5 text-[3.6px] font-bold">Certificates</div>
          <div className="mt-0.5 flex gap-1.5"><div className="w-[25%] text-[2.6px] font-bold">Jul 2019</div><div className="text-[2.6px] font-bold">Level 3 Safeguarding Adults and Children</div></div>
          <div className="mt-1.5 border-b border-[#d4cab7] pb-0.5 text-[3.6px] font-bold">Courses</div>
          <div className="mt-0.5 space-y-[1px]"><div className="flex gap-1.5"><div className="w-[25%] text-[2.6px] font-bold">Aug 2022</div><div className="text-[2.6px] font-bold">First Aid Training</div></div><div className="flex gap-1.5"><div className="w-[25%] text-[2.6px] font-bold">Feb 2018</div><div className="text-[2.6px] font-bold">Risk Assessment Training</div></div></div>
        </div>
      </div>
    </div>
  ),

  "Chrono Timeline CV": () => (
    <div className={`${SHELL} text-[3.1px] leading-[1.25]`}>
      <div className="bg-[#f5f5f5] px-2 pb-1.5 pt-2">
        <div className="text-[5px] font-bold text-[#3e94e4]">Darren Kiprono Kirui</div>
        <div className="mt-0.5 text-[2.7px]">darren.kirui@email.com · +254 722 636 836 · 21 Bridge Street, Westlands, Nairobi</div>
        <div className="text-[2.7px]">dkirui.co.ke</div>
        <div className="mt-1 text-[2.7px]">A dedicated software engineer with experience at the cutting edge of developing cloud-based SaaS applications. A creative yet methodical thinker who thrives under pressure and enjoys a competitive team environment.</div>
      </div>
      <div className="relative px-2 pt-1.5">
        <div className="absolute bottom-0 left-[31%] top-0 w-[0.5px] bg-gray-300" />
        {[ ["Employment", [["May 2020 - Present", "Software Engineer", "Purple Oak Web Design Kenya, Nairobi"], ["Nov 2017 - May 2020", "Junior UX Developer", "Elemental Web Services, Nairobi"]]], ["Education", [["Sep 2016 - Sep 2017", "MSc Software Engineering with Cloud Computing", "University of Nairobi"], ["Sep 2012 - Jul 2015", "BSc Computer Science", "JKUAT"]]] ].map(([title, rows]) => (
          <div key={title as string} className="mb-1.5">
            <div className="grid grid-cols-[31%_69%]"><div className="text-[3.4px] font-bold text-[#3e94e4]">{title as string}</div><div /></div>
            {(rows as string[][]).map(([d, r, c]) => (
              <div key={r} className="grid grid-cols-[31%_69%]"><div className="pr-1 text-[2.6px] font-bold">{d}</div><div className="relative pl-1.5"><span className="absolute -left-[2px] top-[2px] h-[3px] w-[3px] bg-[#3e94e4]" /><div className="text-[2.8px] font-bold">{r}</div><div className="text-[2.7px] font-bold text-[#3e94e4]">{c}</div><div className="text-[2.6px]">• Creating cloud-based SaaS applications</div><div className="text-[2.6px]">• Designing, developing, testing and maintaining applications</div></div></div>
            ))}
          </div>
        ))}
        <div className="grid grid-cols-[31%_69%]"><div className="text-[3.4px] font-bold text-[#3e94e4]">Skills</div><div className="grid grid-cols-2 gap-1 pl-1.5">{[ ["Cloud-based back-end development", 10], ["Agile frameworks", 10], ["Python, Javascript and HTML", 10], ["Debugging and fixing code", 8] ].map(([s, n]) => (<div key={s as string}><div className="text-[2.6px] font-bold">{s}</div><div className="mt-[1px] h-[1.5px] w-full bg-gray-100"><div className="h-full bg-[#3e94e4]" style={{ width: `${((n as number) / 10) * 100}%` }} /></div></div>))}</div></div>
      </div>
    </div>
  ),

  "Simple Minimal CV": () => (
    <div className={`${SHELL} px-[6%] pt-[5%] text-[3.1px] leading-[1.28]`}>
      <div className="mb-2 text-center text-[5px] font-bold">Resume</div>
      <div className="mb-1 border-b border-gray-300 pb-0.5 text-[3.8px] font-bold">Personal details</div>
      <div className="space-y-[3px] text-[2.7px]">
        {[["Name", "Jen Wanjiku Kariuki"], ["Email address", "jen.kariuki@email.com"], ["Phone number", "+254 773 568 534"], ["Address", "10 Brookside Close, Westlands, Nairobi"], ["Driver's license", "Class B: Full"]].map(([l, v]) => (
          <div key={l} className="flex"><span className="w-[30%] font-bold">{l}</span><span>{v}</span></div>
        ))}
      </div>
      <div className="mb-1 mt-1.5 border-b border-gray-300 pb-0.5 text-[3.8px] font-bold">Profile</div>
      <div className="text-[2.7px]">I am a qualified teacher in English and Kiswahili, currently seeking a full-time teaching position at secondary school level or above. During my probation year, I helped Form 4 pupils achieve record KCSE grades in English through extra-curricular activities.</div>
      <div className="mb-1 mt-1.5 border-b border-gray-300 pb-0.5 text-[3.8px] font-bold">Employment</div>
      {[["Sep 2009 - Jun 2010", "Probation Teacher (TSC Registered): English and Kiswahili Teacher", "Ruaraka Secondary School, Nairobi"], ["Jan 2009 - May 2009", "PGCE Placement: English", "Moi Girls High School, Nairobi"], ["Sep 2008 - Dec 2009", "PGCE Placement: Kiswahili", "Kenya High School, Nairobi"], ["Sep 2007 - Jun 2008", "English Language Assistant", "The British Council, Dar es Salaam"], ["Sep 2006 - Jun 2007", "Kiswahili Language Assistant", "The British Council, Arusha"]].map(([d, r, c]) => (
        <div key={r} className="mb-1">
          <div className="text-[2.7px] font-bold">{d} {r}</div>
          <div className="pl-[28%] text-[2.7px] font-bold">{c}</div>
          <div className="pl-[28%] text-[2.6px]">• Supervised Form 3 pupils on a 2-day exchange trip to Mombasa, Kenya.</div>
        </div>
      ))}
    </div>
  ),
};
