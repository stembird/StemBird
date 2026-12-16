'use client';

import CVTemplateCardPreview from '@/components/cv/CVTemplateCardPreview';
import { ArrowRight, Check, PenLine, ShieldCheck, Sparkles } from 'lucide-react';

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

/**
 * CV maker hero for the Career Tools → CV tab. Same structure and design
 * language as the Zety CV-maker landing page (trust strip, "Enhance with AI"
 * badge, "Fast. Easy. Effective." eyebrow, two CTAs, proof stats, hiring
 * companies strip and template art) but rendered inside the dashboard so there
 * is no separate landing page to maintain.
 */
export function CVMakerHero({
  onStart,
  onImprove,
}: {
  onStart: () => void;
  onImprove?: () => void;
}) {
  return (
    <section className="overflow-hidden rounded-3xl border border-[#3983fa]/15 bg-gradient-to-b from-[#eaf2ff] via-[#f5f9ff] to-white shadow-sm">
      {/* Trust strip */}
      <div className="bg-[#002e58] text-white">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 py-2 text-xs sm:text-sm">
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

      <div className="grid items-center gap-8 px-5 py-8 sm:px-8 sm:py-10 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#3983fa]/30 bg-white px-3 py-1 text-xs font-semibold text-[#094d73] shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#3983fa]" />
            Enhance with AI
          </span>

          <p className="mt-4 text-sm font-bold uppercase tracking-[0.18em] text-[#3983fa]">
            Fast. Easy. Effective.
          </p>
          <h2 className="mt-2 text-3xl font-extrabold leading-[1.08] tracking-tight text-[#002e58] sm:text-4xl">
            StemBird. The Best CV Maker Online.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Whether you want to build a new CV from scratch or improve an existing one, StemBird helps you
            present your work, personality and skills on a CV that stands out — built for Kenya&apos;s job
            market and ready for ATS. Build and preview for free; you only pay when you download, share or
            apply.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#3983fa] px-5 text-sm font-bold text-white shadow-lg shadow-[#3983fa]/30 transition-colors hover:bg-[#2b6fe0]"
            >
              Create new CV
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onImprove ?? onStart}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[#3983fa]/40 bg-white px-5 text-sm font-bold text-[#094d73] transition-colors hover:border-[#3983fa] hover:bg-[#f2f7ff]"
            >
              Improve my CV
            </button>
          </div>

          <div className="mt-6 grid max-w-md grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#3983fa]/15 bg-white/80 p-3 shadow-sm">
              <p className="text-xl font-extrabold text-[#002e58] sm:text-2xl">24+</p>
              <p className="mt-0.5 text-xs text-slate-600">ATS-ready CV templates</p>
            </div>
            <div className="rounded-xl border border-[#3983fa]/15 bg-white/80 p-3 shadow-sm">
              <p className="text-xl font-extrabold text-[#002e58] sm:text-2xl">Free</p>
              <p className="mt-0.5 text-xs text-slate-600">to build, edit and preview</p>
            </div>
          </div>
        </div>
        {/* Template art */}
        <div className="relative mx-auto hidden h-[380px] w-full max-w-[380px] lg:block">
          <div className="absolute right-0 top-2 w-[60%] rotate-3 rounded-xl bg-white p-2 shadow-xl ring-1 ring-black/5">
            <CVTemplateCardPreview templateName="Elegant Sidebar CV" />
          </div>
          <div className="absolute bottom-0 left-0 w-[66%] -rotate-2 rounded-xl bg-white p-2 shadow-2xl ring-1 ring-black/5">
            <CVTemplateCardPreview templateName="Modern Professional" />
          </div>
          <div className="absolute bottom-6 right-1 inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#002e58] shadow-lg ring-1 ring-black/5">
            <Sparkles className="h-4 w-4 text-[#3983fa]" />
            Suggested summary
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#3983fa] text-white">
              <Check className="h-3 w-3" />
            </span>
          </div>
        </div>
      </div>

      {/* Hiring companies strip */}
      <div className="border-t border-[#3983fa]/10 bg-white/70 px-4 py-3 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
          Companies hiring on StemBird
        </p>
        <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-sm font-semibold text-slate-600">
          {HIRING_COMPANIES.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Three-step "how it works" row, shown under the template gallery. */
export function CVMakerSteps({ onStepClick }: { onStepClick?: () => void }) {
  return (
    <section aria-label="How the CV maker works" className="grid gap-4 sm:grid-cols-3">
      {STEPS.map((step, index) => (
        <button
          key={step.title}
          type="button"
          onClick={onStepClick}
          className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#3983fa]/40 hover:shadow-lg"
        >
          <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eaf2ff] text-lg font-extrabold text-[#3983fa]">
            {index + 1}
          </span>
          <h3 className="mt-3 text-base font-bold text-[#002e58]">{step.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.description}</p>
        </button>
      ))}
    </section>
  );
}

/** Closing call-to-action band at the bottom of the CV tab. */
export function CVMakerClosingCta({ onStart }: { onStart: () => void }) {
  return (
    <section className="rounded-3xl bg-gradient-to-r from-[#002e58] to-[#094d73] px-6 py-9 text-center text-white sm:px-10">
      <h3 className="mx-auto max-w-2xl text-2xl font-extrabold tracking-tight sm:text-3xl">
        Your next CV takes minutes, not days.
      </h3>
      <p className="mx-auto mt-2 max-w-xl text-sm text-white/80 sm:text-base">
        Pick a template, fill in the blanks, and download a CV built for the Kenyan job market.
      </p>
      <button
        type="button"
        onClick={onStart}
        className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-[#3983fa] px-6 text-sm font-bold text-white shadow-lg shadow-black/20 transition-colors hover:bg-[#2b6fe0]"
      >
        Create a CV now
        <ArrowRight className="h-4 w-4" />
      </button>
    </section>
  );
}

/** Sticky "Create a CV now" pill, like the Zety landing page. */
export function CVMakerFloatingCta({ onStart }: { onStart: () => void }) {
  return (
    <button
      type="button"
      onClick={onStart}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#3983fa] px-5 py-3 text-sm font-bold text-white shadow-2xl shadow-[#3983fa]/40 transition-transform hover:scale-105"
    >
      <PenLine className="h-4 w-4" />
      Create a CV now
    </button>
  );
}
