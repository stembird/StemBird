/**
 * Robustness checks for the mock content behind the CV gallery cards.
 * Run: npx tsx src/lib/cvTemplateDefaults.test.ts
 */

import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { getTemplateDefaultContent } from '../data/templateDefaultContent';
import { toTemplateProps } from './cvContent';

const FIRST_BATCH = [
  'Classic Professional',
  'Modern Professional',
  'Executive Leadership',
  'Graduate Starter CV',
  'Skills-Based (Functional)',
  'Internship / Industrial Attachment',
  'Creative Portfolio',
  'Digital Professional',
  'Personal Brand CV',
  'Academic / Research CV',
  'Technical / Engineering CV',
  'International / ATS Optimized CV',
];

const COLLECTION = [
  'Elegant Sidebar CV',
  'Professional Header CV',
  'Vertical Crimson CV',
  'Horizontal Azure CV',
  'Emerald Elegant CV',
  'Luxe Rose CV',
  'Metro Bold CV',
  'Modern Terracotta CV',
  'Classic Teal CV',
  'Casual Sand CV',
  'Chrono Timeline CV',
  'Simple Minimal CV',
];

function propsFor(name: string): any {
  return toTemplateProps(getTemplateDefaultContent(name), name);
}

for (const name of [...FIRST_BATCH, ...COLLECTION]) {
  const content = getTemplateDefaultContent(name);
  const props = propsFor(name);

  assert.ok(content.personal?.name?.trim(), `${name}: mock content has a name`);
  assert.ok(props.summary?.trim(), `${name}: mock content has a profile/summary`);

  // Every template should show enough substance to look like a full CV on a card.
  assert.ok(
    props.experience.length >= 1 || props.internships.length >= 1,
    `${name}: at least one work-history entry`,
  );

  const arrays = Object.values(props).filter(Array.isArray) as unknown[][];
  const filledSections = arrays.filter((list) => list.length > 0).length;
  const totalItems = arrays.reduce((total, list) => total + list.length, 0);
  assert.ok(
    filledSections >= 4 && totalItems >= 10,
    `${name}: mock content is rich (${filledSections} filled sections, ${totalItems} items)`,
  );

  // Local photos only (no external avatar hosts that fail offline / in PWAs).
  const photo = props.photoUrl as string;
  if (photo) {
    assert.ok(photo.startsWith('/'), `${name}: mock photo is a local asset, got ${photo}`);
    assert.ok(
      existsSync(join(process.cwd(), 'public', photo.replace(/^\//, ''))),
      `${name}: mock photo file exists (${photo})`,
    );
  }
}

for (const name of FIRST_BATCH) {
  const props = propsFor(name);
  assert.ok(props.photoUrl, `${name}: gallery mock has a local portrait photo`);
  assert.ok(
    props.experience.length >= 2 || props.internships.length >= 2,
    `${name}: at least two roles/internships in the gallery mock`,
  );
  assert.ok(props.education.length >= 1, `${name}: at least one education entry`);
}

// Template-specific sections should be populated with real mock data too.
{
  const classic = propsFor('Classic Professional');
  assert.ok(classic.referees, 'Classic Professional: referees text');
  const modern = propsFor('Modern Professional');
  assert.ok(modern.referees, 'Modern Professional: referees text');
  assert.ok(modern.tools.length > 0 && modern.languages.length > 0, 'Modern Professional: tools + languages');
}

{
  const executive = propsFor('Executive Leadership');
  assert.ok(executive.boardMemberships.length > 0, 'Executive Leadership: board memberships');
  assert.ok(executive.strategicInitiatives.length > 0, 'Executive Leadership: strategic initiatives');
}

{
  const graduate = propsFor('Graduate Starter CV');
  assert.ok(graduate.internships.length >= 2, 'Graduate Starter CV: at least two internships');
  assert.ok(graduate.projects.length > 0, 'Graduate Starter CV: academic projects');
  assert.ok(graduate.activities.length > 0, 'Graduate Starter CV: activities');
}

{
  const functional = propsFor('Skills-Based (Functional)');
  assert.ok(functional.skillCategories.length >= 2, 'Functional: skill categories');
}

{
  const internship = propsFor('Internship / Industrial Attachment');
  assert.ok(internship.attachment.length >= 2, 'Internship: at least two attachment roles');
  assert.ok(internship.projects.length > 0, 'Internship: academic projects');
  assert.ok(internship.activities.length > 0, 'Internship: activities');
}

{
  const creative = propsFor('Creative Portfolio');
  assert.ok(creative.projects.length > 0, 'Creative Portfolio: projects');
  assert.ok(creative.clients.length > 0, 'Creative Portfolio: notable clients');
  assert.ok(creative.interests.length > 0, 'Creative Portfolio: interests');
  assert.ok(creative.professionalMemberships.length > 0, 'Creative Portfolio: memberships');
  assert.ok(creative.awards.length > 0, 'Creative Portfolio: awards');
}

{
  const digital = propsFor('Digital Professional');
  assert.ok(digital.projects.length > 0, 'Digital Professional: projects');
  assert.ok(digital.openSource.length > 0, 'Digital Professional: open source');
  assert.ok(digital.technicalWriting.length > 0, 'Digital Professional: technical writing');
  assert.ok(digital.volunteerWork.length > 0, 'Digital Professional: volunteer work');
  assert.ok(digital.techStack.length > 0 && digital.tools.length > 0, 'Digital Professional: tech stack + tools');
}

{
  const brand = propsFor('Personal Brand CV');
  assert.ok(brand.social.length > 0, 'Personal Brand: online presence');
  assert.ok(brand.speaking.length > 0, 'Personal Brand: speaking');
  assert.ok(brand.mediaFeatures.length > 0, 'Personal Brand: media features');
  assert.ok(brand.publications.length > 0, 'Personal Brand: publications');
  assert.ok(brand.clientTestimonials.length > 0, 'Personal Brand: testimonials');
  assert.ok(brand.professionalAffiliations.length > 0, 'Personal Brand: affiliations');
}

{
  const academic = propsFor('Academic / Research CV');
  assert.ok(academic.researchInterests.length > 0, 'Academic: research interests');
  assert.ok(academic.publications.length > 0, 'Academic: publications');
  assert.ok(academic.conferences.length > 0, 'Academic: conferences');
  assert.ok(academic.grants.length > 0, 'Academic: grants');
  assert.ok(academic.awards.length > 0, 'Academic: awards');
  assert.equal(academic.contact.institution, 'University of Nairobi', 'Academic: institution');
  assert.ok(academic.contact.orcid, 'Academic: ORCID');
  assert.ok(academic.education[0]?.thesis, 'Academic: thesis line');
}

{
  const technical = propsFor('Technical / Engineering CV');
  assert.ok(technical.projects.length > 0, 'Technical: projects');
  assert.ok(technical.tools.length > 0, 'Technical: tools');
}

{
  const ats = propsFor('International / ATS Optimized CV');
  assert.ok(ats.additional.length >= 3, 'ATS: additional information');
  assert.ok(ats.experience.length >= 3, 'ATS: three roles');
}

console.log('cvTemplateDefaults.test.ts: all assertions passed');
