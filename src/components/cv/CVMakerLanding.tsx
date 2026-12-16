'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import CVTemplateCardPreview from '@/components/cv/CVTemplateCardPreview';
import { getCVTemplates } from '@/lib/careerTools';
import { ArrowRight, Check, PenLine, ShieldCheck, Sparkles } from 'lucide-react';

const BUILDER_HREF = '/dashboard/career-tools?tab=cv-builder';

const FEATURED_TEMPLATES = [
  { name: 'Classic Professional', tag: 'Most popular' },
  { name: 'Modern Professional', tag: 'Blue two-column' },
  { name: 'Elegant Sidebar CV', tag: 'Sidebar layout' },
  { name: 'International / ATS Optimized CV', tag: 'ATS-safe' },
];

const HIRING_COMPANIES = [
  'KCB Group',
  'Equity Bank',
  'Safaricom',
  'Britam',
  'Aga Khan University',
  'Amref Health Africa',
  'Kenya Power',
  'Coca-Cola',
  'Diageo',
];

const FEATURES = [
  {
    title: 'Enhance your CV with AI',
    description:
      'Every section has a suggestion button. Get professional summaries, skills and achievement bullet points written for you — insert them with one click.',
  },
  {
    title: 'CV and cover letter in one place',
    description:
      'Build a matching cover letter from the same Career Tools tab. One profile, two documents that reinforce each other.',
  },
  {
    title: 'Professionally designed templates',
    description:
      '24+ layouts designed to pass applicant tracking systems (ATS) and look sharp with recruiters — no design skills needed.',
  },
  {
    title: 'Guidance as you go',
    description:
      'Step-by-step prompts, job targeting and career tips for every role — whether it is your first CV or a career switch.',
  },
  {
    title: 'Apply for jobs with confidence',
    description:
      'Save your CV, apply to StemBird jobs with it in one click, or share a private link with recruiters.',
  },
];

const STEPS = [
  {
    title: 'Pick a CV template.',
    description: 'Choose a sleek, ATS-friendly design and layout to get started.',
  },
  {
    title: 'Fill in the blanks.',
    description: 'Type in a few words. Smart suggestions help write the rest.',
  },
  {
    title: 'Customize your document.',
    description: 'Change colours, switch templates and download a polished PDF.',
  },
];

