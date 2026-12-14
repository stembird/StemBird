-- Migration: Add Elegant Sidebar CV Template
-- Template: Elegant Sidebar CV — soft grey sidebar, navy curved header/footer bands,
-- icon-led personal details, and rated skill dots. Sample content is a Kenyan job seeker.

DELETE FROM cv_templates WHERE name = 'Elegant Sidebar CV';

INSERT INTO cv_templates (
  name,
  description,
  category,
  template_data,
  is_premium,
  is_active,
  price_kes
) VALUES (
  'Elegant Sidebar CV',
  'Two-column CV with a soft grey sidebar, navy curved header and footer bands, icon-led personal details, and a rated skill scale. A polished all-round layout for corporate, tech, and administrative professionals.',
  'modern',
  '{
    "component": "ElegantSidebarTemplate",
    "sections": ["header", "personal", "profile", "employment", "education", "skills", "certifications"],
    "colors": { "primary": "#395a86", "accent": "#f5f7f9", "text": "#000000" },
    "features": [
      "Two-column sidebar layout",
      "Soft grey sidebar with navy curved header and footer bands",
      "Icon-led personal details",
      "Rated skill dots out of 10",
      "Profile, Employment, Education, Skills and Certificates sections"
    ],
    "sampleData": {
      "name": "Wanjiku Njeri Kamau",
      "title": "Web Developer & Scrum Master",
      "contact": {
        "location": "Kileleshwa, Nairobi, Kenya",
        "phone": "+254 712 456 789",
        "email": "wanjiku.kamau@email.com",
        "website": "wanjikukamau.co.ke",
        "linkedin": "linkedin.com/in/wanjikukamau"
      },
      "profile": "An experienced web developer with strong analytical skills and a creative mindset. Confident with JavaScript, SQL and Python, and several development frameworks. Seeking challenging developer roles with the opportunity to progress to a scrum master role.",
      "skills": [
        "JavaScript",
        "SQL",
        "Python",
        "Scrum / Agile frameworks",
        "Quality assurance",
        "Analytical thinking"
      ],
      "skillRatings": [
        { "name": "JavaScript", "level": 10 },
        { "name": "SQL", "level": 10 },
        { "name": "Python", "level": 10 },
        { "name": "Scrum / Agile frameworks", "level": 10 },
        { "name": "Quality assurance", "level": 8 },
        { "name": "Analytical thinking", "level": 8 }
      ],
      "experience": [
        {
          "role": "Web Developer",
          "company": "Savannah Tech Solutions",
          "location": "Nairobi, Kenya",
          "dates": "Feb 2019 – Present",
          "responsibilities": [
            "Developing web applications for leading Kenyan fintech and SACCO clients, working as part of an Agile Scrum team.",
            "Programming in JavaScript, Python and SQL.",
            "Participating in daily stand-ups to plan upcoming tasks and challenges.",
            "Testing modules, troubleshooting and fixing bugs for M-Pesa and agency banking applications, surpassing 99.9% uptime."
          ]
        },
        {
          "role": "Junior Developer",
          "company": "Rift Valley Web Services",
          "location": "Nakuru, Kenya",
          "dates": "Feb 2016 – Jan 2019",
          "responsibilities": [
            "Writing code as part of a team of developers, specialising in retail and e-commerce web applications.",
            "Bug fixing and providing ongoing maintenance for client websites with 10,000+ visits per month.",
            "Producing user manuals for clients to explain new CMS functionality."
          ]
        }
      ],
      "education": [
        {
          "degree": "BSc (Hons) Computing",
          "institution": "Dedan Kimathi University of Technology, Nyeri",
          "dates": "Sep 2012 – Jul 2015",
          "details": [
            "Awarded prize for best final-year project, for study on the impact of Agile Scrum framework on project success."
          ]
        },
        {
          "degree": "Kenya Certificate of Secondary Education (KCSE)",
          "institution": "Kenya High School, Nairobi",
          "dates": "Jan 2008 – Nov 2011"
        }
      ],
      "certifications": [
        "Certified Associate in Python Programming — May 2023"
      ]
    }
  }'::jsonb,
  false,
  true,
  750
);

INSERT INTO products (
  sku,
  kind,
  name,
  description,
  price_kes,
  compare_at_price_kes,
  duration_days,
  billing_interval,
  is_active,
  sort_order,
  metadata
) VALUES (
  'template.cv.elegant-sidebar-cv',
  'cv_template',
  'Elegant Sidebar CV',
  'Two-column CV with a soft grey sidebar, navy curved header and footer bands, icon-led personal details, and rated skill dots.',
  750,
  NULL,
  NULL,
  'one_time',
  true,
  62,
  '{"templateName":"Elegant Sidebar CV","premium":true}'::jsonb
)
ON CONFLICT (sku) DO NOTHING;
