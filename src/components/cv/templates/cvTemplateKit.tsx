import React from "react";

export interface CvTemplateContact {
  location?: string;
  phone?: string;
  email?: string;
  linkedin?: string;
  website?: string;
  github?: string;
  institution?: string;
}

export interface CvTemplateExperience {
  role?: string;
  jobTitle?: string;
  company?: string;
  organization?: string;
  location?: string;
  dates?: string;
  description?: string;
  details?: string[];
  responsibilities?: string[];
}

export interface CvTemplateEducation {
  degree?: string;
  program?: string;
  institution?: string;
  dates?: string;
  grade?: string;
  thesis?: string;
  details?: string[];
}

export interface CvTemplateRating {
  name?: string;
  level?: number;
  max?: number;
  label?: string;
  group?: string;
}

export interface CvTemplateData {
  name: string;
  title?: string;
  contact?: CvTemplateContact;
  profile?: string;
  summary?: string;
  objective?: string;
  license?: string;
  photoUrl?: string;
  skills?: string[];
  skillRatings?: CvTemplateRating[];
  languageRatings?: CvTemplateRating[];
  languages?: string[];
  experience?: CvTemplateExperience[];
  education?: CvTemplateEducation[];
  certifications?: string[];
  achievements?: string[];
  hobbies?: string[];
  affiliations?: string[];
  courses?: string[];
  volunteer?: CvTemplateExperience[];
}

const ICON_PATHS = {
  user: "M367.65-527.73q-43.63-43.63-43.63-112.31t43.63-112.35q43.62-43.68 112.3-43.68t112.47 43.68q43.8 43.67 43.8 112.35 0 68.68-43.8 112.31-43.79 43.62-112.47 43.62t-112.3-43.62ZM154.02-150.91v-100.41q0-39.48 19.87-68.02 19.87-28.53 51.48-43.29 67.48-30.24 129.7-45.36 62.21-15.12 124.87-15.12 63.13 0 124.79 15.62 61.66 15.62 128.9 44.86 32.67 14.48 52.63 43.03 19.96 28.56 19.96 68.23v100.46h-652.2Z",
  email: "M142.15-154.02q-27.6 0-47.86-20.27-20.27-20.26-20.27-47.86v-515.7q0-27.7 20.27-48.03 20.26-20.34 47.86-20.34h675.7q27.7 0 48.03 20.34 20.34 20.33 20.34 48.03v515.7q0 27.6-20.34 47.86-20.33 20.27-48.03 20.27h-675.7ZM480-454.35l337.85-223v-60.5L480-519.85l-337.85-218v60.5l337.85 223Z",
  phone: "M795.48-114.02q-117.44 0-239.01-56.48-121.58-56.48-225.3-160.2-103.95-103.95-160.55-225.65-56.6-121.69-56.6-238.89 0-21.39 14.68-36.18 14.67-14.8 36.06-14.8h140q18.07 0 30.34 11.56 12.27 11.55 16.99 30.38l27 122.17q2.48 16.87-.74 30.4-3.22 13.54-13.13 22.97l-100.96 99.57q25.04 42.08 53.09 78.65 28.04 36.56 62.32 69.61 36.05 37.28 75.25 67.46 39.21 30.19 81.82 52.75l96.19-98.71q11.68-12.56 26.59-17.16 14.91-4.47 30.55-1.52l114.21 25.29q18.83 5.19 30.38 19.1 11.56 13.92 11.56 32.5v136.44q0 21.39-14.8 36.06-14.79 14.68-35.94 14.68Z",
  home: "M154.02-114.02v-489.01L480-847.65l326.22 244.54v489.09H561.43v-287.41H398.57v287.41H154.02Z",
  link: "M312.04-114.02q-83.15 0-140.58-57.44-57.44-57.43-57.44-140.58 0-38.96 14.74-75.42 14.74-36.45 42.7-64.17l146.95-146.96 47.74 48.74L219.2-403.89q-18.77 18.52-28.53 42.42-9.76 23.9-9.76 49.43 0 54.8 38.17 92.46 38.16 37.67 92.96 37.67 25.53 0 49.31-9.88t42.54-28.41l146.96-145.95 47.74 47.74-146.96 146.95q-27.96 27.72-64.29 42.58-36.34 14.86-75.3 14.86Zm81.48-230.76-48.74-48.74 221.94-220.7 47.5 47.74-220.7 221.7Zm248.31-16.87-48.98-47.5 147.19-147.2q17.29-17.28 27.17-40.18 9.88-22.9 9.88-48.43 0-54.56-37.67-93.22-37.66-38.67-92.22-38.67-25.77 0-49.05 9.26-23.28 9.26-41.8 27.79l-147.2 146.95-47.5-47.74 146.96-146.95q27.72-27.72 64.05-43.2 36.34-15.48 75.54-15.48 82.91 0 140.46 58.06 57.56 58.05 57.56 140.96 0 39.44-14.98 75.78-14.98 36.33-42.46 63.81L641.83-361.65Z",
} as const;

export type CvIconName = keyof typeof ICON_PATHS;

export function CvIcon({
  name,
  color = "currentColor",
  className = "h-[20px] w-[20px] shrink-0",
}: {
  name: CvIconName;
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 -960 960 960" className={className} aria-hidden="true">
      <path d={ICON_PATHS[name]} fill={color} />
    </svg>
  );
}

