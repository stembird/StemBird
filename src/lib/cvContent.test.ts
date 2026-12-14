import assert from 'node:assert/strict';
import { normalizeCVContent, toTemplateProps } from './cvContent';

{
  const normalized = normalizeCVContent({
    personal: { name: 'Jane Wanjiku', summary: 'Operations lead in Nairobi.' },
    experience: [
      {
        role: 'Operations Officer',
        company: 'ABC Ltd',
        startDate: 'Jan 2021',
        current: true,
        responsibilities: ['Ran daily dispatch'],
      },
    ],
    education: [{ degree: 'BCom', institution: 'UoN', dates: '2014 – 2018' }],
    skills: ['Excel', 'Reporting'],
    publications: ['A paper'],
  });

  assert.equal(normalized.personal.name, 'Jane Wanjiku');
  assert.equal(normalized.personal.profile, 'Operations lead in Nairobi.');
  assert.equal(normalized.personal.summary, 'Operations lead in Nairobi.');
  assert.equal(normalized.experience[0].jobTitle, 'Operations Officer');
  assert.equal(normalized.experience[0].dates, 'Jan 2021 – Present');
  assert.deepEqual(normalized.experience[0].details, ['Ran daily dispatch']);
  assert.deepEqual(normalized.publications, ['A paper']);
}

{
  const props = toTemplateProps({
    personal: { name: 'Jane', profile: 'Hello', title: 'Analyst', phone: '1', email: 'a@b.c', location: 'Nairobi' },
    skills: ['SQL'],
    experience: [{ jobTitle: 'Analyst', company: 'KCB', dates: '2020 – 2022', details: ['Built reports'] }],
    education: [{ degree: 'BSc', institution: 'KU', dates: '2016 – 2020' }],
  });

  assert.equal(props.name, 'Jane');
  assert.equal(props.summary, 'Hello');
  assert.equal(props.experience[0].role, 'Analyst');
  assert.equal(props.experience[0].jobTitle, 'Analyst');
  assert.deepEqual(props.experience[0].responsibilities, ['Built reports']);
  assert.equal(props.internships[0].role, 'Analyst');
}

{
  const rated = toTemplateProps({
    personal: { name: 'Wanjiku Njeri Kamau' },
    skills: ['JavaScript', 'SQL'],
    skillRatings: [{ name: 'JavaScript', level: 12 }, { name: 'SQL', level: '7' }],
    experience: [],
    education: [{ degree: 'BSc', institution: 'DeKUT', dates: '2012 – 2015', details: ['Best project award'] }],
  });

  assert.deepEqual(rated.skillRatings, [
    { name: 'JavaScript', level: 10, max: 10 },
    { name: 'SQL', level: 7, max: 10 },
  ]);
  assert.deepEqual(rated.education[0].details, ['Best project award']);
}

{
  const extended = toTemplateProps({
    personal: { name: 'Brian Kiprono Mutai', license: 'Full Kenyan driving licence' },
    skills: [],
    experience: [],
    education: [],
    skillRatings: [{ name: 'Financial statements', level: 8, max: 10, group: 'Accounting skills' }],
    languageRatings: [{ name: 'French', level: 4, max: 5, label: 'Very good' }],
    hobbies: ['Hosting Meetup events'],
    affiliations: ['Member of PMI — Jan 2015 – Present'],
    courses: ['First Aid Training — Aug 2022'],
    volunteer: [{ role: 'Treasurer', company: 'Ligi Ndogo FC', dates: 'Aug 2019 – Present', responsibilities: ['Managed finances'] }],
  });

  assert.equal(extended.license, 'Full Kenyan driving licence');
  assert.deepEqual(extended.skillRatings, [{ name: 'Financial statements', level: 8, max: 10, group: 'Accounting skills' }]);
  assert.deepEqual(extended.languageRatings, [{ name: 'French', level: 4, max: 5, label: 'Very good' }]);
  assert.deepEqual(extended.hobbies, ['Hosting Meetup events']);
  assert.equal(extended.volunteer[0].role, 'Treasurer');
  assert.deepEqual(extended.courses, ['First Aid Training — Aug 2022']);
}

