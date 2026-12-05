-- Align persisted site copy with StemBird's broader STEM audience.
UPDATE public.site_settings
SET site_name = 'StemBird';

UPDATE public.page_content
SET content_value = 'Find your next opportunity in STEM.',
    seo_title = 'StemBird | STEM Jobs and Careers in Kenya',
    seo_meta_description = 'Explore opportunities in science, healthcare, technology, engineering, mathematics, and technical education. Connect with employers across Kenya.',
    seo_h1_title = 'Find your next opportunity in STEM.'
WHERE page_slug = 'home' AND section_key = 'hero_title';

UPDATE public.page_content
SET content_value = 'Explore opportunities across science, healthcare, technology, engineering, mathematics, and technical education. Find roles that fit your skills, or connect with qualified professionals as an employer.'
WHERE page_slug = 'home' AND section_key = 'hero_subtitle';

UPDATE public.page_content
SET content_value = 'Explore current opportunities across science, healthcare, technology, engineering, mathematics, and technical education.'
WHERE page_slug = 'home' AND section_key = 'featured_section_subtitle';

UPDATE public.page_content
SET content_value = 'A clearer path to your next STEM opportunity'
WHERE page_slug = 'home' AND section_key = 'why_choose_title';

UPDATE public.page_content
SET content_value = 'Make your next STEM career move.'
WHERE page_slug = 'home' AND section_key = 'cta_title';

UPDATE public.page_content
SET content_value = 'Search opportunities by role, skills, industry, and location—or find professionals with the expertise your team needs.'
WHERE page_slug = 'home' AND section_key = 'cta_subtitle';

DELETE FROM public.page_content
WHERE page_slug = 'home' AND section_key = 'stats_success_rate';

DELETE FROM public.page_content
WHERE page_slug = 'home' AND section_key IN ('stats_jobs', 'stats_companies');

UPDATE public.page_content
SET content_value = 'Find STEM jobs in Kenya.',
    seo_title = 'STEM Jobs in Kenya | StemBird',
    seo_meta_description = 'Explore opportunities across science, healthcare, technology, engineering, mathematics, and technical education.',
    seo_h1_title = 'Find STEM Jobs in Kenya'
WHERE page_slug = 'jobs' AND section_key = 'hero_title';

UPDATE public.page_content
SET content_value = 'Explore opportunities across science, healthcare, technology, engineering, mathematics, and technical education.'
WHERE page_slug = 'jobs' AND section_key = 'hero_subtitle';

UPDATE public.page_content
SET content_value = 'About StemBird',
    seo_title = 'About StemBird | STEM Careers and Employers in Kenya',
    seo_meta_description = 'Learn how StemBird helps STEM professionals discover opportunities and employers connect with candidates across Kenya.',
    seo_h1_title = 'About StemBird'
WHERE page_slug = 'about' AND section_key = 'hero_title';

UPDATE public.page_content
SET content_value = 'A career platform for professionals and employers across STEM.'
WHERE page_slug = 'about' AND section_key = 'hero_subtitle';

UPDATE public.page_content
SET content_value = 'Many capable job seekers struggle to find roles that reflect their skills. Employers also spend time reviewing applications that do not match what they need. The hiring process can be clearer for both sides.'
WHERE page_slug = 'about' AND section_key = 'story_p1';

UPDATE public.page_content
SET content_value = 'StemBird helps candidates discover opportunities across STEM and gives employers tools to present roles and connect with professionals whose skills fit their needs. Free career tools help job seekers prepare their CVs, cover letters, and professional profiles.'
WHERE page_slug = 'about' AND section_key = 'story_p2';

UPDATE public.page_content
SET content_value = 'Our goal is to make it easier for professionals to find relevant opportunities and for employers to reach qualified candidates.'
WHERE page_slug = 'about' AND section_key = 'story_p3';

UPDATE public.page_content
SET content_value = 'Search tools and job alerts make it easier to follow opportunities that fit your skills and interests.'
WHERE page_slug = 'about' AND section_key = 'value_speed_body';

UPDATE public.page_content
SET content_value = 'Clear job details and straightforward application steps help professionals evaluate opportunities and decide what to pursue.'
WHERE page_slug = 'about' AND section_key = 'value_transparency_body';

UPDATE public.page_content
SET content_value = 'Career opportunities should be accessible to professionals with different backgrounds and experience levels.'
WHERE page_slug = 'about' AND section_key = 'value_fairness_body';

UPDATE public.page_content
SET content_value = 'We design career tools for professionals and employers navigating Kenya''s job market.'
WHERE page_slug = 'about' AND section_key = 'value_innovation_body';

UPDATE public.page_content
SET content_value = 'Search opportunities by role, skills, industry, and location, and use free career tools to prepare your applications.'
WHERE page_slug = 'about' AND section_key = 'commitment_seeker';

UPDATE public.page_content
SET content_value = 'Describe the skills and experience a role needs, then review applications from professionals interested in your opportunity.'
WHERE page_slug = 'about' AND section_key = 'commitment_employer';

UPDATE public.page_content
SET content_value = 'On both sides of the hiring table—as a job seeker early in his career and later as a supervisor reading CVs—Emmanuel saw skilled professionals struggle to make their experience visible. Generic job boards often focus on keywords rather than the practical skills, tools, and standards that matter in a role.'
WHERE page_slug = 'about' AND section_key = 'founder_story_p2';

UPDATE public.page_content
SET content_value = 'StemBird is his answer: a Kenyan career platform for professionals and employers across STEM. It helps people discover opportunities in science, healthcare, technology, engineering, mathematics, and technical education, while helping employers find candidates with relevant skills and experience.'
WHERE page_slug = 'about' AND section_key = 'founder_story_p3';

DELETE FROM public.page_content
WHERE page_slug = 'about'
  AND section_key IN (
    'stats_title',
    'stats_subtitle',
    'stats_jobs_value',
    'stats_jobs_label',
    'stats_companies_value',
    'stats_companies_label',
    'stats_callbacks_value',
    'stats_callbacks_label'
  );

UPDATE public.page_content
SET content_value = regexp_replace(content_value, 'ChemistryLens', 'StemBird', 'gi'),
    seo_title = regexp_replace(seo_title, 'ChemistryLens', 'StemBird', 'gi'),
    seo_meta_description = regexp_replace(seo_meta_description, 'ChemistryLens', 'StemBird', 'gi'),
    seo_h1_title = regexp_replace(seo_h1_title, 'ChemistryLens', 'StemBird', 'gi');

UPDATE public.page_content
SET seo_canonical_url = regexp_replace(
  seo_canonical_url,
  '^https?://[^/]+',
  'https://stembird.com'
)
WHERE seo_canonical_url IS NOT NULL;

UPDATE public.page_content
SET content_value = 'support@stembird.com'
WHERE page_slug = 'contact' AND section_key = 'email_value';

UPDATE public.page_content
SET seo_meta_description = 'Get in touch with StemBird at support@stembird.com or send a message through our contact form.'
WHERE page_slug = 'contact' AND section_key = 'hero_title';

