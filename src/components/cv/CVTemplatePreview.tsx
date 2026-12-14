/**
 * CV Template Preview Component
 * Renders the real template with sample content inside a 3:4 gallery card, so
 * the card stays identical to the editor/download design on every browser.
 */

import React from 'react';
import CVTemplateCardPreview from './CVTemplateCardPreview';

interface CVTemplatePreviewProps {
  templateName: string;
  showDescription?: boolean;
  descriptionOnly?: boolean;
}

const templateDescriptions: Record<string, string> = {
  'Classic Professional': 'A clean, ATS-friendly single-column layout perfect for entry to mid-level professionals. Emphasizes clarity and readability.',
  'Modern Professional': 'A stylized two-column design with blue accents and modern aesthetics. Ideal for corporate roles and marketing positions.',
  'Executive Leadership': 'A premium serif layout emphasizing leadership achievements and strategic impact. Perfect for directors, CEOs, and senior management.',
  'Graduate Starter CV': 'Education-focused layout prioritizing academic projects, internships, and extracurricular activities. Perfect for fresh graduates and students.',
  'Skills-Based (Functional)': 'Emphasizes skills and competencies over chronological work history. Perfect for career changers, candidates with employment gaps, or those with strong transferable skills.',
  'Internship / Industrial Attachment': 'Student-focused template emphasizing education, technical skills, and potential. Perfect for students seeking industrial attachment or internship opportunities.',
  'Creative Portfolio': 'Eye-catching template with bold sidebar design showcasing portfolio projects prominently. Perfect for graphic designers, UI/UX designers, photographers, and creative professionals.',
  'Digital Professional': 'Tech-focused template with dark sidebar highlighting tech stack, tools, and certifications. Perfect for software developers, data scientists, IT professionals, and digital specialists.',
  'Personal Brand CV': 'Designed for professionals whose reputation and public presence matter. Perfect for consultants, marketing professionals, speakers, influencers, coaches, and content creators. Highlights personal tagline, online presence, media features, and speaking engagements.',
  'Academic / Research CV': 'Single-column serif layout designed for academics, researchers, PhD applicants, and fellowship seekers. Highlights research interests, publications, conferences, teaching positions, grants, and academic achievements.',
  'Technical / Engineering CV': 'Two-column layout with sidebar for technical skills, tools, and certifications. Main section highlights engineering projects with measurable outcomes and structured work experience. Ideal for mechanical, electrical, civil, and process engineers.',
  'International / ATS Optimized CV': 'Single-column, plain-text-friendly CV built to pass Applicant Tracking Systems (ATS) like Workday, Greenhouse, Lever, and Taleo. No graphics or icons — just clean, keyword-rich content with standard headings. Essential for remote jobs, international NGOs, multinational companies, and global tech roles.',
  'Elegant Sidebar CV': 'Two-column CV with a soft grey sidebar, navy curved header and footer bands, icon-led personal details, and a rated skill scale. A polished all-round layout for corporate, tech, and administrative professionals.',
  'Professional Header CV': 'Dark slate header band with a profile photo, icon-led contact details and a two-column body for summary, employment, education, certificates and bar-rated skills.',
  'Vertical Crimson CV': 'Crimson accent strip and pale sidebar carrying icon-led personal details, dot-rated languages, square-bullet skills, affiliations and hobbies, beside a classic career history.',
  'Horizontal Azure CV': 'Azure top and bottom bands frame a photo sidebar with labelled personal details and skills, next to summary, employment, education and dot-rated languages.',
  'Emerald Elegant CV': 'Deep emerald sidebar with a sage header band, highlighted qualities and badge-style section headings for profile, employment and education.',
  'Luxe Rose CV': 'Mauve luxury accents with a resume tile, two-column personal details and photo, profile, proficiency-rated skills, education and employment.',
  'Metro Bold CV': 'High-contrast black-and-white metro layout with a bold uppercase name, thick rule, black section bars and two-column skills.',
  'Modern Terracotta CV': 'Terracotta sidebar with icon details and hard/soft skill dot scales, plus a timeline-style main column for profile, employment, education and volunteer work.',
  'Classic Teal CV': 'Centered classic header with teal section bars and bordered content panels for personal details, profile, employment and professional affiliations.',
  'Casual Sand CV': 'Warm sand sidebar with labelled personal details, dot-rated skills and languages, alongside a two-column main area for employment, education, certificates and courses.',
  'Chrono Timeline CV': 'Light grey header with blue accents and a vertical timeline that separates dates from roles, plus bar-rated skills and certificates.',
  'Simple Minimal CV': 'Clean single-column black-and-white layout with underlined section headings, labelled personal details, profile and full employment history.',
};

export default function CVTemplatePreview({
  templateName,
  descriptionOnly = false,
}: CVTemplatePreviewProps) {
  if (descriptionOnly) {
    const description = templateDescriptions[templateName];
    if (!description) return null;
    return (
      <p className="text-xs text-muted-foreground leading-relaxed">
        {description}
      </p>
    );
  }

  return <CVTemplateCardPreview templateName={templateName} />;
}