{
  const empty = normalizeCVContent(null);
  assert.deepEqual(empty.skills, []);
  assert.deepEqual(empty.experience, []);
  assert.equal(empty.personal.name, '');
}

{
  const props = toTemplateProps({
    personal: { name: 'Jane' },
    skills: [],
    experience: [],
    education: [{ degree: 'Diploma', institution: 'NITA', dates: '2022' }],
    internships: [{ role: 'Trainee', organization: 'Kenya Power', dates: '2024', details: ['Wired boards'] }],
    projects: [{ title: 'Street lights', client: 'County', year: '2023', description: 'LDR circuit' }],
    publications: [{ title: 'A paper', platform: 'Journal', year: '2024' }],
    design: { primaryColor: '#be123c', hiddenSections: ['publications'] },
  });

  assert.equal(props.design?.primaryColor, '#be123c');
  assert.deepEqual(props.publications, []);
  assert.equal(props.education[0].program, 'Diploma');
  assert.equal(props.attachment[0].organization, 'Kenya Power');
  assert.equal(props.projects[0].company, 'County');
  assert.equal(props.projects[0].dates, '2023');
}

{
  const hiddenInternships = toTemplateProps({
    personal: { name: 'Jane' },
    skills: [],
    experience: [],
    education: [],
    internships: [{ role: 'Trainee', company: 'Kenya Power', dates: '2024', details: ['Wired boards'] }],
    design: { hiddenSections: ['internships'] },
  });
  assert.deepEqual(hiddenInternships.internships, []);
  assert.deepEqual(hiddenInternships.attachment, []);
}

{
  const explicit = toTemplateProps({
    personal: { name: 'Jane' },
    skills: [],
    experience: [],
    education: [],
    additional: ['Languages: English (Fluent)'],
    languages: ['Swahili'],
  });
  assert.deepEqual(explicit.additional, ['Languages: English (Fluent)']);

  const derived = toTemplateProps({
    personal: { name: 'Jane', license: 'Driving licence' },
    skills: [],
    experience: [],
    education: [],
    languages: ['English', 'Swahili'],
    affiliations: ['Member of PMI'],
    hobbies: ['Running'],
  });
  assert.deepEqual(derived.additional, [
    'Languages: English, Swahili',
    'Member of PMI',
    'Running',
    'License: Driving licence',
  ]);
}

{
  const extra = toTemplateProps({
    personal: { name: 'Jane', institution: 'University of Nairobi', orcid: '0000-0002', researchgate: 'rgate' },
    skills: [],
    experience: [],
    education: [],
    referees: 'Available upon request',
    clients: ['Safaricom', 'KCB'],
    interests: ['Photography'],
    professionalMemberships: ['Design Society of Kenya'],
    openSource: ['Kenya Timezone Library'],
    technicalWriting: ['Building APIs with Node.js'],
    volunteerWork: ['Code Mentor – Moringa School'],
    clientTestimonials: ['Great work — CEO'],
    professionalAffiliations: ['Marketing Society of Kenya'],
  });

  assert.equal(extra.contact.institution, 'University of Nairobi');
  assert.equal(extra.contact.orcid, '0000-0002');
  assert.equal(extra.contact.researchgate, 'rgate');
  assert.equal(extra.referees, 'Available upon request');
  assert.deepEqual(extra.clients, ['Safaricom', 'KCB']);
  assert.deepEqual(extra.interests, ['Photography']);
  assert.deepEqual(extra.professionalMemberships, ['Design Society of Kenya']);
  assert.deepEqual(extra.openSource, ['Kenya Timezone Library']);
  assert.deepEqual(extra.technicalWriting, ['Building APIs with Node.js']);
  assert.deepEqual(extra.volunteerWork, ['Code Mentor – Moringa School']);
  assert.deepEqual(extra.clientTestimonials, ['Great work — CEO']);
  assert.deepEqual(extra.professionalAffiliations, ['Marketing Society of Kenya']);
}

console.log('cvContent.test.ts: ok');
