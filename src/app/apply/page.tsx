import type { Metadata } from "next";
import { Suspense } from "react";

import { PageHeader } from "@/components/shared/page-header";
import { BookingEntry } from "@/components/booking/booking-entry";
import { Skeleton } from "@/components/ui/skeleton";
import { createMetadata } from "@/lib/seo/metadata";
export const metadata = createMetadata({
  title: "Apply for Business Financing",
  description:
    "Submit your business financing enquiry through Lendora's simple multi-step application form.",
  path: "/apply",
});

function BookingSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading financing enquiry form"
      className="mx-auto max-w-3xl space-y-8"
    >
      <div className="rounded-3xl border border-border bg-card p-8">
        <div className="grid grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="flex flex-col items-center gap-4"
            >
              <Skeleton className="size-12 rounded-full" />
              <Skeleton className="h-4 w-20" />
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-8 rounded-3xl border border-border bg-card p-8">
        <Skeleton className="size-12 rounded-xl" />
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-4 w-full" />

        {[1, 2, 3].map((item) => (
          <div key={item} className="space-y-3">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-12 w-full rounded-xl" />
          </div>
        ))}

        <div className="flex justify-between">
          <Skeleton className="h-12 w-28" />
          <Skeleton className="h-12 w-32" />
        </div>
      </div>
    </div>
  );
}

export default function ApplyPage() {
  return (
    <>
      <PageHeader
        badge="Business Financing"
        title="Your next opportunity"
        highlight="starts here."
        description="Complete a simple three-step enquiry and share your business financing requirements."
      />

      <section className="site-container section-spacing">
        <Suspense fallback={<BookingSkeleton />}>
          <BookingEntry />
        </Suspense>
      </section>
    </>
  );
}