import { classicPreviewData } from './classicPreviewData';
import { modernPreviewData } from './modernPreviewData';
import { executivePreviewData } from './executivePreviewData';
import { graduatePreviewData } from './graduatePreviewData';
import { functionalPreviewData } from './functionalPreviewData';
import { internshipPreviewData } from './internshipPreviewData';
import { creativePreviewData } from './creativePreviewData';
import { digitalProfessionalPreviewData } from './digitalProfessionalPreviewData';
import { personalBrandPreviewData } from './personalBrandPreviewData';
import { academicPreviewData } from './academicPreviewData';
import { technicalEngineeringPreviewData } from './technicalEngineeringPreviewData';
import { atsPreviewData } from './atsPreviewData';
import { elegantSidebarPreviewData } from './elegantSidebarPreviewData';
import { professionalHeaderPreviewData } from './professionalHeaderPreviewData';
import { verticalCrimsonPreviewData } from './verticalCrimsonPreviewData';
import { horizontalAzurePreviewData } from './horizontalAzurePreviewData';
import { emeraldSidebarPreviewData } from './emeraldSidebarPreviewData';
import { luxeRosePreviewData } from './luxeRosePreviewData';
import { metroBoldPreviewData } from './metroBoldPreviewData';
import { modernTerracottaPreviewData } from './modernTerracottaPreviewData';
import { classicTealPreviewData } from './classicTealPreviewData';
import { casualSandPreviewData } from './casualSandPreviewData';
import { chronoTimelinePreviewData } from './chronoTimelinePreviewData';
import { simpleMinimalPreviewData } from './simpleMinimalPreviewData';

export interface CVPersonal {
  name?: string;
  title?: string;
  email?: string;
  phone?: string;
  location?: string;
  linkedin?: string;
  website?: string;
  institution?: string;
  orcid?: string;
  researchgate?: string;
  license?: string;
  photoUrl?: string;
  summary?: string;
  profile?: string;
}

export interface CVExperience {
  jobTitle?: string;
  company?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  current?: boolean;
  description?: string;
  details?: string[];
}

export interface CVEducation {
  degree?: string;
  institution?: string;
  startDate?: string;
  endDate?: string;
  grade?: string;
  thesis?: string;
  details?: string[];
}

export interface CVContent {
  personal: CVPersonal;
  skills: string[];
  experience: CVExperience[];
  education: CVEducation[];
  certifications: string[];
  achievements: string[];
  languages: string[];
  tools: string[];
  skillRatings?: unknown[];
  languageRatings?: unknown[];
  additional?: string[];
  referees?: string;
  hobbies?: string[];
  affiliations?: string[];
  courses?: string[];
  volunteer?: unknown[];
}

const empty: CVContent = {
  personal: {},
  skills: [],
  experience: [],
  education: [],
  certifications: [],
  achievements: [],
  languages: [],
  tools: [],
};

function mapDates(dates?: string): { startDate: string; endDate: string; current: boolean } {
  if (!dates) return { startDate: '', endDate: '', current: false };
  const current = dates.toLowerCase().includes('present');
  const parts = dates.split(/[–-]/);
  return {
    startDate: parts[0]?.trim() || '',
    endDate: current ? '' : (parts[1]?.trim() || ''),
    current,
  };
}

