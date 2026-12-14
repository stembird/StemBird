import React from "react";

const SHELL = "w-full aspect-[3/4] bg-white border border-gray-200 rounded overflow-hidden shadow-sm";

export const collectionPreviewsA: Record<string, () => React.ReactNode> = {
  "Professional Header CV": () => (
    <div className={`${SHELL} text-[3.4px] leading-[1.25]`}>
      <div className="flex h-[22%] bg-[#303846] text-white">
        <img src="https://randomuser.me/api/portraits/men/32.jpg" className="h-full w-[21%] object-cover" alt="" />
        <div className="pl-2 pt-2">
          <div className="text-[5px]">BRIAN KIPRONO MUTAI</div>
          <div className="mt-1 text-[2.8px] text-[#c4c7cc]">brian.mutai@email.com · +254 722 814 590 · Westlands, Nairobi</div>
        </div>
      </div>
      <div className="flex gap-2 px-2 py-1.5">
        <div className="w-[62%]">
          <div className="border-b border-gray-200 pb-[1px] text-[3.8px] text-[#303846]">Summary</div>
          <div className="mt-0.5 text-[2.9px]">A dedicated, professional chartered accountant with seven years of experience in a wide range of accounting activities. Confident working with high-profile business and personal clients.</div>
          <div className="mt-1.5 border-b border-gray-200 pb-[1px] text-[3.8px] text-[#303846]">Employment</div>
          <div className="mt-0.5 flex justify-between text-[3px] font-bold"><span>Accountant</span><span>May 2021 - Present</span></div>
          <div className="text-[2.9px] text-gray-500">Savannah Finance Ltd, Westlands, Nairobi</div>
          <div className="text-[2.7px]">- Preparing and filing tax returns for at least 30 high-net-worth individuals</div>
          <div className="text-[2.7px]">- Providing financial and investment advice to clients</div>
          <div className="mt-1 flex justify-between text-[3px] font-bold"><span>Trainee Accountant</span><span>Nov 2016 - May 2021</span></div>
          <div className="text-[2.9px] text-gray-500">Mwananchi Audit & Advisory, Nakuru</div>
          <div className="mt-1.5 border-b border-gray-200 pb-[1px] text-[3.8px] text-[#303846]">Education</div>
          <div className="text-[2.8px] font-bold">ACCA Certification</div>
          <div className="text-[2.8px] font-bold">BSc Accounting and Finance</div>
        </div>
        <div className="flex-1 border-l border-gray-200 pl-1.5">
          <div className="text-[3.8px] text-[#303846]">Accounting skills</div>
          {["Personal tax returns", "Invoice management", "Financial statements", "QuickBooks & Xero"].map((s, i) => (
            <div key={s} className="mt-1">
              <div className="text-[2.7px]">{s}</div>
              <div className="mt-[1px] h-[1.5px] w-full bg-[#eaebec]"><div className="h-full bg-[#303846]" style={{ width: i < 2 ? "100%" : "80%" }} /></div>
            </div>
          ))}
          <div className="mt-1.5 text-[3.8px] text-[#303846]">Business skills</div>
          {["Communication", "Problem-solving", "Teamwork"].map((s, i) => (
            <div key={s} className="mt-1">
              <div className="text-[2.7px]">{s}</div>
              <div className="mt-[1px] h-[1.5px] w-full bg-[#eaebec]"><div className="h-full bg-[#303846]" style={{ width: i === 0 ? "100%" : "80%" }} /></div>
            </div>
          ))}
          <div className="mt-1.5 text-[3.8px] text-[#303846]">Languages</div>
          {["French", "German"].map((s, i) => (
            <div key={s} className="mt-1">
              <div className="text-[2.7px]">{s}</div>
              <div className="mt-[1px] h-[1.5px] w-full bg-[#eaebec]"><div className="h-full bg-[#303846]" style={{ width: i === 0 ? "80%" : "60%" }} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),

  "Vertical Crimson CV": () => (
    <div className={`${SHELL} flex text-[3.1px] leading-[1.25]`}>
      <div className="w-[5%] shrink-0 bg-[#990b06]" />
      <div className="w-[33%] shrink-0 bg-[#faf3f3] p-1.5">
        <div className="border-b border-gray-300 pb-0.5 text-[3.9px] text-[#990b06]">Personal details</div>
        <div className="mt-1 space-y-[3px] text-[2.8px]">
          <div>Stephen Kariuki Njoroge</div>
          <div>stephen.njoroge@email.com</div>
          <div>+254 722 547 778</div>
          <div>134 Ngong Road, Nairobi</div>
        </div>
        <div className="mt-1.5 border-b border-gray-300 pb-0.5 text-[3.9px] text-[#990b06]">Languages</div>
        <div className="mt-1 space-y-[2px] text-[2.7px]">
          {["English", "Swahili", "French"].map((l, i) => (
            <div key={l} className="flex items-center justify-between"><span>{l}</span><span className="flex gap-[1px]">{[0,1,2,3,4].map((d) => <span key={d} className={`h-[2px] w-[2px] rounded-full ${d < (i < 2 ? 5 : 3) ? "bg-[#990b06]" : "bg-[#cc8582]"}`} />)}</span></div>
          ))}
        </div>
        <div className="mt-1.5 border-b border-gray-300 pb-0.5 text-[3.9px] text-[#990b06]">Skills</div>
        <div className="mt-1 space-y-[2px] text-[2.7px]">
          <div>▪ Methodologies: PRINCE2, Waterfall</div>
          <div>▪ Software: JIRA, Confluence</div>
          <div>▪ Cost control: Avoided budget overspend</div>
          <div>▪ Time management: Prioritising tasks</div>
        </div>
        <div className="mt-1.5 border-b border-gray-300 pb-0.5 text-[3.9px] text-[#990b06]">Hobbies</div>
        <div className="mt-1 text-[2.7px]">▪ Hosting Meetup events for expats</div>
      </div>
      <div className="min-w-0 flex-1 p-1.5">
        <div className="text-[4.6px] font-bold text-[#990b06]">Stephen Kariuki Njoroge</div>
        <div className="mt-0.5 text-[2.6px]">Project Manager with PRINCE2 Qualifications and + 10 Years of Experience</div>
        <div className="mt-1 text-[3.4px] text-[#990b06]">Project Manager</div>
        <div className="mt-0.5 text-[2.7px]">I am a detail-oriented project manager, with a PRINCE2 qualification and more than 10 years of experience in the construction industry. My experience ranges from leading housing developments in Nairobi to major rail projects.</div>
        <div className="mt-1.5 border-b border-gray-300 pb-0.5 text-[3.6px] text-[#990b06]">Employment</div>
        {[["Construction Project Manager", "Aug 2017 - Sep 2021", "Skale Care Homes Kenya, Nairobi"], ["Rail Project Manager", "Sep 2012 - Jul 2017", "Rift Valley Railways, Nairobi"]].map(([role, dates, company]) => (
          <div key={role} className="mt-1">
            <div className="flex justify-between text-[2.8px] font-bold"><span>{role}</span><span className="text-[#990b06]">{dates}</span></div>
            <div className="text-[2.7px] text-[#990b06]">{company}</div>
            <div className="text-[2.6px]">• Managed and delivered a project to build 5 care homes across Nairobi</div>
            <div className="text-[2.6px]">• Oversaw construction and installation of housing foundations</div>
          </div>
        ))}
        <div className="mt-1.5 border-b border-gray-300 pb-0.5 text-[3.6px] text-[#990b06]">Education</div>
        <div className="mt-1 text-[2.8px] font-bold">MSc Supply Chain Management: Distinction</div>
        <div className="text-[2.7px] text-[#990b06]">University of Nairobi, Nairobi</div>
      </div>
    </div>
  ),

  "Horizontal Azure CV": () => (
    <div className={`${SHELL} flex flex-col text-[3.1px] leading-[1.25]`}>
      <div className="h-[4%] bg-[#2f71a0]" />
      <div className="flex-1 px-2 pt-2">
        <div className="text-[5px] font-bold text-[#2f71a0]">Annie Achieng Otieno</div>
        <div className="mt-1 border-b border-gray-200" />
        <div className="mt-1.5 flex gap-2">
          <div className="w-[32%] bg-[#f5f8fa] p-1">
            <img src="https://randomuser.me/api/portraits/women/44.jpg" className="mb-1 h-[80%] w-full object-cover" alt="" />
            <div className="border-b border-gray-300 pb-0.5 text-[3.6px] font-bold text-[#2f71a0]">Personal details</div>
            <div className="mt-1 space-y-[1.5px] text-[2.6px]">
              <div className="font-bold">Name</div><div>Annie Achieng Otieno</div>
              <div className="font-bold">Email address</div><div>annie.otieno@email.com</div>
              <div className="font-bold">Phone number</div><div>+254 722 379 512</div>
              <div className="font-bold">Address</div><div>Westlands, Nairobi</div>
              <div className="font-bold">Driver's license</div><div>Full Kenyan driving licence</div>
            </div>
            <div className="mt-1 border-b border-gray-300 pb-0.5 text-[3.6px] font-bold text-[#2f71a0]">Skills</div>
            <div className="mt-0.5 space-y-[1px] text-[2.6px]"><div>MS Office (Word, Excel, Outlook)</div><div>Multi-line telephone systems</div><div>Customer service</div><div>Bookkeeping</div></div>
          </div>
          <div className="min-w-0 flex-1">
            <div className="border-b border-gray-200 pb-0.5 text-[3.8px] font-bold text-[#2f71a0]">Summary</div>
            <div className="mt-0.5 text-[2.7px]">A hard-working and dedicated administrative professional with excellent interpersonal skills. Experienced in both an office environment and customer-facing roles.</div>
            <div className="mt-1.5 border-b border-gray-200 pb-0.5 text-[3.8px] font-bold text-[#2f71a0]">Employment</div>
            <div className="mt-0.5 flex justify-between text-[2.8px] font-bold"><span>Administrative Assistant</span><span className="text-[#2f71a0]">Apr 2021 - Present</span></div>
            <div className="text-[2.7px] text-[#2f71a0]">Forward Recruitment East Africa Ltd, Westlands</div>
            <div className="text-[2.6px]">• Supported a team of 12 recruiters with administrative tasks</div>
            <div className="text-[2.6px]">• Managed an office supplies budget of KES 250,000</div>
            <div className="text-[2.6px]">• Improved response time to website and email enquiries by 15%</div>
            <div className="mt-1 flex justify-between text-[2.8px] font-bold"><span>Part-time Sales Coordinator</span><span className="text-[#2f71a0]">Mar 2018 - Mar 2020</span></div>
            <div className="text-[2.7px] text-[#2f71a0]">Great Outdoors Garden Centre Ltd, Karen</div>
            <div className="mt-1.5 border-b border-gray-200 pb-0.5 text-[3.8px] font-bold text-[#2f71a0]">Languages</div>
            {["English", "Swahili"].map((l, i) => (
              <div key={l} className="mt-1 flex items-center justify-between"><span className="text-[2.7px]">{l}</span><span className="flex gap-[1px]">{[0,1,2,3,4,5,6,7,8,9].map((d) => <span key={d} className={`h-[2px] w-[2px] rounded-full ${d < (i === 0 ? 10 : 8) ? "bg-[#2f71a0]" : "bg-[#97b8cf]"}`} />)}</span></div>
            ))}
          </div>
        </div>
      </div>
      <div className="h-[4%] bg-[#2f71a0]" />
    </div>
  ),

  "Emerald Elegant CV": () => (
    <div className={`${SHELL} relative flex text-[3.1px] leading-[1.25]`}>
      <div className="absolute left-[6%] top-[6%] z-10 h-[26%] w-[88%] bg-[#a8bfa0] px-2 pt-2 text-white">
        <div className="text-[5.2px] font-bold">CAROLINE WAMBUI KIMANI</div>
        <div className="mt-0.5 text-[2.8px] font-bold">Customer-Focused Retail Assistant</div>
        <div className="mt-1 text-[2.5px]">caroline.kimani@email.com · +254 722 778 566 · Westlands, Nairobi</div>
      </div>
      <div className="w-[34%] shrink-0 bg-[#31473c] px-1.5 pb-2 pt-[38%] text-white">
        <div className="text-[3.2px] tracking-widest text-[#9aa39e]">LANGUAGES</div>
        <div className="mt-1 flex gap-1"><span className="bg-[#a8bfa0] px-1 py-[1px]">English</span><span className="bg-[#a8bfa0] px-1 py-[1px]">Swahili</span></div>
        <div className="mt-2 text-[3.2px] tracking-widest text-[#9aa39e]">QUALITIES</div>
        <div className="mt-1 space-y-[2px] text-[2.6px]">
          <div>▪ Communication: Explaining products to customers</div>
          <div>▪ Attention to detail: Processing transactions correctly</div>
          <div>▪ Mathematical: Managing cash and approving credit</div>
          <div>▪ Sales: Upselling accessories to generate KES 65,000</div>
          <div>▪ Technical: Operating cash registers and Shopify</div>
        </div>
      </div>
      <div className="min-w-0 flex-1 px-1.5 pt-[36%]">
        <div className="inline-block bg-[#a8bfa0] px-1 py-[1px] text-[2.8px] text-white">PROFILE</div>
        <div className="mt-1 text-[2.7px]">I am a customer-focused retail assistant with 4 years of retail experience in Nairobi. I am able to rapidly acquire product knowledge to offer advice tailored to customers' needs.</div>
        <div className="mt-1.5 inline-block bg-[#a8bfa0] px-1 py-[1px] text-[2.8px] text-white">EMPLOYMENT</div>
        <div className="mt-1 text-[2.8px] font-bold">Fashion Sales Assistant <span className="float-right">Present</span></div>
        <div className="text-[2.7px] text-gray-500">Sokoni Fashion House, Nairobi</div>
        <div className="text-[2.6px]">• Recipient of Sales Associate of the Year</div>
        <div className="text-[2.6px]">• Developing knowledge of current sales promotions</div>
        <div className="mt-1 text-[2.8px] font-bold">Sales Associate <span className="float-right">Aug 2017 - Dec 2019</span></div>
        <div className="text-[2.7px] text-gray-500">Textbook Centre, Nairobi</div>
        <div className="mt-1.5 inline-block bg-[#a8bfa0] px-1 py-[1px] text-[2.8px] text-white">EDUCATION</div>
        <div className="mt-1 text-[2.8px] font-bold">BTEC Level 3 Certificate in Retail Knowledge</div>
        <div className="text-[2.7px] text-gray-500">Kenya Institute of Management, Nairobi</div>
      </div>
    </div>
  ),

  "Luxe Rose CV": () => (
    <div className={`${SHELL} text-[3.1px] leading-[1.25]`}>
      <div className="relative h-[12%]">
        <div className="absolute left-[7%] top-0 flex h-[10%] w-[13%] items-end justify-center bg-[#aa6f7c] pb-[2px] text-[2.8px] text-white">Resume</div>
        <div className="absolute left-[32%] top-[55%] text-[5.2px] text-[#aa6f7c]">Anthony Omondi Odhiambo</div>
      </div>
      <div className="px-[7%]">
        <div className="border-b border-gray-300 pb-0.5 text-[3.8px]">Personal details</div>
        <div className="mt-1 space-y-[3px] text-[2.7px]">
          {[["Name", "Anthony Omondi Odhiambo"], ["Email address", "anthony.odhiambo@email.com"], ["Phone number", "+254 788 665 612"], ["Address", "406 Rhapta Road, Westlands, Nairobi"], ["Driver's license", "Full Kenyan driving licence"]].map(([l, v]) => (
            <div key={l} className="flex"><span className="w-[28%] shrink-0 font-bold text-[#aa6f7c]">{l}</span><span>{v}</span></div>
          ))}
        </div>
        <div className="mt-1.5 border-b border-gray-300 pb-0.5 text-[3.8px]">Profile</div>
        <div className="mt-0.5 text-[2.7px]">An enthusiastic undergraduate with an enquiring and analytical mindset. Experience working in a research environment for a major national agency, interviewing the public with patience and sensitivity.</div>
        <div className="mt-1.5 border-b border-gray-300 pb-0.5 text-[3.8px]">Skills</div>
        <div className="mt-0.5 grid grid-cols-2 gap-x-2 gap-y-[2px] text-[2.6px]">
          {[["Quantitative research methods", "Excellent"], ["Research analysis", "Very good"], ["Qualitative research methods", "Very good"], ["Questionnaire design", "Very good"]].map(([l, v]) => (
            <div key={l} className="flex"><span className="w-[62%] font-bold text-[#aa6f7c]">{l}</span><span>{v}</span></div>
          ))}
        </div>
        <div className="mt-1.5 border-b border-gray-300 pb-0.5 text-[3.8px]">Education</div>
        <div className="mt-0.5 flex gap-2 text-[2.7px]"><span className="w-[26%] font-bold text-[#aa6f7c]">Sep 2021 - Present</span><div><div className="font-bold">BA (Hons) Social Research (predicted 2:1)</div><div className="font-bold">University of Nairobi</div><div>• Studying a range of quantitative and qualitative research methods</div><div>• Elected officer at the University of Nairobi Students' Association</div></div></div>
        <div className="mt-1.5 border-b border-gray-300 pb-0.5 text-[3.8px]">Employment</div>
        <div className="mt-0.5 flex gap-2 text-[2.7px]"><span className="w-[26%] font-bold text-[#aa6f7c]">Mar 2022 - Present</span><div><div className="font-bold">Market Research Interviewer</div><div className="font-bold">Targeted Research Africa, Nairobi</div><div>• Conducting telephone interviews on major national social surveys</div><div>• Operating a computer call management system</div></div></div>
      </div>
    </div>
  ),

  "Metro Bold CV": () => (
    <div className={`${SHELL} px-[6%] pt-[7%] text-[3.1px] leading-[1.28]`}>
      <div className="text-[6px] font-bold">SAM MWANGI KARANJA</div>
      <div className="mt-1 text-[3px] font-bold">Customer Service Rep with 98% Customer Satisfaction Rate</div>
      <div className="my-1.5 h-[2px] w-full bg-black" />
      <div className="mb-1 inline-block bg-black px-1 py-[1px] text-[3px] text-white">PERSONAL DETAILS</div>
      <div className="space-y-[1px] text-[2.7px]"><div>29 Bentley Close, Westlands, Nairobi</div><div>sam.karanja@email.com, +254 722 578 332</div></div>
      <div className="mb-1 mt-1.5 inline-block bg-black px-1 py-[1px] text-[3px] text-white">PROFILE</div>
      <div className="text-[2.7px]">I am a Customer Service Representative with over 2 years of experience in retail environments, including sales, tech support, and customer care. I am adept in customer care software, conflict resolution and quickly developing product knowledge.</div>
      <div className="mb-1 mt-1.5 inline-block bg-black px-1 py-[1px] text-[3px] text-white">EMPLOYMENT</div>
      {[["Customer Service Associate", "Jan 2019 - Present", "Hemsley Financial Services Kenya, Nairobi"], ["Customer Service Agent", "Sep 2016 - Dec 2018", "Naivas Supermarket, Nairobi"]].map(([role, dates, company]) => (
        <div key={role} className="mt-1">
          <div className="flex justify-between text-[2.8px] font-bold"><span>{role}</span><span>{dates}</span></div>
          <div className="text-[2.7px]">{company}</div>
          <div className="text-[2.6px]">• Answered 80+ incoming calls per day and consistently met targets</div>
          <div className="text-[2.6px]">• Delivered high-quality customer service, winning compliments</div>
        </div>
      ))}
      <div className="mb-1 mt-1.5 inline-block bg-black px-1 py-[1px] text-[3px] text-white">EDUCATION</div>
      <div className="flex justify-between text-[2.8px] font-bold"><span>Diploma in Customer Service: Level 2</span><span>Jul 2015 - Aug 2016</span></div>
      <div className="text-[2.7px]">Kenya Institute of Management, Nairobi</div>
      <div className="mb-1 mt-1.5 inline-block bg-black px-1 py-[1px] text-[3px] text-white">SKILLS</div>
      <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[2.6px]"><div><b>Interpersonal:</b> Making customers feel comfortable</div><div><b>Conflict resolution:</b> Calming agitated customers</div><div><b>Accounting:</b> Processing 80 daily transactions</div><div><b>Product knowledge:</b> Developed comprehensive knowledge</div></div>
    </div>
  ),
};
