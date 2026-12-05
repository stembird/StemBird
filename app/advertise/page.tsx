"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import MobileNav from "@/components/MobileNav";
import { Button } from "@/components/ui/button";
import { Check, FlaskConical, Users, Wrench, BarChart } from "lucide-react";

export default function AdvertisePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <MobileNav />
      
      <main className="flex-1 container mx-auto px-4 py-12 max-w-6xl">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Advertise With StemBird
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Reach professionals across science, healthcare, technology, engineering, and mathematics.
            </p>
          </div>

          <section className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-8 md:p-12">
            <h2 className="text-3xl font-bold text-primary text-center mb-8">Why Advertise With Us?</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">STEM talent</h3>
                <p className="text-sm text-muted-foreground">Connect with professionals across technical disciplines</p>
              </div>

              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                  <FlaskConical className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">Relevant roles</h3>
                <p className="text-sm text-muted-foreground">Describe the skills and experience your role needs</p>
              </div>

              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                  <BarChart className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">Employer tools</h3>
                <p className="text-sm text-muted-foreground">Manage company profiles and job listings</p>
              </div>

              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                  <Wrench className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">Direct applications</h3>
                <p className="text-sm text-muted-foreground">Review applicants through your employer workflow</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary text-center mb-8">Advertising Packages</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card border border-border rounded-lg p-6 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Basic</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-primary">KSh 5,000</span>
                    <span className="text-muted-foreground">/post</span>
                  </div>
                </div>

                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">30-day job listing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Basic job visibility</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Email notifications</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Application tracking</span>
                  </li>
                </ul>

                <Link href="/post-job" prefetch={true}>
                  <Button className="w-full" variant="outline">Get Started</Button>
                </Link>
              </div>

              <div className="bg-card border-2 border-primary rounded-lg p-6 space-y-6 relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Premium</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-primary">KSh 12,000</span>
                    <span className="text-muted-foreground">/post</span>
                  </div>
                </div>

                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">60-day job listing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Featured placement</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Priority in search</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Social media promotion</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Advanced analytics</span>
                  </li>
                </ul>

                <Link href="/post-job" prefetch={true}>
                  <Button className="w-full">Get Started</Button>
                </Link>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Enterprise</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-primary">Custom</span>
                  </div>
                </div>

                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Unlimited job postings</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Dedicated account manager</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Custom branding</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Priority support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Candidate sourcing</span>
                  </li>
                </ul>

                <Link href="/contact" prefetch={true}>
                  <Button className="w-full" variant="outline">Contact Sales</Button>
                </Link>
              </div>
            </div>
          </section>

          <section className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-8 text-center space-y-4">
            <h2 className="text-3xl font-bold text-primary">Ready to Get Started?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join hundreds of companies already finding top talent on StemBird. Post your first job today or contact our sales team for a custom package.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              <Link href="/post-job" prefetch={true}>
                <Button className="h-10 px-4">Post a Job</Button>
              </Link>
              <Link href="/contact" prefetch={true}>
                <Button variant="outline" className="h-10 px-4">Contact Sales</Button>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
