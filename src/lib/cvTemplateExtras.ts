export type ExtraFieldKind = 'strings' | 'projects' | 'skillCategories' | 'experience' | 'skillRatings';

export interface ExtraFieldDef {
  key: string;
  label: string;
  kind: ExtraFieldKind;
  hint?: string;
}

const ACADEMIC: ExtraFieldDef[] = [
  { key: 'researchInterests', label: 'Research Interests', kind: 'strings' },
  { key: 'publications', label: 'Publications', kind: 'strings' },
  { key: 'conferences', label: 'Conferences', kind: 'strings' },
  { key: 'grants', label: 'Grants & Funding', kind: 'strings' },
];

const FUNCTIONAL: ExtraFieldDef[] = [
  { key: 'skillCategories', label: 'Skill Categories', kind: 'skillCategories', hint: 'Group related skills the way a functional CV should.' },
];

const PROJECTS: ExtraFieldDef[] = [
  { key: 'projects', label: 'Projects', kind: 'projects' },
];

const EXECUTIVE: ExtraFieldDef[] = [
  { key: 'boardMemberships', label: 'Board Memberships', kind: 'strings' },
  { key: 'strategicInitiatives', label: 'Strategic Initiatives', kind: 'strings' },
];

const GRADUATE: ExtraFieldDef[] = [
  { key: 'projects', label: 'Academic Projects', kind: 'projects' },
  { key: 'internships', label: 'Internships', kind: 'experience' },
  { key: 'activities', label: 'Activities', kind: 'strings' },
];

const INTERNSHIP: ExtraFieldDef[] = [
  { key: 'projects', label: 'Academic Projects', kind: 'projects' },
  { key: 'internships', label: 'Industrial Attachment', kind: 'experience' },
  { key: 'activities', label: 'Activities', kind: 'strings' },
];

const PERSONAL_BRAND: ExtraFieldDef[] = [
  { key: 'social', label: 'Online Presence', kind: 'strings' },
  { key: 'speaking', label: 'Speaking', kind: 'strings' },
  { key: 'mediaFeatures', label: 'Media Features', kind: 'strings' },
];

const TECHNICAL: ExtraFieldDef[] = [
  { key: 'projects', label: 'Engineering Projects', kind: 'projects' },
];

const CREATIVE: ExtraFieldDef[] = [
  { key: 'projects', label: 'Portfolio Projects', kind: 'projects' },
];

const ELEGANT_SIDEBAR: ExtraFieldDef[] = [
  {
    key: 'skillRatings',
    label: 'Skill Ratings',
    kind: 'skillRatings',
    hint: 'Rate each skill from 0 to 10 for the dot scale (only skills listed under Skills are displayed).',
  },
];

const SKILL_RATINGS: ExtraFieldDef[] = [
  { key: 'skillRatings', label: 'Skill Ratings', kind: 'skillRatings', hint: 'Rate each skill for the bar scale on this template.' },
];

const LANGUAGE_RATINGS: ExtraFieldDef[] = [
  { key: 'languageRatings', label: 'Language Ratings', kind: 'skillRatings', hint: 'Languages shown in the Languages section of this template.' },
];

const HOBBIES: ExtraFieldDef[] = [
  { key: 'hobbies', label: 'Hobbies', kind: 'strings' },
];

const AFFILIATIONS: ExtraFieldDef[] = [
  { key: 'affiliations', label: 'Professional Affiliations', kind: 'strings', hint: 'Use "Organisation — Date" to show a date line.' },
];

const COURSES: ExtraFieldDef[] = [
  { key: 'courses', label: 'Courses', kind: 'strings', hint: 'Use "Course title — Date".' },
];

const VOLUNTEER: ExtraFieldDef[] = [
  { key: 'volunteer', label: 'Volunteer Work', kind: 'experience' },
];

/** Extra editor fields that the current template actually renders. */
export function extraFieldsForTemplate(templateName?: string): ExtraFieldDef[] {
  switch (templateName) {
    case 'Academic / Research CV':
    case 'Academic / Research':
      return ACADEMIC;
    case 'Skills-Based (Functional)':
    case 'Functional / Skills-Based':
      return FUNCTIONAL;
    case 'Creative Portfolio':
      return CREATIVE;
    case 'Executive Leadership':
      return EXECUTIVE;
    case 'Graduate Starter CV':
    case 'Graduate Starter':
      return GRADUATE;
    case 'Internship / Industrial Attachment':
    case 'Internship / Attachment':
      return INTERNSHIP;
    case 'Personal Brand CV':
    case 'Personal Brand':
      return PERSONAL_BRAND;
    case 'Technical / Engineering CV':
    case 'Technical / Engineering':
      return TECHNICAL;
    case 'Elegant Sidebar CV':
    case 'Elegant Sidebar':
      return ELEGANT_SIDEBAR;
    case 'Professional Header CV':
      return [...SKILL_RATINGS, ...LANGUAGE_RATINGS];
    case 'Vertical Crimson CV':
      return [...LANGUAGE_RATINGS, ...AFFILIATIONS, ...HOBBIES];
    case 'Horizontal Azure CV':
      return LANGUAGE_RATINGS;
    case 'Luxe Rose CV':
      return SKILL_RATINGS;
    case 'Modern Terracotta CV':
      return [...SKILL_RATINGS, ...VOLUNTEER];
    case 'Classic Teal CV':
      return AFFILIATIONS;
    case 'Casual Sand CV':
      return [...SKILL_RATINGS, ...LANGUAGE_RATINGS, ...COURSES];
    case 'Chrono Timeline CV':
      return SKILL_RATINGS;
    default:
      return [];
  }
}

export function extraFieldKeys(templateName?: string): string[] {
  return extraFieldsForTemplate(templateName).map((field) => field.key);
}
