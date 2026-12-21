"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  CheckCircle2,
  Copy,
  Check,
  ArrowRight,
  Clock3,
  FileCheck2,
  House,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface BookingSuccessProps {
  referenceId: string;
  submittedAt: string;
  onNewBooking: () => void;
}

export function BookingSuccess({
  referenceId,
  submittedAt,
  onNewBooking,
}: BookingSuccessProps) {
  const [copied, setCopied] = useState(false);
  const reduceMotion = useReducedMotion();

  async function copyReference() {
    try {
      await navigator.clipboard.writeText(referenceId);
      setCopied(true);
      toast.success("Reference ID copied");
    } catch {
      toast.error("Unable to copy reference ID");
    }
  }

  const submissionDate = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date(submittedAt));

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.4 }}
      className="mx-auto max-w-2xl"
    >
      <div className="rounded-3xl border bg-card p-6 text-center card-shadow sm:p-10">
        <div className="mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle2
            className="size-11 text-primary"
            aria-hidden="true"
          />
        </div>

        <div role="status" className="mb-6 space-y-3">
          <h2 className="text-3xl font-bold tracking-tight">
            Enquiry submitted successfully!
          </h2>

          <p className="text-muted-foreground">
            Thank you for exploring business financing
            with Lendora. Your enquiry has been received.
          </p>
        </div>

        <div className="rounded-2xl border bg-muted/40 p-5">
          <p className="mb-3 text-sm text-muted-foreground">
            Your enquiry reference
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="break-all font-mono text-lg font-semibold text-primary">
              {referenceId}
            </span>

            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={copyReference}
              aria-label="Copy reference ID"
            >
              {copied ? (
                <Check className="size-4" />
              ) : (
                <Copy className="size-4" />
              )}
            </Button>
          </div>

          <p className="mt-3 text-xs text-muted-foreground">
            Submitted on {submissionDate} IST
          </p>
        </div>

        <div className="my-8 space-y-4 text-left">
          <h3 className="text-lg font-semibold">
            What happens next?
          </h3>

          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-primary/10 p-3">
              <FileCheck2
                className="size-5 text-primary"
                aria-hidden="true"
              />
            </div>

            <div>
              <p className="font-medium">
                Enquiry received
              </p>
              <p className="text-sm text-muted-foreground">
                Your submitted details have been recorded.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-primary/10 p-3">
              <Clock3
                className="size-5 text-primary"
                aria-hidden="true"
              />
            </div>

            <div>
              <p className="font-medium">
                Further review
              </p>
              <p className="text-sm text-muted-foreground">
                Financing eligibility is subject to further
                assessment. Submission does not guarantee
                loan approval.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            nativeButton={false}
            render={<Link href="/" />}
            className="flex-1"
          >
            <House className="size-4" />
            Back to Home
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={onNewBooking}
            className="flex-1"
          >
            New Enquiry
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}