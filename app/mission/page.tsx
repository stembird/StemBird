import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import MobileNav from "@/components/MobileNav";
import { Rocket, Eye, Lightbulb, TrendingUp, Users, Building2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Mission | StemBird",
  description:
    "StemBird helps professionals across science, healthcare, technology, engineering, and mathematics discover opportunities and helps employers connect with candidates across Kenya.",
};

export default function MissionPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <MobileNav />
      
      <main className="flex-1 container mx-auto px-4 py-12 max-w-6xl">
        <div className="space-y-12">
          {/* Hero Section */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Our Mission
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Help STEM professionals and employers across Kenya find better ways to connect.
            </p>
          </div>

          {/* Mission Statement */}
          <section className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-8 md:p-12 text-center space-y-6">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
              <Rocket className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-foreground">The Problem We're Solving</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Professionals across STEM can find it difficult to identify roles that fit their skills, while employers need clearer ways to reach relevant candidates. StemBird brings opportunities and talent together across science, healthcare, technology, engineering, and mathematics.
            </p>
          </section>

          {/* Vision */}
          <section className="bg-card border border-border rounded-lg p-8 space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Eye className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-3xl font-bold text-primary">Where We're Going</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              We envision a Kenya where professionals can make their skills visible and employers can connect with talent across the country. StemBird aims to make useful career opportunities and hiring tools easier to access, from Kisumu to Nairobi and beyond.
            </p>
          </section>

          {/* What Drives Us */}
          <section>
            <h2 className="text-3xl font-bold text-primary text-center mb-8">What Drives Us</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card border border-border rounded-lg p-6 space-y-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Skills Beyond Job Titles</h3>
                <p className="text-muted-foreground">
                  Explore opportunities using role, skills, industry, and location, and describe the experience needed when sharing a job.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 space-y-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Free Career Tools for Every Kenyan</h3>
                <p className="text-muted-foreground">
                  A great CV shouldn't cost KES 5,000. We provide free CV builders, cover letter generators, LinkedIn optimizers, and interview prep. The barrier to getting hired should never be money.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 space-y-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Opportunity in Every County</h3>
                <p className="text-muted-foreground">
                  Use county filters to explore opportunities across Kenya, including roles outside the largest cities.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 space-y-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Clearer Hiring</h3>
                <p className="text-muted-foreground">
                  Employers can share role requirements and review applications from professionals interested in their opportunities.
                </p>
              </div>
            </div>
          </section>

          {/* Our Commitments */}
          <section className="space-y-6">
            <h2 className="text-3xl font-bold text-primary text-center">Our Commitments</h2>
            <div className="grid gap-4">
              <div className="bg-gradient-to-r from-primary/5 to-transparent border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="text-lg font-semibold text-foreground mb-2">To Job Seekers</h3>
                <p className="text-muted-foreground">
                  We provide tools to explore STEM opportunities, prepare application materials, and follow roles that fit your interests.
                </p>
              </div>

              <div className="bg-gradient-to-r from-secondary/5 to-transparent border-l-4 border-secondary p-6 rounded-r-lg">
                <h3 className="text-lg font-semibold text-foreground mb-2">To Employers</h3>
                <p className="text-muted-foreground">
                  We provide tools to present opportunities clearly and review applications from interested professionals.
                </p>
              </div>

              <div className="bg-gradient-to-r from-primary/5 to-transparent border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="text-lg font-semibold text-foreground mb-2">To Our Community</h3>
                <p className="text-muted-foreground">
                  We will be transparent about our data, honest in our listings, and relentless in our mission to make Kenya's job market work for everyone, not just those who can afford to game the system.
                </p>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <section className="bg-card border border-border rounded-lg p-8 text-center space-y-4">
            <h2 className="text-2xl font-bold text-primary">Ready to See the Difference?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore STEM opportunities or share a role with professionals across Kenya.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
