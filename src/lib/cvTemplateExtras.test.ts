import assert from 'node:assert/strict';
import { getTemplateDefaultContent } from '../data/templateDefaultContent';
import { extraFieldKeys, extraFieldsForTemplate } from './cvTemplateExtras';

{
  const academic = extraFieldKeys('Academic / Research CV');
  assert.deepEqual(academic, ['researchInterests', 'publications', 'conferences', 'grants']);
}

{
  const functional = extraFieldsForTemplate('Skills-Based (Functional)');
  assert.equal(functional[0].kind, 'skillCategories');
}

{
  assert.ok(extraFieldKeys('Creative Portfolio').includes('projects'));
  assert.ok(extraFieldKeys('Executive Leadership').includes('boardMemberships'));
  assert.ok(extraFieldKeys('Graduate Starter CV').includes('activities'));
  assert.ok(extraFieldKeys('Internship / Industrial Attachment').includes('internships'));
  assert.ok(extraFieldKeys('Personal Brand CV').includes('speaking'));
  assert.ok(extraFieldKeys('Technical / Engineering CV').includes('projects'));
  assert.deepEqual(extraFieldKeys('Elegant Sidebar CV'), ['skillRatings']);
  assert.deepEqual(extraFieldKeys('Classic Professional'), []);
  assert.deepEqual(extraFieldKeys(undefined), []);
}

{
  const academic = getTemplateDefaultContent('Academic / Research CV') as unknown as Record<string, unknown>;
  const personal = academic.personal as { name?: string };
  assert.equal(personal.name, 'Dr. Daniel Mwangi Njoroge');
  assert.ok(Array.isArray(academic.publications) && (academic.publications as unknown[]).length > 0);

  const technical = getTemplateDefaultContent('Technical / Engineering CV') as unknown as Record<string, unknown>;
  assert.ok(Array.isArray(technical.projects) && (technical.projects as unknown[]).length > 0);

  const elegant = getTemplateDefaultContent('Elegant Sidebar CV') as unknown as Record<string, unknown>;
  const elegantPersonal = elegant.personal as { name?: string; phone?: string };
  assert.equal(elegantPersonal.name, 'Wanjiku Njeri Kamau');
  assert.equal(elegantPersonal.phone, '+254 712 456 789');
  assert.ok(Array.isArray(elegant.skillRatings) && (elegant.skillRatings as unknown[]).length > 0);

  const professional = getTemplateDefaultContent('Professional Header CV') as unknown as Record<string, unknown>;
  const professionalPersonal = professional.personal as { name?: string };
  assert.equal(professionalPersonal.name, 'Brian Kiprono Mutai');
  assert.ok(Array.isArray(professional.skillRatings) && (professional.skillRatings as unknown[]).length === 8);

  const vertical = getTemplateDefaultContent('Vertical Crimson CV') as unknown as Record<string, unknown>;
  assert.ok(Array.isArray(vertical.hobbies) && (vertical.hobbies as unknown[]).length > 0);
  assert.ok(Array.isArray(vertical.affiliations) && (vertical.affiliations as unknown[]).length > 0);

  const casual = getTemplateDefaultContent('Casual Sand CV') as unknown as Record<string, unknown>;
  assert.ok(Array.isArray(casual.courses) && (casual.courses as unknown[]).length === 2);

  const modern = getTemplateDefaultContent('Modern Terracotta CV') as unknown as Record<string, unknown>;
  assert.ok(Array.isArray(modern.volunteer) && (modern.volunteer as unknown[]).length > 0);

  const ats = getTemplateDefaultContent('International / ATS Optimized CV') as unknown as Record<string, unknown>;
  assert.ok(Array.isArray(ats.additional) && (ats.additional as unknown[]).length > 0);
}

console.log('cvTemplateExtras.test.ts: ok');

