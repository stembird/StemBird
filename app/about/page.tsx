import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import { Building2, Users, Target, Heart, GraduationCap, Award } from "lucide-react";
import { fetchPageContentMap, fetchPageSeo } from "@/lib/fetchPageContent";
import { getContentValue } from "@/lib/pageContent";
import { resolveSiteUrl } from "@/lib/siteUrl";

// CMS-driven page: revalidate like the other public content pages so admin
// edits (page_content) appear without a rebuild.
export const revalidate = 300;

const FALLBACK_TITLE =
  "About StemBird | STEM Careers and Employers in Kenya";
const FALLBACK_DESCRIPTION =
  "Learn how StemBird helps STEM professionals discover opportunities and employers connect with candidates across Kenya.";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await fetchPageSeo("about");
  const title = seo?.seo_title || FALLBACK_TITLE;
  const description = seo?.seo_meta_description || FALLBACK_DESCRIPTION;

  return {
    title,
    description,
    alternates: seo?.seo_canonical_url
      ? { canonical: resolveSiteUrl(seo.seo_canonical_url) }
      : undefined,
    robots: {
      index: seo?.seo_index !== false,
      follow: seo?.seo_follow !== false,
    },
  };
}

export default async function AboutPage() {
  const content = await fetchPageContentMap("about");

  const heroTitle = getContentValue(content, "hero_title", "About StemBird");
  const heroSubtitle = getContentValue(
    content,
    "hero_subtitle",
    "A career platform for professionals and employers across STEM."
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-12 max-w-6xl">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {heroTitle}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {heroSubtitle}
            </p>
          </div>

          <section className="prose prose-lg max-w-none">
            <div className="bg-card border border-border rounded-lg p-8 space-y-4">
              <h2 className="text-3xl font-bold text-primary">
                {getContentValue(content, "story_title", "Why We Built StemBird")}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {getContentValue(
                  content,
                  "story_p1",
                  "Many capable job seekers struggle to find roles that reflect their skills. Employers also spend time reviewing applications that do not match what they need. The hiring process can be clearer for both sides."
                )}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                {getContentValue(
                  content,
                  "story_p2",
                  "StemBird helps candidates discover opportunities across STEM and gives employers tools to present roles and connect with professionals whose skills fit their needs. Free career tools help job seekers prepare their CVs, cover letters, and professional profiles."
                )}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                {getContentValue(
                  content,
                  "story_p3",
                  "Our goal is to make it easier for professionals to find relevant opportunities and for employers to reach qualified candidates."
                )}
              </p>
            </div>
          </section>

          <section>
            <div className="bg-card border border-border rounded-lg p-8 space-y-6">
              <div className="flex flex-col md:flex-row md:items-start md:gap-8">
                <div className="md:w-56 md:flex-shrink-0 mb-6 md:mb-0 text-center md:text-left">
                  <div className="w-28 h-28 mx-auto md:mx-0 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                    {getContentValue(content, "founder_initials", "EM")}
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-foreground leading-tight">
                    {getContentValue(content, "founder_name", "Emmanuel Juma Makona")}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {getContentValue(
                      content,
                      "founder_role",
                      "Founder, StemBird · BSc Industrial Chemistry with Management (Kenyatta University) · Based in Kakamega, Kenya"
                    )}
                  </p>
                </div>

                <div className="flex-1 space-y-4">
                  <h2 className="text-3xl font-bold text-primary">
                    {getContentValue(content, "founder_title", "Meet the Founder")}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {getContentValue(
                      content,
                      "founder_story_p1",
                      "StemBird was started by Emmanuel Juma Makona — an industrial chemist by training and a plant-floor operator by trade. After graduating from Kenyatta University with a BSc in Industrial Chemistry with Management, he spent more than seven years running production and quality operations across Kenya's chemical, sugar, paper, beverage and manufacturing industries: QC testing paint batches at Kansai Plascon, supervising juice clarification, sugar boiling and water treatment on a 4,200 TCD line at West Kenya Sugar, blending and shipping cleaning chemicals through his own company Emmax Cleaning Solutions, and today running a 20+ operator paper machine shift at Rai Paper Kenya delivering 30+ tonnes per shift."
                    )}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    {getContentValue(
                      content,
                      "founder_story_p2",
                      "On both sides of the hiring table — as a job seeker early in his career and, later, as the supervisor actually reading CVs — he kept seeing the same failure. Skilled Kenyan professionals across science, healthcare, technology, engineering, and mathematics struggled to make their experience visible to employers. Generic job boards often match keywords rather than the practical skills, tools, and standards that matter in a role."
                    )}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    {getContentValue(
                      content,
                      "founder_story_p3",
                      "StemBird is his answer: a Kenyan career platform for professionals and employers across STEM. It helps people discover opportunities in science, healthcare, technology, engineering, mathematics, and technical education, while helping employers find candidates with relevant skills and experience. It is free for job seekers, because Emmanuel knows what it looks like to be talented and overlooked."
                    )}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4 pt-2">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <GraduationCap className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {getContentValue(content, "founder_credential_1_title", "Education")}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {getContentValue(
                            content,
                            "founder_credential_1_body",
                            "BSc Industrial Chemistry with Management, Kenyatta University (Second Class Honours, Upper Division)"
                          )}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Award className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {getContentValue(content, "founder_credential_2_title", "Professional certifications")}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {getContentValue(
                            content,
                            "founder_credential_2_body",
                            "ISO 9001:2015 · HACCP · ISO 22000 · ISO 31000 Risk Management · GMP / FMP · Occupational Safety & Health · SAP ERP"
                          )}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground pt-2">
                    <span className="font-semibold text-foreground">
                      {getContentValue(content, "founder_contact_label", "Reach the founder:")}
                    </span>{" "}
                    <a
                      href={`mailto:${getContentValue(content, "founder_email", "ejuma90@gmail.com")}`}
                      className="text-primary hover:underline"
                    >
                      {getContentValue(content, "founder_email", "ejuma90@gmail.com")}
                    </a>
                    {" · "}
                    <a href="/contact" className="text-primary hover:underline">
                      {getContentValue(content, "founder_contact_link", "or use the StemBird contact form")}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary text-center mb-8">
              {getContentValue(content, "values_title", "Our Core Values")}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card border border-border rounded-lg p-6 space-y-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  {getContentValue(content, "value_speed_title", "Speed")}
                </h3>
                <p className="text-muted-foreground">
                  {getContentValue(
                    content,
                    "value_speed_body",
                    "Getting hired shouldn't take months. Our AI matching and real-time alerts cut job search time in half. Every day without work is a day too long."
                  )}
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 space-y-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  {getContentValue(content, "value_transparency_title", "Transparency")}
                </h3>
                <p className="text-muted-foreground">
                  {getContentValue(
                    content,
                    "value_transparency_body",
                    "No hidden fees. No ghost listings. Every job is verified, every salary shown where possible, and every application tracked. You deserve honesty in your job search."
                  )}
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 space-y-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  {getContentValue(content, "value_fairness_title", "Fairness")}
                </h3>
                <p className="text-muted-foreground">
                  {getContentValue(
                    content,
                    "value_fairness_body",
                    "Your background shouldn't determine your future. StemBird is free for every job seeker. The best candidate might be someone who can't afford a KES 5,000 CV service."
                  )}
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 space-y-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  {getContentValue(
                    content,
                    "value_innovation_title",
                    "Kenyan-First Innovation"
                  )}
                </h3>
                <p className="text-muted-foreground">
                  {getContentValue(
                    content,
                    "value_innovation_body",
                    "We build for Kenya's job market, from county-specific job filters to M-Pesa-friendly pricing to Swahili-friendly support. International tools don't understand our market. We do."
                  )}
                </p>
              </div>
            </div>
          </section>

          <section className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-8 space-y-6">
            <h2 className="text-3xl font-bold text-primary text-center">
              Built for professionals and employers
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center space-y-3">
                <Users className="w-8 h-8 text-primary mx-auto" />
                <h3 className="font-semibold text-foreground">For professionals</h3>
                <p className="text-sm text-muted-foreground">
                  Explore roles across science, healthcare, technology, engineering, mathematics, and technical education.
                </p>
              </div>
              <div className="text-center space-y-3">
                <Building2 className="w-8 h-8 text-primary mx-auto" />
                <h3 className="font-semibold text-foreground">For employers</h3>
                <p className="text-sm text-muted-foreground">
                  Present role requirements and connect with candidates whose experience fits your needs.
                </p>
              </div>
              <div className="text-center space-y-3">
                <GraduationCap className="w-8 h-8 text-primary mx-auto" />
                <h3 className="font-semibold text-foreground">Across STEM</h3>
                <p className="text-sm text-muted-foreground">
                  Find opportunities and talent across Kenya&apos;s technical and professional fields.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-card border border-border rounded-lg p-8 space-y-4">
            <h2 className="text-3xl font-bold text-primary">
              {getContentValue(content, "commitment_title", "What This Means for You")}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {getContentValue(
                content,
                "commitment_seeker",
                "If you're a job seeker: Search opportunities by role, skills, industry, and location, and use free career tools to prepare your applications."
              )}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {getContentValue(
                content,
                "commitment_employer",
                "If you're an employer: Describe the skills and experience a role needs, then review applications from professionals interested in your opportunity."
              )}
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