const defaults: Record<string, CVContent> = {
  'Classic Professional': {
    personal: {
      name: classicPreviewData.name,
      title: classicPreviewData.title,
      email: classicPreviewData.contact.email,
      phone: classicPreviewData.contact.phone,
      location: classicPreviewData.contact.location,
      linkedin: classicPreviewData.contact.linkedin,
      photoUrl: classicPreviewData.photoUrl,
      summary: classicPreviewData.profile,
    },
    skills: classicPreviewData.skills,
    experience: classicPreviewData.experience.map(e => ({
      jobTitle: e.jobTitle,
      company: e.company,
      location: e.location,
      ...mapDates(e.dates),
      details: e.details,
    })),
    education: classicPreviewData.education.map(e => ({
      degree: e.degree,
      institution: e.institution,
      ...mapDates(e.dates),
    })),
    certifications: classicPreviewData.certifications || [],
    achievements: classicPreviewData.achievements || [],
    referees: classicPreviewData.referees || '',
    languages: [],
    tools: [],
  },
  'Modern Professional': {
    personal: {
      name: modernPreviewData.name,
      title: modernPreviewData.title,
      email: modernPreviewData.contact.email,
      phone: modernPreviewData.contact.phone,
      location: modernPreviewData.contact.location,
      linkedin: modernPreviewData.contact.linkedin,
      photoUrl: modernPreviewData.photoUrl,
      summary: modernPreviewData.profile,
    },
    skills: modernPreviewData.skills,
    experience: modernPreviewData.experience.map(e => ({
      jobTitle: e.jobTitle,
      company: e.company,
      location: e.location,
      ...mapDates(e.dates),
      details: e.details,
    })),
    education: modernPreviewData.education.map(e => ({
      degree: e.degree,
      institution: e.institution,
      ...mapDates(e.dates),
    })),
    certifications: modernPreviewData.certifications || [],
    achievements: modernPreviewData.achievements || [],
    referees: modernPreviewData.referees || '',
    languages: modernPreviewData.languages || [],
    tools: modernPreviewData.tools || [],
  },
  'Executive Leadership': {
    personal: {
      name: executivePreviewData.name,
      title: executivePreviewData.title,
      email: executivePreviewData.contact.email,
      phone: executivePreviewData.contact.phone,
      location: executivePreviewData.contact.location,
      linkedin: executivePreviewData.contact.linkedin,
      photoUrl: executivePreviewData.photoUrl,
      summary: executivePreviewData.profile,
    },
    skills: [],
    experience: executivePreviewData.experience.map(e => ({
      jobTitle: e.jobTitle,
      company: e.company,
      location: e.location,
      ...mapDates(e.dates),
      details: e.details,
    })),
    education: executivePreviewData.education.map(e => ({
      degree: e.degree,
      institution: e.institution,
      ...mapDates(e.dates),
    })),
    certifications: executivePreviewData.certifications || [],
    achievements: executivePreviewData.achievements || [],
    languages: [],
    tools: [],
  },
  'Graduate Starter': {
    personal: {
      name: graduatePreviewData.name,
      title: graduatePreviewData.title,
      email: graduatePreviewData.contact.email,
      phone: graduatePreviewData.contact.phone,
      location: graduatePreviewData.contact.location,
      linkedin: graduatePreviewData.contact.linkedin,
      photoUrl: graduatePreviewData.photoUrl,
      summary: graduatePreviewData.objective,
    },
    skills: graduatePreviewData.skills,
    experience: (graduatePreviewData.internships || []).map((e: any) => ({
      jobTitle: e.role,
      company: e.company,
      location: e.location,
      ...mapDates(e.dates),
      details: e.details,
    })),
    education: graduatePreviewData.education.map(e => ({
      degree: e.degree,
      institution: e.institution,
      ...mapDates(e.dates),
    })),
    certifications: [],
    achievements: [],
    languages: [],
    tools: [],
  },
  'Functional / Skills-Based': {
    personal: {
      name: functionalPreviewData.name,
      title: functionalPreviewData.title,
      email: functionalPreviewData.contact.email,
      phone: functionalPreviewData.contact.phone,
      location: functionalPreviewData.contact.location,
      linkedin: functionalPreviewData.contact.linkedin,
      photoUrl: functionalPreviewData.photoUrl,
      summary: functionalPreviewData.summary,
    },
    skills: functionalPreviewData.coreSkills || [],
    experience: (functionalPreviewData.experience || []).map((e: any) => ({
      jobTitle: e.role,
      company: e.company,
      ...mapDates(e.dates),
      details: [],
    })),
    education: functionalPreviewData.education.map(e => ({
      degree: e.degree,
      institution: e.institution,
      ...mapDates(e.dates),
    })),
    certifications: functionalPreviewData.certifications || [],
    achievements: [],
    languages: [],
    tools: [],
  },
  'Internship / Attachment': {
    personal: {
      name: internshipPreviewData.name,
      title: internshipPreviewData.title,
      email: internshipPreviewData.contact.email,
      phone: internshipPreviewData.contact.phone,
      location: internshipPreviewData.contact.location,
      linkedin: internshipPreviewData.contact.linkedin,
      photoUrl: internshipPreviewData.photoUrl,
      summary: internshipPreviewData.objective,
    },
    skills: internshipPreviewData.skills,
    experience: (internshipPreviewData.attachment || []).map((e: any) => ({
      jobTitle: e.role,
      company: e.organization,
      location: e.location,
      ...mapDates(e.dates),
      details: e.details,
    })),
    education: internshipPreviewData.education.map((e: any) => ({
      degree: e.program || e.degree,
      institution: e.institution,
      ...mapDates(e.dates),
    })),
    certifications: [],
    achievements: [],
    languages: [],
    tools: [],
  },
  'Creative Portfolio': {
    personal: {
      name: creativePreviewData.name,
      title: creativePreviewData.tagline,
      email: creativePreviewData.contact.email,
      phone: creativePreviewData.contact.phone,
      location: creativePreviewData.contact.location,
      website: creativePreviewData.contact.website,
      photoUrl: creativePreviewData.photoUrl,
      summary: creativePreviewData.profile,
    },
    skills: creativePreviewData.skills,
    experience: creativePreviewData.experience.map((e: any) => ({
      jobTitle: e.role,
      company: e.company,
      location: e.location,
      ...mapDates(e.dates),
      description: e.description,
      details: [],
    })),
    education: creativePreviewData.education.map(e => ({
      degree: e.degree,
      institution: e.institution,
      ...mapDates(e.dates),
    })),
    certifications: [],
    achievements: creativePreviewData.awards || [],
    languages: creativePreviewData.languages || [],
    tools: creativePreviewData.tools || [],
  },
  'Digital Professional': {
    personal: {
      name: digitalProfessionalPreviewData.name,
      title: digitalProfessionalPreviewData.title,
      email: digitalProfessionalPreviewData.contact.email,
      phone: digitalProfessionalPreviewData.contact.phone,
      location: digitalProfessionalPreviewData.contact.location,
      linkedin: digitalProfessionalPreviewData.contact.linkedin,
      website: digitalProfessionalPreviewData.contact.github,
      photoUrl: digitalProfessionalPreviewData.photoUrl,
      summary: digitalProfessionalPreviewData.summary,
    },
    skills: digitalProfessionalPreviewData.techStack || [],
    experience: digitalProfessionalPreviewData.experience.map((e: any) => ({
      jobTitle: e.role,
      company: e.company,
      location: e.location,
      ...mapDates(e.dates),
      details: e.responsibilities,
    })),
    education: digitalProfessionalPreviewData.education.map(e => ({
      degree: e.degree,
      institution: e.institution,
      ...mapDates(e.dates),
    })),
    certifications: digitalProfessionalPreviewData.certifications || [],
    achievements: digitalProfessionalPreviewData.achievements || [],
    languages: digitalProfessionalPreviewData.languages || [],
    tools: digitalProfessionalPreviewData.tools || [],
  },
  'Personal Brand': {
    personal: {
      name: personalBrandPreviewData.name,
      title: personalBrandPreviewData.tagline,
      email: personalBrandPreviewData.contact.email,
      phone: personalBrandPreviewData.contact.phone,
      location: personalBrandPreviewData.contact.location,
      photoUrl: personalBrandPreviewData.photoUrl,
      summary: personalBrandPreviewData.profile,
    },
    skills: personalBrandPreviewData.skills,
    experience: personalBrandPreviewData.experience.map((e: any) => ({
      jobTitle: e.role,
      company: e.company,
      location: e.location,
      ...mapDates(e.dates),
      description: e.description,
      details: [],
    })),
    education: personalBrandPreviewData.education.map(e => ({
      degree: e.degree,
      institution: e.institution,
      ...mapDates(e.dates),
    })),
    certifications: personalBrandPreviewData.certifications || [],
    achievements: personalBrandPreviewData.awards || [],
    languages: [],
    tools: [],
  },
  'Academic / Research': {
    personal: {
      name: academicPreviewData.name,
      title: academicPreviewData.title,
      email: academicPreviewData.contact.email,
      phone: academicPreviewData.contact.phone,
      location: academicPreviewData.contact.location,
      institution: academicPreviewData.contact.institution,
      orcid: academicPreviewData.contact.orcid,
      researchgate: academicPreviewData.contact.researchgate,
      photoUrl: academicPreviewData.photoUrl,
      summary: academicPreviewData.profile,
    },
    skills: academicPreviewData.researchInterests || [],
    experience: (academicPreviewData.positions || []).map((e: any) => ({
      jobTitle: e.role,
      company: e.institution,
      location: e.location,
      ...mapDates(e.dates),
      details: [],
    })),
    education: academicPreviewData.education.map(e => ({
      degree: e.degree,
      institution: e.institution,
      ...(e.thesis ? { thesis: e.thesis } : {}),
      ...mapDates(e.dates),
    })),
    certifications: [],
    achievements: academicPreviewData.awards || [],
    languages: [],
    tools: [],
  },
  'Technical / Engineering': {
    personal: {
      name: technicalEngineeringPreviewData.name,
      title: technicalEngineeringPreviewData.title,
      email: technicalEngineeringPreviewData.contact.email,
      phone: technicalEngineeringPreviewData.contact.phone,
      location: technicalEngineeringPreviewData.contact.location,
      linkedin: technicalEngineeringPreviewData.contact.linkedin,
      photoUrl: technicalEngineeringPreviewData.photoUrl,
      summary: technicalEngineeringPreviewData.summary,
    },
    skills: technicalEngineeringPreviewData.skills,
    experience: technicalEngineeringPreviewData.experience.map((e: any) => ({
      jobTitle: e.role,
      company: e.company,
      location: e.location,
      ...mapDates(e.dates),
      details: e.responsibilities,
    })),
    education: technicalEngineeringPreviewData.education.map(e => ({
      degree: e.degree,
      institution: e.institution,
      ...mapDates(e.dates),
    })),
    certifications: technicalEngineeringPreviewData.certifications || [],
    achievements: [],
    languages: [],
    tools: technicalEngineeringPreviewData.tools || [],
  },
  'ATS Optimised': {
    personal: {
      name: atsPreviewData.name,
      title: atsPreviewData.title,
      email: atsPreviewData.contact.email,
      phone: atsPreviewData.contact.phone,
      location: atsPreviewData.contact.location,
      linkedin: atsPreviewData.contact.linkedin,
      photoUrl: atsPreviewData.photoUrl,
      summary: atsPreviewData.summary,
    },
    skills: atsPreviewData.skills,
    experience: atsPreviewData.experience.map((e: any) => ({
      jobTitle: e.role,
      company: e.company,
      location: e.location,
      ...mapDates(e.dates),
      details: e.responsibilities,
    })),
    education: atsPreviewData.education.map(e => ({
      degree: e.degree,
      institution: e.institution,
      ...mapDates(e.dates),
    })),
    certifications: atsPreviewData.certifications || [],
    additional: atsPreviewData.additional || [],
    achievements: [],
    languages: [],
    tools: [],
  },
  'Elegant Sidebar CV': {
    personal: {
      name: elegantSidebarPreviewData.name,
      title: elegantSidebarPreviewData.title,
      email: elegantSidebarPreviewData.contact.email,
      phone: elegantSidebarPreviewData.contact.phone,
      location: elegantSidebarPreviewData.contact.location,
      linkedin: elegantSidebarPreviewData.contact.linkedin,
      website: elegantSidebarPreviewData.contact.website,
      summary: elegantSidebarPreviewData.profile,
    },
    skills: elegantSidebarPreviewData.skills,
    experience: elegantSidebarPreviewData.experience.map((e) => ({
      jobTitle: e.role,
      company: e.company,
      location: e.location,
      ...mapDates(e.dates),
      details: e.responsibilities,
    })),
    education: elegantSidebarPreviewData.education.map((e) => ({
      degree: e.degree,
      institution: e.institution,
      ...mapDates(e.dates),
      ...(Array.isArray(e.details) ? { details: e.details } : {}),
    })),
    certifications: elegantSidebarPreviewData.certifications || [],
    achievements: [],
    languages: [],
    tools: [],
  },
};

