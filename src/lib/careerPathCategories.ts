import {
  INDUSTRIES,
  JOB_FUNCTIONS,
} from "@/lib/stemBird.taxonomy";

export const CAREER_PATH_CATEGORIES = [
  {
    slug: "science",
    label: "Science & research",
    industryNames: [
      "Science & Research",
      "Pharmaceuticals & Biotechnology",
      "Agriculture & Food Science",
      "Chemicals & Chemical Manufacturing",
      "Environmental & Natural Sciences",
    ],
    functionNames: [
      "Research & Development",
      "Laboratory & Scientific Analysis",
      "Pharmaceutical & Drug Development",
      "Biotechnology & Microbiology",
      "Agriculture & Agronomy",
      "Food Science & Technology",
      "Environmental Management & Sustainability",
      "Mining & Mineral Processing",
      "Water Treatment & Wastewater Management",
      "Quality Assurance & Quality Control",
      "Regulatory Affairs & Compliance",
    ],
  },
  {
    slug: "healthcare",
    label: "Healthcare & medical sciences",
    industryNames: ["Healthcare & Medical Sciences"],
    functionNames: [
      "Clinical & Medical Practice",
      "Nursing & Patient Care",
      "Medical Laboratory & Diagnostics",
    ],
  },
  {
    slug: "technology",
    label: "Technology & data",
    industryNames: [
      "Information Technology & Software",
      "Telecommunications & Networking",
      "Data Science & Artificial Intelligence",
      "Electronics & Electrical Equipment",
    ],
    functionNames: [
      "Software Development & Programming",
      "IT Support & Systems Administration",
      "Cybersecurity & Information Security",
      "Data Science & Analytics",
      "Artificial Intelligence & Machine Learning",
      "Telecommunications & Network Engineering",
    ],
  },
  {
    slug: "engineering",
    label: "Engineering & architecture",
    industryNames: [
      "Manufacturing & Industrial Processing",
      "Energy, Oil & Gas",
      "Engineering & Construction",
      "Architecture & Urban Planning",
      "Mining, Geology & Earth Sciences",
      "Water, Sanitation & Waste Management",
      "Aerospace & Aviation",
      "Automotive & Transport Technology",
    ],
    functionNames: [
      "Process Engineering & Operations",
      "Chemical Engineering & Processing",
      "Production & Manufacturing",
      "Quality Assurance & Quality Control",
      "Occupational Health, Safety & EHS",
      "Mechanical Engineering",
      "Electrical & Electronics Engineering",
      "Civil & Structural Engineering",
      "Architecture & Design",
      "Surveying, GIS & Geospatial Analysis",
      "Instrumentation, Automation & Control",
      "Technical Maintenance & Reliability",
      "Energy & Renewable Energy Engineering",
      "Technical Sales & Applications Engineering",
      "Technical Project Management",
    ],
  },
  {
    slug: "mathematics",
    label: "Mathematics & analytics",
    industryNames: ["Mathematics, Statistics & Actuarial Science"],
    functionNames: ["Mathematics, Statistics & Actuarial Analysis"],
  },
  {
    slug: "education",
    label: "STEM education & training",
    industryNames: ["Education & STEM Training"],
    functionNames: ["STEM Education, Training & Instruction"],
  },
] as const;

export type CareerPathCategory = (typeof CAREER_PATH_CATEGORIES)[number];
export type CareerPathCategorySlug = CareerPathCategory["slug"];

const CATEGORY_BY_SLUG = new Map<string, CareerPathCategory>(
  CAREER_PATH_CATEGORIES.map((category) => [category.slug, category])
);

const ALLOWED_INDUSTRIES = new Set(INDUSTRIES.map((industry) => industry.name));
const ALLOWED_FUNCTIONS = new Set(JOB_FUNCTIONS.map((jobFunction) => jobFunction.name));

for (const category of CAREER_PATH_CATEGORIES) {
  if (
    category.industryNames.some((name) => !ALLOWED_INDUSTRIES.has(name)) ||
    category.functionNames.some((name) => !ALLOWED_FUNCTIONS.has(name))
  ) {
    throw new Error(`Unknown taxonomy value in career path category "${category.slug}"`);
  }
}

export function getCareerPathCategory(
  slug: string | null | undefined
): CareerPathCategory | undefined {
  return slug ? CATEGORY_BY_SLUG.get(slug) : undefined;
}

function quotePostgrestValue(value: string): string {
  return `"${value.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}

export function buildCareerPathFilter(slug: string): string | null {
  const category = getCareerPathCategory(slug);
  if (!category) return null;

  const clauses = [
    category.industryNames.length
      ? `industry.in.(${category.industryNames.map(quotePostgrestValue).join(",")})`
      : null,
    category.functionNames.length
      ? `job_function.in.(${category.functionNames.map(quotePostgrestValue).join(",")})`
      : null,
  ].filter((clause): clause is string => clause !== null);

  return clauses.join(",");
}