export default function CVMakerLanding() {
  const [templateIds, setTemplateIds] = useState<Record<string, string>>({});

  useEffect(() => {
    let cancelled = false;
    // Template ids turn "Use this template" into a deep link that opens the
    // builder with that template pre-selected. Anonymous read is allowed by RLS.
    getCVTemplates()
      .then((list) => {
        if (cancelled) return;
        const ids: Record<string, string> = {};
        for (const template of list) ids[template.name] = template.id;
        setTemplateIds(ids);
      })
      .catch(() => {
        // The builder loads templates itself; the page still works without ids.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const templateHref = (name: string) => {
    const id = templateIds[name];
    return id ? `${BUILDER_HREF}&template=${id}` : BUILDER_HREF;
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      {/* Trust strip */}
      <div className="bg-[#002e58] text-white">
        <div className="container mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 py-2 text-xs sm:text-sm">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-[#7fb3ff]" />
            Built for Kenya&apos;s STEM job market
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Check className="h-4 w-4 text-[#7fb3ff]" />
            ATS-friendly templates
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Check className="h-4 w-4 text-[#7fb3ff]" />
            Free to build &amp; preview
          </span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#eaf2ff] via-[#f5f9ff] to-white">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#7fb3ff]/25 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-[#3983fa]/10 blur-3xl" />

        <div className="container relative mx-auto grid items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#3983fa]/30 bg-white px-3 py-1 text-xs font-semibold text-[#094d73] shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#3983fa]" />
              Enhance with AI
            </span>

            <p className="mt-5 text-sm font-bold uppercase tracking-[0.18em] text-[#3983fa]">
              Fast. Easy. Effective.
            </p>
            <h1 className="mt-2 text-4xl font-extrabold leading-[1.08] tracking-tight text-[#002e58] sm:text-5xl lg:text-[3.4rem]">
              StemBird. The Best CV Maker Online.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Whether you want to build a new CV from scratch or improve an existing one, StemBird helps you
              present your work, personality and skills on a CV that stands out — built for Kenya&apos;s job
              market and ready for ATS.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href={BUILDER_HREF}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#3983fa] px-6 text-sm font-bold text-white shadow-lg shadow-[#3983fa]/30 transition-colors hover:bg-[#2b6fe0]"
              >
                Create new CV
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={BUILDER_HREF}
                className="inline-flex h-12 items-center justify-center rounded-xl border border-[#3983fa]/40 bg-white px-6 text-sm font-bold text-[#094d73] transition-colors hover:border-[#3983fa] hover:bg-[#f2f7ff]"
              >
                Improve my CV
              </Link>
            </div>

            <div className="mt-8 grid max-w-xl grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#3983fa]/15 bg-white/80 p-4 shadow-sm">
                <p className="text-2xl font-extrabold text-[#002e58]">24+</p>
                <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">ATS-ready CV templates</p>
              </div>
              <div className="rounded-xl border border-[#3983fa]/15 bg-white/80 p-4 shadow-sm">
                <p className="text-2xl font-extrabold text-[#002e58]">Free</p>
                <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">to build, edit and preview</p>
              </div>
            </div>
          </div>

          {/* Hero art: real template previews */}
          <div className="relative mx-auto w-full max-w-[460px]">
            <div className="relative h-[430px] sm:h-[480px]">
              <div className="absolute right-0 top-2 w-[60%] rotate-3 rounded-xl bg-white p-2 shadow-xl ring-1 ring-black/5">
                <CVTemplateCardPreview templateName="Elegant Sidebar CV" />
              </div>
              <div className="absolute bottom-0 left-0 w-[66%] -rotate-2 rounded-xl bg-white p-2 shadow-2xl ring-1 ring-black/5">
                <CVTemplateCardPreview templateName="Modern Professional" />
              </div>
              <div className="absolute bottom-8 right-1 inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#002e58] shadow-lg ring-1 ring-black/5">
                <Sparkles className="h-4 w-4 text-[#3983fa]" />
                Suggested summary
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#3983fa] text-white">
                  <Check className="h-3 w-3" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Hiring companies strip */}
        <div className="border-t border-[#3983fa]/10 bg-white/70">
          <div className="container mx-auto px-4 py-4 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Companies hiring on StemBird
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-sm font-semibold text-slate-600">
              {HIRING_COMPANIES.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pick a CV template */}
      <section id="templates" className="py-14 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#002e58] md:text-4xl">
              Pick a CV template
            </h2>
            <p className="mt-3 text-slate-600">
              Start with a professionally designed layout. Every template is ATS-friendly and previews with real
              content — you can switch designs later without losing what you typed.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_TEMPLATES.map((template) => (
              <div
                key={template.name}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                <div className="relative bg-slate-50 p-3">
                  <CVTemplateCardPreview templateName={template.name} />
                  <span className="absolute left-5 top-5 rounded-full bg-[#002e58] px-2.5 py-1 text-[11px] font-semibold text-white shadow">
                    {template.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-4">
                  <p className="text-sm font-semibold text-[#002e58]">{template.name}</p>
                  <Link
                    href={templateHref(template.name)}
                    className="mt-auto inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#3983fa] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#2b6fe0]"
                  >
                    Use this template
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href={BUILDER_HREF}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3983fa] hover:underline"
            >
              View more templates
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features 1–5 */}
      <section className="bg-[#f6f9ff] py-14 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#002e58] md:text-4xl">
              Fast. Easy. Effective.
            </h2>
            <p className="mt-3 text-slate-600">
              Everything you need to go from a blank page to a CV you&apos;re proud to send.
            </p>
          </div>

          <ol className="mx-auto mt-10 grid max-w-3xl gap-5">
            {FEATURES.map((feature, index) => (
              <li
                key={feature.title}
                className="flex gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#3983fa] text-base font-extrabold text-white">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-[#002e58]">{feature.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {feature.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Steps */}
      <section className="py-14 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <Link
                key={step.title}
                href={BUILDER_HREF}
                className="group rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#3983fa]/40 hover:shadow-lg"
              >
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eaf2ff] text-lg font-extrabold text-[#3983fa]">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#002e58]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-gradient-to-r from-[#002e58] to-[#094d73] py-14 text-center text-white md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight md:text-4xl">
            Your next CV takes minutes, not days.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/80 sm:text-base">
            Pick a template, fill in the blanks, and download a CV built for the Kenyan job market.
          </p>
          <Link
            href={BUILDER_HREF}
            className="mt-7 inline-flex h-12 items-center gap-2 rounded-xl bg-[#3983fa] px-6 text-sm font-bold text-white shadow-lg shadow-black/20 transition-colors hover:bg-[#2b6fe0]"
          >
            Create a CV now
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer />

      {/* Sticky CTA, like the Zety landing page */}
      <Link
        href={BUILDER_HREF}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#3983fa] px-5 py-3 text-sm font-bold text-white shadow-2xl shadow-[#3983fa]/40 transition-transform hover:scale-105"
      >
        <PenLine className="h-4 w-4" />
        Create a CV now
      </Link>
    </div>
  );
}