function previewToDefault(seed: any): CVContent {
  const experience = (seed.experience || []).map((e: any) => ({
    jobTitle: e.role,
    company: e.company,
    location: e.location,
    ...mapDates(e.dates),
    details: e.responsibilities || [],
  }));
  const volunteer = (seed.volunteer || []).map((e: any) => ({
    jobTitle: e.role,
    company: e.company,
    location: e.location,
    ...mapDates(e.dates),
    details: e.responsibilities || [],
  }));
  const education = (seed.education || []).map((e: any) => ({
    degree: e.degree,
    institution: e.institution,
    ...mapDates(e.dates),
    ...(e.details?.length ? { details: e.details } : {}),
  }));
  return {
    personal: {
      name: seed.name,
      title: seed.title,
      email: seed.contact?.email,
      phone: seed.contact?.phone,
      location: seed.contact?.location,
      website: seed.contact?.website,
      linkedin: seed.contact?.linkedin,
      license: seed.license,
      photoUrl: seed.photoUrl,
      summary: seed.profile,
      profile: seed.profile,
    },
    skills: seed.skills || [],
    experience,
    education,
    certifications: seed.certifications || [],
    achievements: [],
    languages: seed.languages || [],
    tools: [],
    ...(seed.skillRatings ? { skillRatings: seed.skillRatings } : {}),
    ...(seed.languageRatings ? { languageRatings: seed.languageRatings } : {}),
    ...(seed.hobbies ? { hobbies: seed.hobbies } : {}),
    ...(seed.affiliations ? { affiliations: seed.affiliations } : {}),
    ...(seed.courses ? { courses: seed.courses } : {}),
    ...(seed.volunteer ? { volunteer } : {}),
  };
}