export function Dots({
  level,
  max = 5,
  color,
  emptyColor,
  size = 10,
  gap = 3.4,
}: {
  level: number;
  max?: number;
  color: string;
  emptyColor: string;
  size?: number;
  gap?: number;
}) {
  const filled = Math.max(0, Math.min(max, Math.round(level)));
  return (
    <span className="flex shrink-0 items-center" style={{ gap }}>
      {Array.from({ length: max }).map((_, index) => (
        <span
          key={index}
          className="shrink-0 rounded-full"
          style={{ width: size, height: size, backgroundColor: index < filled ? color : emptyColor }}
        />
      ))}
    </span>
  );
}

export function Bar({
  value,
  max = 10,
  color,
  trackColor,
  height = 5,
  className = "w-full",
}: {
  value: number;
  max?: number;
  color: string;
  trackColor: string;
  height?: number;
  className?: string;
}) {
  const pct = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
  return (
    <div className={className} style={{ height, backgroundColor: trackColor }}>
      <div style={{ width: `${pct}%`, height: "100%", backgroundColor: color }} />
    </div>
  );
}

export function experienceDetails(job: CvTemplateExperience): string[] {
  if (job.responsibilities?.length) return job.responsibilities;
  if (job.details?.length) return job.details;
  if (job.description) return [job.description];
  return [];
}

export function experienceRole(job: CvTemplateExperience): string {
  return job.role || job.jobTitle || "";
}

export function companyLine(job: CvTemplateExperience): string {
  return [job.company || job.organization, job.location].filter(Boolean).join(", ");
}

export function Bullets({
  items,
  textClassName = "text-[length:calc(13.5px*var(--cv-size-scale,1))] leading-[1.4] text-black",
  dotColor = "#000000",
  dotSize = 5.5,
  dotTop = 7,
  dotShape = "round",
  indent = 10.5,
  gap = 11,
  listClassName = "space-y-[3px]",
  itemClassName = "",
}: {
  items?: string[];
  textClassName?: string;
  dotColor?: string;
  dotSize?: number;
  dotTop?: number;
  dotShape?: "round" | "square";
  indent?: number;
  gap?: number;
  listClassName?: string;
  itemClassName?: string;
}) {
  const visible = (items || []).map((item) => String(item || "").trim()).filter(Boolean);
  if (visible.length === 0) return null;
  return (
    <ul className={listClassName}>
      {visible.map((item, index) => (
        <li key={index} className={`flex items-start ${itemClassName}`} style={{ paddingLeft: indent }}>
          <span
            className={`shrink-0 ${dotShape === "round" ? "rounded-full" : ""}`}
            style={{ width: dotSize, height: dotSize, marginTop: dotTop, marginRight: gap, backgroundColor: dotColor }}
          />
          <span className={`min-w-0 flex-1 ${textClassName}`}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const DATE_ONLY = /^(?:(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+)?\d{4}(?:\s*[-\u2013]\s*(?:(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+)?(?:\d{4}|Present))?$/i;

export function languageItems(data: CvTemplateData, fallbackMax = 5) {
  if (data.languageRatings?.length) {
    return data.languageRatings.map((rating) => ({
      name: rating.name || "",
      level: rating.level || 0,
      max: rating.max || fallbackMax,
    }));
  }
  return (data.languages || []).map((name) => ({ name, level: fallbackMax, max: fallbackMax }));
}

export function skillItems(data: CvTemplateData, fallbackMax = 5) {
  if (data.skillRatings?.length) {
    return data.skillRatings.map((rating) => ({
      name: rating.name || "",
      level: rating.level || 0,
      max: rating.max || fallbackMax,
      label: rating.label,
      group: rating.group,
    }));
  }
  return [];
}

export interface ParsedEntry {
  title: string;
  detail: string;
  date: string;
}

/** Split strings such as "Title — Detail — May 2023" or "Title — 2022". */
export function parseEntry(raw: string): ParsedEntry {
  const parts = String(raw || "")
    .split(/\s+[—–]\s+/)
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length === 0) return { title: "", detail: "", date: "" };
  let date = "";
  let rest = parts;
  if (parts.length > 1 && DATE_ONLY.test(parts[parts.length - 1])) {
    date = parts[parts.length - 1];
    rest = parts.slice(0, -1);
  }
  return {
    title: rest[0] || "",
    detail: rest.slice(1).join(" — "),
    date,
  };
}

export function splitPrefixYear(raw: string): { title: string; date: string } {
  const match = String(raw || "").match(/^((?:19|20)\d{2})\s+(.*)$/);
  if (match) return { date: match[1], title: match[2] };
  return { date: "", title: String(raw || "") };
}

export function proficiencyLabel(rating: CvTemplateRating): string {
  if (rating.label) return rating.label;
  const max = rating.max && rating.max > 0 ? rating.max : 5;
  const ratio = Math.max(0, Math.min(1, (rating.level || 0) / max));
  if (ratio >= 0.95) return "Excellent";
  if (ratio >= 0.75) return "Very good";
  if (ratio >= 0.55) return "Good";
  if (ratio >= 0.35) return "Fair";
  return "Developing";
}
