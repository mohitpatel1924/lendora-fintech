"use client";

import Link from "next/link";

import {
  ClipboardCheck,
  UserRound,
  Store,
  Wallet,
  Pencil,
} from "lucide-react";

import {
  useFormContext,
  useWatch,
} from "react-hook-form";

import { Button } from "@/components/ui/button";
import { loanProducts } from "@/config/loan-products";

import type {
  BookingFormValues,
  BookingStep,
} from "@/types/booking";

interface ApplicationReviewProps {
  onEdit: (step: BookingStep) => void;
}

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function ApplicationReview({
  onEdit,
}: ApplicationReviewProps) {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<BookingFormValues>();

  const values = useWatch({ control });

  const productName =
    loanProducts.find(
      (product) => product.id === values.loanProduct
    )?.name ?? "Not selected";

  const sections = [
    {
      title: "Personal Details",
      icon: UserRound,
      step: 1 as const,
      fields: [
        ["Full Name", values.fullName],
        ["Email Address", values.email],
        ["Mobile Number", `+91 ${values.phone ?? ""}`],
      ],
    },
    {
      title: "Business Details",
      icon: Store,
      step: 2 as const,
      fields: [
        ["Business Name", values.businessName],
        ["Business Type", values.businessType],
        ["City", values.city],
        ["Operating Duration", values.businessDuration],
        ["Monthly Revenue", values.monthlyRevenue],
      ],
    },
    {
      title: "Financing Details",
      icon: Wallet,
      step: 3 as const,
      fields: [
        ["Loan Product", productName],
        [
          "Loan Amount",
          typeof values.loanAmount === "number" &&
          Number.isFinite(values.loanAmount)
            ? currency.format(values.loanAmount)
            : "Not entered",
        ],
        ["Repayment Duration", `${values.tenure ?? 0} months`],
        ["Purpose", values.purpose],
      ],
    },
  ];

  return (
    <div className="space-y-6 border-t border-border pt-8">
      <div className="flex items-center gap-3">
        <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <ClipboardCheck className="size-6" />
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            Review your enquiry
          </h2>

          <p className="mt-1 text-xs text-muted-foreground">
            Make sure your information is correct.
          </p>
        </div>
      </div>

      {sections.map((section) => {
        const Icon = section.icon;

        return (
          <div
            key={section.title}
            className="rounded-2xl border border-border bg-card p-5"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Icon className="size-5 text-primary" />

                <h3 className="text-sm font-semibold">
                  {section.title}
                </h3>
              </div>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => onEdit(section.step)}
                aria-label={`Edit ${section.title}`}
              >
                <Pencil className="size-3.5" />
                Edit
              </Button>
            </div>

            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              {section.fields.map(([label, value]) => (
                <div key={label} className="min-w-0">
                  <dt className="text-xs text-muted-foreground">
                    {label}
                  </dt>

                  <dd className="mt-1 wrap-break-word text-sm font-medium">
                    {value || "Not entered"}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        );
      })}

      <div className="rounded-2xl border border-border bg-muted/30 p-5">
        <div className="flex items-start gap-3">
          <input
            id="consent"
            type="checkbox"
            aria-required="true"
            aria-invalid={!!errors.consent}
            aria-describedby={
              errors.consent ? "consent-error" : undefined
            }
            className="mt-1 size-4 shrink-0 cursor-pointer accent-primary"
            {...register("consent")}
          />

          <div className="text-sm leading-7 text-muted-foreground">
            <label htmlFor="consent">
              I confirm that the information provided is
              accurate and acknowledge that this is a
              demonstration financing enquiry.
            </label>

            <p className="mt-2">
              Please review the{" "}
              <Link
                href="/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline"
              >
                Terms of Use
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline"
              >
                Privacy Information
              </Link>
              .
            </p>
          </div>
        </div>

        {errors.consent && (
          <p
            id="consent-error"
            role="alert"
            className="mt-3 text-xs font-medium text-destructive"
          >
            {errors.consent.message}
          </p>
        )}
      </div>
    </div>
  );
}