const collectionDefaults: Array<[string, any]> = [
  ['Professional Header CV', professionalHeaderPreviewData],
  ['Vertical Crimson CV', verticalCrimsonPreviewData],
  ['Horizontal Azure CV', horizontalAzurePreviewData],
  ['Emerald Elegant CV', emeraldSidebarPreviewData],
  ['Luxe Rose CV', luxeRosePreviewData],
  ['Metro Bold CV', metroBoldPreviewData],
  ['Modern Terracotta CV', modernTerracottaPreviewData],
  ['Classic Teal CV', classicTealPreviewData],
  ['Casual Sand CV', casualSandPreviewData],
  ['Chrono Timeline CV', chronoTimelinePreviewData],
  ['Simple Minimal CV', simpleMinimalPreviewData],
];
for (const [name, seed] of collectionDefaults) {
  defaults[name] = previewToDefault(seed);
}

function extrasForTemplate(key: string | undefined): Record<string, unknown> {
  switch (key) {
    case 'Academic / Research':
      return {
        publications: academicPreviewData.publications,
        conferences: academicPreviewData.conferences,
        grants: academicPreviewData.grants,
        researchInterests: academicPreviewData.researchInterests,
      };
    case 'Functional / Skills-Based':
      return { skillCategories: functionalPreviewData.skillCategories };
    case 'Creative Portfolio':
      return {
        projects: creativePreviewData.projects,
        clients: creativePreviewData.clients || [],
        interests: creativePreviewData.interests || [],
        professionalMemberships: creativePreviewData.professionalMemberships || [],
      };
    case 'Digital Professional':
      return {
        projects: digitalProfessionalPreviewData.projects || [],
        openSource: digitalProfessionalPreviewData.openSource || [],
        technicalWriting: digitalProfessionalPreviewData.technicalWriting || [],
        volunteerWork: digitalProfessionalPreviewData.volunteerWork || [],
      };
    case 'Executive Leadership':
      return {
        boardMemberships: executivePreviewData.boardMemberships,
        strategicInitiatives: executivePreviewData.strategicInitiatives,
      };
    case 'Graduate Starter':
      return {
        projects: graduatePreviewData.projects,
        internships: graduatePreviewData.internships,
        activities: graduatePreviewData.activities,
      };
    case 'Internship / Attachment':
      return {
        projects: internshipPreviewData.projects,
        internships: internshipPreviewData.attachment,
        activities: internshipPreviewData.activities,
      };
    case 'Personal Brand':
      return {
        social: personalBrandPreviewData.social,
        speaking: personalBrandPreviewData.speaking.map((talk) =>
          [talk.event, talk.location, talk.year].filter(Boolean).join(' — '),
        ),
        mediaFeatures: personalBrandPreviewData.mediaFeatures,
        publications: personalBrandPreviewData.publications || [],
        clientTestimonials: personalBrandPreviewData.clientTestimonials || [],
        professionalAffiliations: personalBrandPreviewData.professionalAffiliations || [],
      };
    case 'Technical / Engineering':
      return { projects: technicalEngineeringPreviewData.projects };
    case 'Elegant Sidebar CV':
      return { skillRatings: elegantSidebarPreviewData.skillRatings };
    default:
      return {};
  }
}

export function getTemplateDefaultContent(templateName: string): CVContent {
  const aliases: Record<string, string> = {
    'Graduate Starter CV': 'Graduate Starter',
    'Skills-Based (Functional)': 'Functional / Skills-Based',
    'Internship / Industrial Attachment': 'Internship / Attachment',
    'Personal Brand CV': 'Personal Brand',
    'International / ATS Optimized CV': 'ATS Optimised',
    'Academic / Research CV': 'Academic / Research',
    'Technical / Engineering CV': 'Technical / Engineering',
  };
  const key = defaults[templateName] ? templateName : aliases[templateName];
  return { ...(defaults[key] || empty), ...extrasForTemplate(key) } as CVContent;
}
