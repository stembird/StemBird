import Link from "next/link";
import { FileText, ArrowRight } from "lucide-react";

/**
 * Inline promotional banner shown on job detail pages.
 * Encourages users to build a CV before applying.
 */
export default function CVAdBanner({ jobId }: { jobId?: string }) {
  const href = jobId
    ? `/dashboard/career-tools?jobId=${encodeURIComponent(jobId)}`
    : "/dashboard/career-tools";

  return (
    <div className="rounded-lg border border-secondary/30 bg-secondary/5 px-4 py-3">
      <div className="flex items-start gap-3">
        <div className="shrink-0 rounded-lg bg-secondary/15 p-2">
          <FileText className="h-5 w-5 text-secondary" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <p className="text-sm font-semibold leading-snug text-primary">
            {jobId
              ? "Tailor a Career Tools CV to this listing — see which keywords are missing."
              : "Build your CV in minutes! Tailored for the Kenyan job market."}
          </p>
          <Link
            href={href}
            className="inline-flex w-auto shrink-0 items-center gap-1.5 self-start rounded-lg bg-secondary px-3 py-2 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-secondary/90 sm:self-auto sm:px-4"
          >
            {jobId ? "Target this job" : "Build My CV"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
